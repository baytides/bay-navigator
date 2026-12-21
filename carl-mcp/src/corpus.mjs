/**
 * Carl's retrieval layer — the THIRD TWIN of the Knowledge Pack contract.
 *
 * `scripts/generate/lib/knowledge-pack.cjs` declares `searchCorpus()` as the
 * retrieval contract; `LocalRetrievalService.swift` mirrors it on-device. This
 * module is the third implementation, and it deliberately does NOT reimplement
 * the contract: it imports the vendored builder verbatim so ranking here is
 * byte-identical to the web and Apple assistants. `test/contract.test.mjs`
 * fails if the vendored copy drifts from the repo source.
 *
 * WHY BUILD INSTEAD OF DOWNLOAD: the prebuilt `corpus.sqlite` is a gitignored
 * build artifact that is not published (`/data/knowledge-pack/` 404s). Every
 * JSON it is built FROM is public, so we rebuild it here from those endpoints.
 * Side benefit: Carl is never staler than baynavigator.org itself.
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

import {
  DATA_BASE,
  MUNI_BASE,
  CACHE_TTL_MS,
  ENDPOINTS,
  cacheDir,
  ensureCacheDir,
  fetchData,
} from './sources.mjs';

const require = createRequire(import.meta.url);
const kp = require('./vendor/knowledge-pack.cjs');
const BAY_AREA_CITIES = require('./vendor/bay-area-cities.json');

export const CORPUS_FILE = 'corpus.sqlite';
export const STAMP_FILE = 'corpus.stamp.json';

/**
 * Fetch every public source and normalize it through the shared loaders.
 *
 * Each source is independently fault-tolerant: if the museum feed is down,
 * Carl still answers program questions. A total failure of `programs.json` is
 * fatal, because a Carl with no programs is worse than an honest error.
 */
export async function loadRecords({ log = () => {} } = {}) {
  const [programs, caCodes, museums] = await Promise.all([
    fetchData(ENDPOINTS.programs, { log }),
    fetchData('california-codes-content.json', { fallback: {}, log }),
    fetchData(ENDPOINTS.museumAdmission, { fallback: {}, log }),
  ]);

  const records = [];

  const programRecords = kp.loadPrograms(programs);
  if (programRecords.length === 0) {
    throw new Error('programs.json returned no programs — refusing to build an empty corpus');
  }
  records.push(...programRecords);
  log(`programs: ${programRecords.length}`);

  const caRecords = kp.loadCaliforniaCodes(caCodes);
  records.push(...caRecords);
  log(`california codes: ${caRecords.length}`);

  const museumRecords = kp.loadMuseumAdmission(museums);
  records.push(...museumRecords);
  log(`museum admission: ${museumRecords.length}`);

  // Municipal ordinance bodies live in Azure Blob, not on the site. Non-fatal:
  // Carl degrades to "I don't have that city's code" rather than failing.
  try {
    const cities = await kp.fetchMunicipalCorpus(MUNI_BASE, { log });
    const muniRecords = kp.loadMunicipalCodes(cities);
    records.push(...muniRecords);
    log(`municipal codes: ${muniRecords.length} from ${cities.length} cities`);
  } catch (err) {
    log(`municipal codes unavailable (non-fatal): ${err.message}`);
  }

  return records;
}

function stampPath() {
  return path.join(cacheDir(), STAMP_FILE);
}
function corpusPath() {
  return path.join(cacheDir(), CORPUS_FILE);
}

/** True when a cached corpus exists and is younger than the TTL. */
function cacheIsFresh(ttlMs) {
  try {
    const stamp = JSON.parse(fs.readFileSync(stampPath(), 'utf8'));
    if (stamp.dataBase !== DATA_BASE) return false; // built against a different site
    if (!fs.existsSync(corpusPath())) return false;
    return Date.now() - stamp.builtAt < ttlMs;
  } catch {
    return false;
  }
}

/**
 * Build the corpus and persist it so the next process start is instant.
 * Falls back to an in-memory build if the cache directory is not writable.
 */
async function buildAndCache({ log }) {
  const records = await loadRecords({ log });
  try {
    // Returns null when the directory is not ours to write to; treat that the
    // same as a read-only filesystem and build in memory instead.
    const dir = ensureCacheDir();
    if (!dir) throw new Error('cache directory is not writable or not owned by us');
    // Random, not `${pid}.tmp`: a predictable name in a directory somebody else
    // can reach is a name they can pre-create as a symlink. The directory is
    // owner-only now, so this is belt and braces rather than the only guard.
    const tmp = `${corpusPath()}.${crypto.randomBytes(8).toString('hex')}.tmp`;
    const built = kp.buildDatabase(records, { path: tmp });
    built.close();
    fs.renameSync(tmp, corpusPath()); // atomic swap; concurrent readers stay valid
    fs.writeFileSync(
      stampPath(),
      JSON.stringify({ builtAt: Date.now(), dataBase: DATA_BASE, records: records.length }),
      { mode: 0o600 }
    );
    log(`corpus cached at ${corpusPath()} (${records.length} records)`);
    return openCached();
  } catch (err) {
    log(`cache unavailable (${err.message}) — building in memory`);
    return kp.buildDatabase(records);
  }
}

function openCached() {
  const { DatabaseSync } = require('node:sqlite');
  return new DatabaseSync(corpusPath(), { readOnly: true });
}

let corpusPromise = null;
let corpusBuiltAt = 0;
let refreshing = null;

/** When the corpus on disk was built, or 0 if unknown. */
function stampBuiltAt() {
  try {
    return JSON.parse(fs.readFileSync(stampPath(), 'utf8')).builtAt || 0;
  } catch {
    return 0;
  }
}

async function loadCorpus({ log, ttlMs }) {
  if (cacheIsFresh(ttlMs)) {
    try {
      log('using cached corpus');
      const db = openCached();
      corpusBuiltAt = stampBuiltAt() || Date.now();
      return db;
    } catch {
      /* fall through to rebuild */
    }
  }
  const db = await buildAndCache({ log });
  corpusBuiltAt = Date.now();
  return db;
}

/**
 * Get the shared corpus handle, building it on first use.
 * Concurrent callers share one build (the promise is memoized before await).
 *
 * A long-lived process (the stdio server, a self-hosted HTTP server, a warm
 * Function instance) used to keep its first corpus forever, because the TTL was
 * only checked when no corpus was loaded. Now a stale corpus keeps answering
 * while a replacement builds in the background, and the swap happens only when
 * the new build succeeds.
 */
export function getCorpus({ log = () => {}, ttlMs = CACHE_TTL_MS, force = false } = {}) {
  if (force) corpusPromise = null;
  if (!corpusPromise) {
    corpusPromise = loadCorpus({ log, ttlMs }).catch((err) => {
      corpusPromise = null; // let the next call retry rather than cache a failure
      throw err;
    });
    return corpusPromise;
  }
  if (!refreshing && corpusBuiltAt && Date.now() - corpusBuiltAt > ttlMs) {
    const previous = corpusPromise;
    refreshing = buildAndCache({ log })
      .then((db) => {
        corpusPromise = Promise.resolve(db);
        corpusBuiltAt = Date.now();
        cityAreaCache = null;
        // Every query on a handle is synchronous after its await, so nothing
        // is mid-read on the old handle by the time a timer fires.
        previous.then((old) => setTimeout(() => old.close?.(), 30_000).unref?.()).catch(() => {});
      })
      .catch((err) => log(`background refresh failed, keeping the current corpus: ${err.message}`))
      .finally(() => {
        refreshing = null;
      });
  }
  return corpusPromise;
}

/**
 * Words that say what kind of help someone wants without saying which help.
 *
 * WHY: the precision floor below counts query tokens. With every token counted,
 * "rental assistance" in San Jose passed on "assistance" alone and returned
 * burial benefits, and "CalFresh eligibility" ranked a museum discount above
 * CalFresh itself because its body says "eligibility" more often. These words
 * still reach the full-text search; they only stop counting as evidence that a
 * hit is relevant. When a query is made only of these words, every token counts
 * again, so "free help" still finds something.
 */
export const GENERIC_TERMS = new Set(
  (
    'a an and any are as at be by can do does for from get go how i in is it me my near ' +
    'of on or our the to what where which who with you your need needs find help program ' +
    'programs service services assistance resource resources eligibility eligible qualify ' +
    'apply applying available ordinance ordinances code codes law laws rule rules allowed ' +
    'city county area bay local'
  ).split(' ')
);

/**
 * Program bodies end with the program's keyword list, because the shared
 * builder folds keywords into the searchable body. That is right for FTS and
 * wrong for reading or relevance, so this removes the tail when it is there.
 */
export function stripKeywordTail(body, keywords) {
  const b = String(body || '');
  const kw = String(keywords || '').trim();
  if (!kw) return b;
  // Split and trim instead of /\s*,\s*/g, which can backtrack on long runs of spaces.
  const norm = (x) =>
    x
      .split(',')
      .map((t) => t.trim())
      .join(',');
  const first = kw.split(',')[0].trim();
  const idx = first ? b.lastIndexOf(first) : -1;
  if (idx > 0 && norm(b.slice(idx)) === norm(kw)) return b.slice(0, idx).trimEnd();
  return b;
}

/** Distinct lowercase word tokens of a query. */
export function queryTokens(query) {
  return [
    ...new Set(
      String(query || '')
        .toLowerCase()
        .match(/[a-z0-9]+/g) || []
    ),
  ];
}

/** The tokens that identify what was asked for; see GENERIC_TERMS. */
export function significantTokens(query) {
  const all = queryTokens(query);
  const sig = all.filter((t) => !GENERIC_TERMS.has(t));
  return sig.length ? sig : all;
}

/**
 * How many distinct significant query tokens a hit actually contains.
 *
 * WHY THIS EXISTS: the shared contract matches tokens with OR + prefix
 * (`a* OR b* OR c*`), which is correct for the web and on-device assistants
 * because a typo-correcting LLM step runs BEFORE search there. An MCP host has
 * no such step: it forwards the user's words raw, so the query
 * "zxqw nonexistent thing" matched 8 unrelated noise ordinances on "thing".
 *
 * Re-ranking in SQL would fork the retrieval contract, so instead searchCorpus
 * stays authoritative for candidate selection and this module applies
 * precision and a light re-rank afterwards.
 */
export function tokenOverlap(query, row) {
  const tokens = significantTokens(query);
  if (tokens.length === 0) return { matched: 0, total: 0, title: 0, text: 0 };
  const hay = [row.title, row.keywords, row.body, row.category, row.city, row.area]
    .join(' ')
    .toLowerCase();
  const title = String(row.title || '').toLowerCase();
  const text = `${title} ${stripKeywordTail(row.body, row.keywords).toLowerCase()}`;
  // Word-prefix, like the FTS prefix query: "rental" matches "rentals" but not
  // "parental", which is how burial benefits once answered a rent question.
  const at = (text, t) => new RegExp(`(^|[^a-z0-9])${t}`).test(text);
  return {
    matched: tokens.filter((t) => at(hay, t)).length,
    total: tokens.length,
    title: tokens.filter((t) => at(title, t)).length,
    // Title and body only. Some feeds stamp the same broad keywords on every
    // entry ("housing assistance, rental help" on burial benefits), so a match
    // that exists only in keywords is weaker evidence than one in the text.
    text: tokens.filter((t) => at(text, t)).length,
  };
}

/**
 * Minimum fraction of significant query tokens a hit must contain.
 *
 *   Higher => fewer, tighter results. Risk: someone misses help that exists.
 *   Lower  => more results. Risk: the host model cites something irrelevant
 *             as if Bay Navigator vouched for it.
 *   0      => disables the filter and the re-rank, restoring contract order.
 */
export const RELEVANCE_RATIO = Number(process.env.CARL_RELEVANCE_RATIO ?? 0.5);

/**
 * Apply the precision floor and re-rank. Pure, so tests run it on fixtures.
 *
 * Sort keys, in order: more significant tokens matched; more of them in the
 * title or body rather than only in keywords; the requested area
 * itself before Bay-Area-wide and statewide entries; a significant token in the
 * title; then the contract's own order. Keeping the contract order as the final
 * tie-break means this only moves entries that are clearly better answers.
 *
 * @param {object[]} hits rows from searchCorpus, in contract order
 * @param {string} query the raw query
 * @param {{ratio?:number, area?:string|null}} opts area is a resolved label
 */
export function refine(hits, query, { ratio = RELEVANCE_RATIO, area = null } = {}) {
  const wantArea = area ? area.toLowerCase() : null;
  let scored = hits.map((h, i) => ({ h, i, o: tokenOverlap(query, h) }));
  if (ratio > 0) {
    // Strict floor, deliberately with no "weak but real" fallback: returning
    // nothing routes the host model to guidance.noMatch(), which offers 2-1-1.
    scored = scored.filter(
      ({ o }) => o.total === 0 || o.matched >= Math.max(1, Math.ceil(o.total * ratio))
    );
    scored.sort(
      (a, b) =>
        b.o.matched - a.o.matched ||
        b.o.text - a.o.text ||
        localRank(b.h, wantArea) - localRank(a.h, wantArea) ||
        Math.min(b.o.title, 1) - Math.min(a.o.title, 1) ||
        a.i - b.i
    );
  } else if (wantArea) {
    scored.sort((a, b) => localRank(b.h, wantArea) - localRank(a.h, wantArea) || a.i - b.i);
  }
  return scored.map(({ h }) => h);
}

/** 1 when a hit is scoped to the requested area itself, else 0. */
function localRank(row, wantArea) {
  if (!wantArea) return 0;
  return String(row.area || '').toLowerCase() === wantArea ? 1 : 0;
}

// --- Area resolution -------------------------------------------------------
//
// Two problems this solves, both of which made a reasonable question return
// nothing:
//
// 1. `area` was matched with strict equality, so scoping a search to "Alameda
//    County" excluded every Statewide, Nationwide and Bay Area program. Asking
//    for CalFresh in Alameda County returned everything EXCEPT CalFresh, which
//    is statewide. The website has always kept `county OR all`; this did not.
//
// 2. Only county labels were accepted. A host model told "I need a food bank in
//    Oakland" naturally passes area: "Oakland", which matched no record at all
//    and returned silence rather than Alameda County's food banks.

/** Areas that serve everyone, whatever county is asked for. */
const UNIVERSAL_AREAS = new Set(['bay area', 'statewide', 'nationwide', '']);

let cityAreaCache = null;

/**
 * city -> canonical area label.
 *
 * The vendored copy of src/data/cities.yml comes first: it lists every Bay Area
 * city, town, and CDP, whether or not a record names it. Deriving cities from
 * the corpus alone left Dublin, Piedmont, Campbell, Cupertino, and San Bruno
 * unresolved, so a search there reported "not covered" and dropped even
 * statewide programs. Cities that only the corpus knows are added after, and
 * where a city appears under several areas the most common one wins.
 */
function cityToArea(db) {
  if (cityAreaCache) return cityAreaCache;
  cityAreaCache = new Map();
  for (const [city, county] of Object.entries(BAY_AREA_CITIES)) {
    cityAreaCache.set(city.toLowerCase(), county);
  }
  const rows = db
    .prepare(
      `SELECT LOWER(city) AS city, area, COUNT(*) AS n FROM resources
       WHERE city <> '' AND area <> '' GROUP BY LOWER(city), area ORDER BY n DESC`
    )
    .all();
  for (const r of rows) if (!cityAreaCache.has(r.city)) cityAreaCache.set(r.city, r.area);
  return cityAreaCache;
}

/**
 * Turn whatever the host model passed — a county, a city, any casing — into a
 * canonical area label. Returns null when it cannot be resolved, so the caller
 * can ignore the filter rather than silently return nothing.
 */
export function resolveArea(input, db) {
  const raw = String(input || '').trim();
  if (!raw) return null;
  let norm = raw.toLowerCase();

  // Abbreviations a person actually types. Without these "SF" resolved to null
  // and the filter was silently dropped.
  const ALIASES = {
    sf: 'san francisco',
    's.f.': 'san francisco',
    'the city': 'san francisco',
    'east bay': 'alameda county',
    'south bay': 'santa clara county',
    'north bay': 'marin county',
    'the peninsula': 'san mateo county',
    silicon_valley: 'santa clara county',
    'silicon valley': 'santa clara county',
  };
  if (ALIASES[norm]) norm = ALIASES[norm];

  const known = db
    .prepare(`SELECT DISTINCT area FROM resources WHERE area <> ''`)
    .all()
    .map((r) => r.area);

  // County form FIRST. Several cities share a name with their county — both
  // "Alameda" and "Alameda County" exist as areas — and for a FILTER the county
  // is the safer reading: it is a superset that still includes the city's own
  // programs, whereas resolving to the city would hide the rest of the county.
  const county = known.find((a) => a.toLowerCase() === `${norm} county`);
  if (county) return county;

  const exact = known.find((a) => a.toLowerCase() === norm);
  if (exact) return exact;

  // "Alameda County" typed when only "Alameda" exists as a label.
  const stripped = known.find((a) => `${a.toLowerCase()} county` === norm);
  if (stripped) return stripped;

  const byCity = cityToArea(db).get(norm);
  if (byCity) return byCity;

  return null;
}

/**
 * Does this record serve the requested area?
 *
 * Ordinances carry a city and no area, so an empty area used to read as
 * "serves everyone" and a Redwood City tenant ordinance answered a San Jose
 * rent question. An ordinance serves only the area its city belongs to.
 */
function servesArea(row, resolved, db) {
  const want = resolved.toLowerCase();
  if (row.type === 'muni_code') {
    const cityArea = db ? cityToArea(db).get(String(row.city || '').toLowerCase()) : null;
    return String(cityArea || '').toLowerCase() === want;
  }
  const area = String(row.area || '').toLowerCase();
  return area === want || UNIVERSAL_AREAS.has(area);
}

/**
 * An empty result for an area the corpus does not know.
 *
 * WHY NOT DROP THE FILTER: resolveArea returns null for anything outside the
 * Bay Area or misspelled, and the old code then searched with no area at all.
 * list_all_matching({ area: "Fresno" }) returned 100 Bay Area entries under a
 * header that said "(area=Fresno)", and a host model reported them as Fresno
 * programs. Saying "not covered" is the honest answer.
 */
function unresolved(area) {
  const page = [];
  Object.defineProperty(page, 'totalMatches', { value: 0, enumerable: false });
  Object.defineProperty(page, 'totalIsLowerBound', { value: false, enumerable: false });
  Object.defineProperty(page, 'unresolvedArea', { value: String(area), enumerable: false });
  return page;
}

/**
 * Ranked search over the corpus. Ranking comes from the shared contract; the
 * precision floor above is applied afterwards.
 *
 * @param {string} query free text
 * @param {{category?:string, area?:string, city?:string, limit?:number,
 *          type?:string, ratio?:number}} opts
 */
export async function search(query, opts = {}) {
  const db = await getCorpus();
  const { type, limit = 10, ratio = RELEVANCE_RATIO, area, ...rest } = opts;

  // Area is resolved and post-filtered here rather than handed to the shared
  // contract, which matches it with strict equality and would drop every
  // statewide program from a county-scoped search.
  const resolvedArea = area ? resolveArea(area, db) : null;
  if (area && !resolvedArea) return unresolved(area);

  // Over-fetch so filtering and re-ranking have a real candidate pool. FTS over
  // ~4,000 rows is cheap; a pool that is too small is what hides good answers.
  // Type and area are applied after the query, so they get the deepest pool.
  const overFetch = type || resolvedArea ? 500 : Math.max(limit * 8, 80);
  let hits = kp.searchCorpus(db, query, { ...rest, limit: overFetch });
  // When the pool came back full, the true count may be higher than we saw.
  const poolFull = hits.length >= overFetch;
  if (type) hits = hits.filter((h) => h.type === type);
  if (resolvedArea) hits = hits.filter((h) => servesArea(h, resolvedArea, db));
  hits = refine(hits, query, { ratio, area: resolvedArea });

  // Carry the true match count alongside the page.
  //
  // WHY: a host model asked "which museums take Museums for All?" got the top
  // 10 and reported "Carl had nothing for San Mateo County" as a fact about the
  // world. Filoli was match number 29. Nothing in the response said the list was
  // partial, so the model had no way to hedge — and for a benefits directory a
  // truncated list presented as exhaustive is the dangerous failure: someone
  // concludes no help exists near them when it does.
  const page = hits.slice(0, limit);
  Object.defineProperty(page, 'totalMatches', { value: hits.length, enumerable: false });
  Object.defineProperty(page, 'totalIsLowerBound', { value: poolFull, enumerable: false });
  Object.defineProperty(page, 'resolvedArea', { value: resolvedArea, enumerable: false });
  return page;
}

/** Look up one record by its corpus id. */
export async function getById(id) {
  const db = await getCorpus();
  const row = db
    .prepare(
      `SELECT id, type, title, body, category, area, city, keywords, url, lat, lon, meta
       FROM resources WHERE id = ?`
    )
    .get(String(id));
  if (!row) return null;
  try {
    row.meta = row.meta ? JSON.parse(row.meta) : {};
  } catch {
    row.meta = {};
  }
  return row;
}

/** Distinct facet values with counts — lets a model pick valid filters. */
export async function facets() {
  const db = await getCorpus();
  const rows = (sql) => db.prepare(sql).all();
  return {
    categories: rows(
      `SELECT category AS value, COUNT(*) AS count FROM resources
       WHERE category <> '' GROUP BY category ORDER BY count DESC`
    ),
    areas: rows(
      `SELECT area AS value, COUNT(*) AS count FROM resources
       WHERE area <> '' GROUP BY area ORDER BY count DESC`
    ),
    types: rows(
      `SELECT type AS value, COUNT(*) AS count FROM resources GROUP BY type ORDER BY count DESC`
    ),
    codeCities: rows(
      `SELECT city AS value, COUNT(*) AS count FROM resources
       WHERE type = 'muni_code' AND city <> '' GROUP BY city ORDER BY value`
    ),
  };
}

export const __testing = { cacheIsFresh, corpusPath, stampPath, kp };

/**
 * Every record matching the given filters, unranked and untruncated.
 *
 * Deliberately separate from search(): search answers "what is most relevant?"
 * and returns a page. This answers "what is ALL of it?" and returns the set. A
 * host model asked to enumerate needs the second, and given the first it will
 * present a page as the whole truth.
 */
export async function listAll({ category, area, city, type, contains, max = 200 } = {}) {
  const db = await getCorpus();
  const resolvedArea = area ? resolveArea(area, db) : null;
  if (area && !resolvedArea) return unresolved(area);

  const clauses = [];
  const params = [];
  if (category) {
    clauses.push('LOWER(category) = ?');
    params.push(String(category).toLowerCase());
  }
  if (type) {
    clauses.push('type = ?');
    params.push(type);
  }
  // Ordinances are scoped by city, not county — without this the truncation
  // notice would send a model to a tool that could not answer its question.
  if (city) {
    clauses.push('LOWER(city) = ?');
    params.push(String(city).toLowerCase());
  }
  if (contains) {
    clauses.push('(LOWER(title) LIKE ? OR LOWER(body) LIKE ? OR LOWER(keywords) LIKE ?)');
    const like = `%${String(contains).toLowerCase()}%`;
    params.push(like, like, like);
  }

  const sql =
    `SELECT id, type, title, body, category, area, city, url, meta FROM resources` +
    (clauses.length ? ` WHERE ${clauses.join(' AND ')}` : '') +
    ` ORDER BY title`;

  let rows = db.prepare(sql).all(...params);
  if (resolvedArea) rows = rows.filter((r) => servesArea(r, resolvedArea, db));

  // This tool exists BECAUSE silent truncation made a model report absence as
  // fact. It would be an embarrassing way to reintroduce the same defect, so
  // the cap is disclosed rather than applied quietly — Oakland alone has 394
  // ordinance sections against a default cap of 200.
  const page = rows.slice(0, max);
  Object.defineProperty(page, 'totalMatches', { value: rows.length, enumerable: false });
  return page;
}
