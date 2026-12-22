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
import { intentRank, inCategory, rewriteQuery } from './intent.mjs';

export {
  intentRank,
  inCategory,
  rowCategories,
  isHousingQuery,
  queryTopics,
  rewriteQuery,
} from './intent.mjs';

const require = createRequire(import.meta.url);
const kp = require('./vendor/knowledge-pack.cjs');
const BAY_AREA_CITIES = require('./vendor/bay-area-cities.json');

export const CORPUS_FILE = 'corpus.sqlite';
export const STAMP_FILE = 'corpus.stamp.json';

/**
 * Bumped whenever loadRecords() changes what a record carries. A cached corpus
 * built by older code lacks the new fields, so a different version rebuilds.
 */
export const CORPUS_SCHEMA = 2;

/**
 * Program fields that the shared builder folds into one searchable body and
 * otherwise drops. Carl keeps them apart in `meta`, so get_resource can return
 * hours, the last-verified date, and secondary phones as their own fields, and
 * show the description without the keyword list glued to its end.
 *
 * WHY HERE AND NOT IN THE BUILDER: the builder is the shared retrieval contract
 * (vendored verbatim, mirrored in Swift). Adding display fields to `meta` after
 * it runs changes nothing about ranking, so the contract stays byte-identical.
 */
export function enrichProgramMeta(records, programs) {
  const byId = new Map(
    (Array.isArray(programs?.programs) ? programs.programs : [])
      .filter((p) => p && p.id)
      .map((p) => [String(p.id), p])
  );
  const list = (v) => (Array.isArray(v) ? v.filter(Boolean).map(String) : []);
  for (const r of records) {
    const p = byId.get(r.id);
    if (!p) continue;
    const extra = {
      summary: p.description || undefined,
      description: p.fullDescription || undefined,
      whatTheyOffer: p.whatTheyOffer || undefined,
      howToGetIt: p.howToGetIt || undefined,
      requirements: p.requirements || undefined,
      hours: p.hours || undefined,
      lastVerified: p.lastUpdated || undefined,
      subcategory: p.subcategory || undefined,
      groups: list(p.groups).length ? list(p.groups) : undefined,
      // Every category the entry belongs to, primary first. `category` stays
      // the filename-derived primary, so older clients see no change.
      categories: [...new Set([p.category, ...list(p.categories)].filter(Boolean))],
      phones: Array.isArray(p.phones)
        ? p.phones
            .filter((x) => x && x.number)
            .map((x) => ({ label: String(x.label || ''), number: String(x.number) }))
        : undefined,
    };
    if (extra.phones && extra.phones.length === 0) delete extra.phones;
    for (const [k, v] of Object.entries(extra)) if (v !== undefined) r.meta[k] = v;
  }
  return records;
}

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

  const programRecords = enrichProgramMeta(kp.loadPrograms(programs), programs);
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
    if (stamp.schema !== CORPUS_SCHEMA) return false; // built by older code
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
      JSON.stringify({
        builtAt: Date.now(),
        dataBase: DATA_BASE,
        schema: CORPUS_SCHEMA,
        records: records.length,
      }),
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
    'city county area bay local am im tonight today now asap please someone ' +
    // Nearly every entry in a directory of free help says "free", so the word
    // carried no evidence: "free dental" ranked museums with free days above
    // dental clinics, and "free phone" ranked state parks.
    'free cheap low cost costs affordable nocost'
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
  // Compare with whitespace around commas removed. Split and trim instead of
  // /\s*,\s*/g, which can backtrack on long runs of spaces.
  const norm = (x) =>
    x
      .split(',')
      .map((t) => t.trim())
      .join(',');
  const want = norm(kw);
  // Walk back through every place the first keyword appears. The old version
  // tried only the LAST one, so a keyword list that repeats its first term
  // ("Salesforce, ..., Salesforce Tower") was never found and the whole list
  // stayed glued to the end of the description.
  const first = kw.split(',')[0].trim();
  if (!first) return b;
  for (let idx = b.lastIndexOf(first); idx > 0; idx = b.lastIndexOf(first, idx - 1)) {
    if (norm(b.slice(idx)) === want) return b.slice(0, idx).trimEnd();
  }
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
 * Sort keys, in order: off-topic entries last; more significant tokens matched; topic fit (entries in
 * the categories the query is about first, leisure entries and unrequested
 * ordinances last, see intent.mjs); more of the tokens in the title or body rather than only in
 * keywords; the requested area itself before Bay-Area-wide and statewide
 * entries; a significant token in the title; then the contract's own order.
 * Keeping the contract order as the final tie-break means this only moves
 * entries that are clearly better answers.
 *
 * @param {object[]} hits rows from searchCorpus, in contract order
 * @param {string} query the raw query
 * @param {{ratio?:number, area?:string|null, lawScoped?:boolean}} opts area is a
 *   resolved label; lawScoped says the caller already restricted to law
 */
export function refine(
  hits,
  query,
  { ratio = RELEVANCE_RATIO, area = null, city = null, lawScoped = false } = {}
) {
  const wantArea = area ? area.toLowerCase() : null;
  const wantCity = city ? city.toLowerCase() : null;
  let scored = hits.map((h, i) => ({
    h,
    i,
    o: tokenOverlap(query, h),
    t: intentRank(h, query, { lawScoped }),
  }));
  if (ratio > 0) {
    // Strict floor, deliberately with no "weak but real" fallback: returning
    // nothing routes the host model to guidance.noMatch(), which offers 2-1-1.
    scored = scored.filter(
      ({ o }) => o.total === 0 || o.matched >= Math.max(1, Math.ceil(o.total * ratio))
    );
    // An off-topic entry sinks below every on-topic one, however many words it
    // matched: Pets of the Homeless says both "emergency" and "shelter".
    scored.sort(
      (a, b) =>
        (a.t < 0) - (b.t < 0) ||
        b.o.matched - a.o.matched ||
        b.t - a.t ||
        // A program in the person's own city beats a regional one that says
        // the words more often: Novato's senior lunch before a South Bay food bank.
        localRank(b.h, wantArea, wantCity) - localRank(a.h, wantArea, wantCity) ||
        b.o.text - a.o.text ||
        Math.min(b.o.title, 1) - Math.min(a.o.title, 1) ||
        a.i - b.i
    );
  } else if (wantArea) {
    scored.sort(
      (a, b) => localRank(b.h, wantArea, wantCity) - localRank(a.h, wantArea, wantCity) || a.i - b.i
    );
  }
  return scored.map(({ h }) => h);
}

/**
 * 2 when a hit serves the requested city itself, 1 when it is scoped to the
 * requested county, else 0.
 *
 * A county-wide agency that lists the cities it serves in its keywords counts
 * as serving them. San Mateo County's eight Core Service Agencies each serve a
 * set of cities, and a Daly City rent question should open with the Daly City
 * agency, not the one in East Palo Alto.
 */
export function localRank(row, wantArea, wantCity = null) {
  if (wantCity) {
    if (String(row.city || '').toLowerCase() === wantCity) return 2;
    const served = String(row.keywords || '')
      .toLowerCase()
      .split(',')
      .map((k) => k.trim());
    if (served.includes(wantCity)) return 2;
  }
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
 * The city an area filter names, or null when it names a county or region.
 *
 * WHY: an ordinance binds only inside its own city. A Daly City rent question
 * used to return Redwood City ordinances, because the city resolved to San
 * Mateo County and every ordinance in that county passed the area filter.
 * When the person named a city, other cities' ordinances are never the answer.
 *
 * A name that is both a city and a county ("San Mateo", "Alameda") counts as
 * the city here. Programs still resolve it to the county (see resolveArea), and
 * no single city's ordinance applies county-wide either, so the narrower
 * reading loses nothing a person could use.
 */
export function resolveCity(input) {
  const norm = String(input || '')
    .trim()
    .toLowerCase();
  if (!norm || /\bcounty$/.test(norm)) return null;
  const hit = Object.keys(BAY_AREA_CITIES).find((c) => c.toLowerCase() === norm);
  return hit || null;
}

/**
 * Does this record serve the requested area?
 *
 * Ordinances carry a city and no area, so an empty area used to read as
 * "serves everyone" and a Redwood City tenant ordinance answered a San Jose
 * rent question. An ordinance serves only the area its city belongs to.
 */
function servesArea(row, resolved, db, city = null) {
  const want = resolved.toLowerCase();
  if (row.type === 'muni_code') {
    if (city) return String(row.city || '').toLowerCase() === city.toLowerCase();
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
export async function search(rawQuery, opts = {}) {
  const db = await getCorpus();
  // Colloquial phrasings in, directory wording out ("clean my record" becomes
  // "expungement"). Both candidate selection and the re-rank see the rewrite.
  const query = rewriteQuery(rawQuery);
  const { type, limit = 10, ratio = RELEVANCE_RATIO, area, category, ...rest } = opts;

  // Area is resolved and post-filtered here rather than handed to the shared
  // contract, which matches it with strict equality and would drop every
  // statewide program from a county-scoped search.
  const resolvedArea = area ? resolveArea(area, db) : null;
  if (area && !resolvedArea) return unresolved(area);
  const areaCity = area ? resolveCity(area) : null;

  // Over-fetch so filtering and re-ranking have a real candidate pool. FTS over
  // ~4,000 rows is cheap; a pool that is too small is what hides good answers.
  // Type, area, and category are applied after the query, so they get the
  // deepest pool. Category is ours rather than the contract's because an entry
  // can belong to more than one (Haven Family House is community and housing),
  // and the contract matches only the primary category column.
  const overFetch = type || resolvedArea || category ? 500 : Math.max(limit * 8, 80);
  let hits = kp.searchCorpus(db, query, { ...rest, limit: overFetch });
  // When the pool came back full, the true count may be higher than we saw.
  const poolFull = hits.length >= overFetch;
  if (type) hits = hits.filter((h) => h.type === type);
  if (category) hits = hits.filter((h) => inCategory(h, category));
  if (resolvedArea) hits = hits.filter((h) => servesArea(h, resolvedArea, db, areaCity));
  const lawScoped = type === 'muni_code' || type === 'ca_code';
  hits = refine(hits, query, { ratio, area: resolvedArea, city: areaCity, lawScoped });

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
  const areaCity = area ? resolveCity(area) : null;

  const clauses = [];
  const params = [];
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

  let rows = db
    .prepare(sql)
    .all(...params)
    .map((r) => {
      try {
        return { ...r, meta: r.meta ? JSON.parse(r.meta) : {} };
      } catch {
        return { ...r, meta: {} };
      }
    });
  if (category) rows = rows.filter((r) => inCategory(r, category));
  if (resolvedArea) rows = rows.filter((r) => servesArea(r, resolvedArea, db, areaCity));

  // This tool exists BECAUSE silent truncation made a model report absence as
  // fact. It would be an embarrassing way to reintroduce the same defect, so
  // the cap is disclosed rather than applied quietly — Oakland alone has 394
  // ordinance sections against a default cap of 200.
  const page = rows.slice(0, max);
  Object.defineProperty(page, 'totalMatches', { value: rows.length, enumerable: false });
  return page;
}
