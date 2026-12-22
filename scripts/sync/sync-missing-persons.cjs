#!/usr/bin/env node
/**
 * Sync Missing Persons Alerts
 * Fetches missing children data from NCMEC (National Center for Missing & Exploited Children),
 * filters to Bay Area counties, and outputs JSON.
 *
 * Data source: NCMEC RSS feed (California), the NCMEC childDetail JSON for the
 * labelled image list, and the poster page for contact details and any photos
 * the JSON leaves out.
 * Output: public/api/missing-persons.json
 *
 * Usage: node scripts/sync-missing-persons.cjs [--verbose]
 *
 * Environment variables:
 *   PUSH_FUNCTION_KEY - Azure Function key for push-send endpoint (optional)
 *   AZURE_STORAGE_KEY - Azure Blob key for publishing the output (optional)
 *
 * The previous sync's output is read from public/api/ when present, and
 * otherwise from the public blob. CI runners start with no local copy, so
 * without the blob fallback every run treated every case as new: it re-scraped
 * every poster, re-uploaded the blob, and would have sent a push notification
 * for every open case every 15 minutes.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const https = require('https');
const { uploadToBlob } = require('../lib/azure-blob-upload.cjs');
const {
  buildCaseImages,
  parsePosterImages,
  parsePhotoMap,
  photographUrl,
} = require('../lib/ncmec-images.cjs');

const VERBOSE = process.argv.includes('--verbose');

// Paths
const OUTPUT_PATH = path.join(__dirname, '..', '..', 'public', 'api', 'missing-persons.json');
const PREVIOUS_PATH = path.join(
  __dirname,
  '..',
  '..',
  'public',
  'api',
  'missing-persons-previous.json'
);
const CITIES_PATH = path.join(__dirname, '..', '..', 'src', 'data', 'cities.yml');

// NCMEC config
const NCMEC_RSS_URL =
  'https://www.missingkids.org/missingkids/servlet/XmlServlet?act=rss&LanguageCountry=en_US&orgPrefix=NCMC&state=CA';
const NCMEC_POSTER_BASE = 'https://www.missingkids.org/poster';
const NCMEC_CHILD_DETAIL_URL =
  'https://api.missingkids.org/missingkids/servlet/JSONDataServlet?action=childDetail&caseLang=en_US';
const NCMEC_HEADERS = { 'User-Agent': 'BayNavigator/1.0 (missing-persons-sync)' };

// Push notification config
const PUSH_SEND_URL = 'https://baynavigator-push.azurewebsites.net/api/push-send';
const PUSH_FUNCTION_KEY = process.env.PUSH_FUNCTION_KEY || '';

// Azure Blob Storage config
const AZURE_STORAGE_CONTAINER = 'missing-persons';
const AZURE_STORAGE_BLOB = 'missing-persons.json';
const PUBLIC_BLOB_URL = `https://baytidesstorage.blob.core.windows.net/${AZURE_STORAGE_CONTAINER}/${AZURE_STORAGE_BLOB}`;

// Bay Area counties
const BAY_AREA_COUNTIES = [
  'Alameda County',
  'Contra Costa County',
  'Marin County',
  'Napa County',
  'San Francisco',
  'San Mateo County',
  'Santa Clara County',
  'Solano County',
  'Sonoma County',
];

// Fallback city → police department mapping for when NCMEC poster doesn't provide agency info
const CITY_PD_MAP = {
  antioch: { agency: 'Antioch Police Department', phone: '(925) 778-2441' },
  berkeley: { agency: 'Berkeley Police Department', phone: '(510) 981-5900' },
  concord: { agency: 'Concord Police Department', phone: '(925) 671-3333' },
  'daly city': { agency: 'Daly City Police Department', phone: '(650) 991-8119' },
  dublin: { agency: 'Dublin Police Department', phone: '(925) 833-6670' },
  fairfield: { agency: 'Fairfield Police Department', phone: '(707) 428-7300' },
  fremont: { agency: 'Fremont Police Department', phone: '(510) 790-6800' },
  'half moon bay': {
    agency: 'Half Moon Bay Police (San Mateo Co. Sheriff)',
    phone: '(650) 726-8286',
  },
  hayward: { agency: 'Hayward Police Department', phone: '(510) 293-7000' },
  'menlo park': { agency: 'Menlo Park Police Department', phone: '(650) 330-6300' },
  milpitas: { agency: 'Milpitas Police Department', phone: '(408) 586-2400' },
  'morgan hill': { agency: 'Morgan Hill Police Department', phone: '(408) 779-2101' },
  napa: { agency: 'Napa Police Department', phone: '(707) 253-4451' },
  novato: { agency: 'Novato Police Department', phone: '(415) 897-1122' },
  oakland: { agency: 'Oakland Police Department', phone: '(510) 238-3455' },
  'palo alto': { agency: 'Palo Alto Police Department', phone: '(650) 329-2413' },
  petaluma: { agency: 'Petaluma Police Department', phone: '(707) 778-4372' },
  pinole: { agency: 'Pinole Police Department', phone: '(510) 724-8950' },
  pittsburg: { agency: 'Pittsburg Police Department', phone: '(925) 646-2441' },
  'redwood city': { agency: 'Redwood City Police Department', phone: '(650) 780-7100' },
  richmond: { agency: 'Richmond Police Department', phone: '(510) 233-1214' },
  'rohnert park': { agency: 'Rohnert Park Police Department', phone: '(707) 584-2600' },
  'san francisco': { agency: 'San Francisco Police Department', phone: '(415) 553-0123' },
  'san jose': { agency: 'San Jose Police Department', phone: '(408) 277-8900' },
  'san mateo': { agency: 'San Mateo Police Department', phone: '(650) 522-7700' },
  'san rafael': { agency: 'San Rafael Police Department', phone: '(415) 485-3000' },
  'santa clara': { agency: 'Santa Clara Police Department', phone: '(408) 615-5580' },
  'santa rosa': { agency: 'Santa Rosa Police Department', phone: '(707) 543-3600' },
  sunnyvale: { agency: 'Sunnyvale Police Department', phone: '(408) 730-7100' },
  'union city': { agency: 'Union City Police Department', phone: '(510) 471-1365' },
  vacaville: { agency: 'Vacaville Police Department', phone: '(707) 449-5200' },
  vallejo: { agency: 'Vallejo Police Department', phone: '(707) 648-4321' },
  'walnut creek': { agency: 'Walnut Creek Police Department', phone: '(925) 943-5844' },
};

/**
 * Sanitize a value for safe logging (prevent log injection via ANSI codes, newlines, etc.)
 */
function sanitizeLogArg(arg) {
  const str = typeof arg === 'string' ? arg : String(arg);
  return str.replace(/\x1b\[[0-9;]*m/g, '').replace(/[\r\n]+/g, ' ');
}

function log(...args) {
  if (VERBOSE) console.log('[missing-persons]', ...args.map(sanitizeLogArg));
}

function warn(...args) {
  console.warn('[missing-persons]', ...args.map(sanitizeLogArg));
}

// ─── City to County Mapping ──────────────────────────────────────────────────

/**
 * Parse cities.yml to build a city name → county lookup.
 * Simple YAML parser for the flat structure used in cities.yml.
 */
function loadCityCountyMap() {
  const content = fs.readFileSync(CITIES_PATH, 'utf-8');
  const map = new Map();

  let currentName = null;
  let currentCounty = null;

  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (trimmed.startsWith('- name:')) {
      currentName = trimmed.replace('- name:', '').trim();
    } else if (trimmed.startsWith('county:')) {
      currentCounty = trimmed.replace('county:', '').trim();
      if (currentName && currentCounty) {
        map.set(currentName.toLowerCase(), currentCounty);
      }
    }
  }

  log(`Loaded ${map.size} city-to-county mappings`);
  return map;
}

/**
 * Check if a city is in the Bay Area
 */
function isBayAreaCity(cityName, cityCountyMap) {
  if (!cityName) return false;
  const county = cityCountyMap.get(cityName.toLowerCase());
  if (county && BAY_AREA_COUNTIES.includes(county)) {
    return county;
  }
  return false;
}

// ─── ID Generation ───────────────────────────────────────────────────────────

/**
 * Derive our case id from NCMEC's own case number.
 *
 * Every NCMEC id has the shape `NCMC/2101018/1`, where the middle segment is
 * the case number NCMEC itself uses — the same number in their poster URL
 * (missingkids.org/poster/NCMC/2101018/1). Using it directly means our
 * /alerts/2101018 lines up with their record, so anyone cross-checking a case
 * against NCMEC, or phoning it in to law enforcement, is quoting one number
 * rather than translating between ours and theirs.
 *
 * This replaces a random "BN" + 6 chars id. Random ids meant the only way to
 * map a case back to NCMEC was to look up our own stored table, and that table
 * had to survive forever or the URLs would silently point at the wrong child.
 * Deriving the id removes that failure mode entirely: it is reproducible from
 * the source data alone.
 *
 * Falls back to a sanitized form of the whole id if the shape ever changes, so
 * an upstream format change degrades to an ugly-but-working URL rather than a
 * collision.
 */
function caseIdFromSource(ncmecId) {
  const match = String(ncmecId || '').match(/^NCMC\/(\d+)\/\d+$/);
  if (match) return match[1];

  const fallback = String(ncmecId || '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return fallback || crypto.randomBytes(4).toString('hex');
}

/**
 * Strip HTML tags using iterative replacement to handle nested/malformed tags
 * Prevents incomplete sanitization vulnerabilities
 */
function stripHtmlTags(str) {
  let prev;
  do {
    prev = str;
    str = str.replace(/<[^>]*>/g, '');
  } while (str !== prev);
  return str.trim();
}

/** JSON.stringify with object keys sorted, for order-independent comparison. */
function stableStringify(value) {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value)
      .sort()
      .filter((k) => value[k] !== undefined)
      .map((k) => `${JSON.stringify(k)}:${stableStringify(value[k])}`)
      .join(',')}}`;
  }
  return JSON.stringify(value) ?? 'null';
}

/** Decode the few entities NCMEC's poster uses in text. `&amp;` goes last. */
function decodeHtmlEntities(str) {
  return String(str || '')
    .replace(/&#(\d+);/g, (_m, d) => String.fromCharCode(parseInt(d, 10)))
    .replace(/&#x([0-9a-f]+);/gi, (_m, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

// ─── RSS Parsing ─────────────────────────────────────────────────────────────

/**
 * Fetch and parse the NCMEC RSS feed for California
 */
async function fetchRSSFeed() {
  log('Fetching NCMEC RSS feed...');
  try {
    const resp = await fetch(NCMEC_RSS_URL, {
      headers: { 'User-Agent': 'BayNavigator/1.0 (missing-persons-sync)' },
      signal: AbortSignal.timeout(30000),
    });

    if (!resp.ok) {
      warn(`RSS feed HTTP ${resp.status}`);
      return [];
    }

    const xml = await resp.text();
    return parseRSSItems(xml);
  } catch (e) {
    warn(`RSS feed error: ${e.message}`);
    return [];
  }
}

/**
 * Parse RSS XML into items. Simple parser for RSS 2.0 structure.
 */
function parseRSSItems(xml) {
  const items = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;

  while ((match = itemRegex.exec(xml)) !== null) {
    const itemXml = match[1];
    const item = {
      title: extractTag(itemXml, 'title'),
      link: extractTag(itemXml, 'link'),
      description: extractTag(itemXml, 'description'),
      pubDate: extractTag(itemXml, 'pubDate'),
      guid: extractTag(itemXml, 'guid'),
    };

    // Extract enclosure (photo)
    const enclosureMatch = itemXml.match(/<enclosure\s+([^>]+)\/>/);
    if (enclosureMatch) {
      const attrs = enclosureMatch[1];
      item.photoUrl = extractAttr(attrs, 'url');
    }

    // Parse NCMEC case ID from guid (e.g., "NCMC/2059400/1")
    item.ncmecId = item.guid || '';

    // Parse details from description
    // Format: "Name, Age Now: 17, Missing: 08/19/2025. Missing From City, ST."
    const desc = item.description || '';
    const ageMatch = desc.match(/Age Now:\s*(\d+)/);
    const missingDateMatch = desc.match(/Missing:\s*([\d/]+)/);
    const missingFromMatch = desc.match(/Missing From\s+([^,]+),\s*(\w+)/);

    item.age = ageMatch ? parseInt(ageMatch[1]) : null;
    item.missingDate = missingDateMatch ? missingDateMatch[1] : null;
    item.missingCity = missingFromMatch ? missingFromMatch[1].trim() : null;
    item.missingState = missingFromMatch ? missingFromMatch[2].trim() : null;

    // Extract name from title (format: "Name (ST)" or "Missing: Name (ST)")
    const nameMatch = (item.title || '').match(/^(.+?)\s*\(/);
    let rawName = nameMatch ? nameMatch[1].trim() : (item.title || '').trim();
    // Strip common prefixes: "Missing:", "Endangered Missing:", or bare ":"
    rawName = rawName
      .replace(/^(?:Endangered\s+)?Missing\s*:\s*/i, '')
      .replace(/^:\s*/, '')
      .trim();
    item.name = rawName;

    items.push(item);
  }

  log(`Parsed ${items.length} items from RSS feed`);
  return items;
}

function extractTag(xml, tag) {
  const match = xml.match(
    new RegExp(`<${tag}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?<\\/${tag}>`)
  );
  return match ? match[1].trim() : '';
}

function extractAttr(str, attr) {
  const match = str.match(new RegExp(`${attr}="([^"]+)"`));
  return match ? match[1] : '';
}

// ─── NCMEC Webservice ────────────────────────────────────────────────────────

/**
 * Fetch detailed case info from NCMEC poster page.
 * Scrapes the poster page for additional details beyond the RSS feed.
 */
async function fetchCaseDetails(ncmecId) {
  const url = `${NCMEC_POSTER_BASE}/${ncmecId}`;
  log(`Fetching case details: ${url}`);

  try {
    const resp = await fetch(url, {
      headers: { 'User-Agent': 'BayNavigator/1.0 (missing-persons-sync)' },
      signal: AbortSignal.timeout(15000),
    });

    if (!resp.ok) {
      log(`Case details HTTP ${resp.status} for ${ncmecId}`);
      return null;
    }

    const html = await resp.text();
    const details = parsePosterPage(html);
    details.posterImages = parsePosterImages(html);
    return details;
  } catch (e) {
    log(`Case details error for ${ncmecId}: ${e.message}`);
    return null;
  }
}

/**
 * Parse the NCMEC poster page HTML for structured data
 */
function parsePosterPage(html) {
  const details = {};

  // Physical details. The current poster layout only carries sex, as
  // <p class="sex">…<span class="dynamic">Female</span></p>; the labelled
  // fields below are kept for older layouts that still list them.
  const sexMatch = html.match(
    /<p\s+class="sex"[^>]*>[\s\S]*?<span\s+class="dynamic">([^<]+)<\/span>/i
  );
  details.sex = (sexMatch && sexMatch[1].trim()) || extractFieldFromHtml(html, 'Sex') || '';
  details.race = extractFieldFromHtml(html, 'Race') || '';
  details.hairColor = extractFieldFromHtml(html, 'Hair Color') || '';
  details.eyeColor = extractFieldFromHtml(html, 'Eye Color') || '';
  details.height = extractFieldFromHtml(html, 'Height') || '';
  details.weight = extractFieldFromHtml(html, 'Weight') || '';
  details.dateOfBirth = extractFieldFromHtml(html, 'Date of Birth') || '';

  // Circumstances. The current layout puts them in a poster-container's
  // <p class="description">, with a commented-out duplicate first, so strip HTML comments before matching.
  const uncommented = html.replace(/<!--[\s\S]*?-->/g, '');
  const circumstancesMatch =
    uncommented.match(
      /class="poster-container"[^>]*>\s*<p\s+class="description"[^>]*>([\s\S]*?)<\/p>/i
    ) || uncommented.match(/(?:Circumstances|circumstances)[^>]*>[\s\S]*?<[^>]*>([\s\S]*?)<\//);
  if (circumstancesMatch) {
    // The poster HTML-encodes apostrophes ("Sydney&#39;s"); store plain text.
    details.circumstances = decodeHtmlEntities(stripHtmlTags(circumstancesMatch[1]))
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Contact info — NCMEC poster format: <p class="sheriff-info">Agency (ST) <a href="tel:..."></a><a href="tel:...">phone</a></p>
  const agencyPhoneMatch = html.match(
    /<p\s+class="sheriff-info">\s*([^<]+?\(\w{2}\))\s*(?:<a[^>]*><\/a>)*\s*<a\s+href="tel:[^"]*">([^<]+)<\/a>/i
  );
  if (agencyPhoneMatch) {
    details.contactAgency = agencyPhoneMatch[1].trim();
    details.contactPhone = agencyPhoneMatch[2].trim();
  }

  return details;
}

function extractFieldFromHtml(html, fieldName) {
  const regex = new RegExp(`${fieldName}[^>]*>[^<]*</[^>]+>\\s*<[^>]+>([^<]+)`, 'i');
  const match = html.match(regex);
  return match ? match[1].trim() : '';
}

/**
 * Fetch NCMEC's structured record for one case. Returns its `childBean`, or
 * null when the service is unavailable.
 */
async function fetchChildDetail(ncmecId) {
  const match = String(ncmecId || '').match(/^(\w+)\/(\d+)\/(\d+)$/);
  if (!match) return null;
  const [, org, caseNum, seq] = match;
  const url = `${NCMEC_CHILD_DETAIL_URL}&orgPrefix=${org}&caseNum=${caseNum}&seqNum=${seq}`;
  try {
    const resp = await fetch(url, { headers: NCMEC_HEADERS, signal: AbortSignal.timeout(15000) });
    if (!resp.ok) {
      log(`childDetail HTTP ${resp.status} for ${ncmecId}`);
      return null;
    }
    const data = await resp.json();
    return data?.status === 'success' && data.childBean ? data.childBean : null;
  } catch (e) {
    log(`childDetail error for ${ncmecId}: ${e.message}`);
    return null;
  }
}

/**
 * md5 of each photoMap file, so poster images can be matched against them.
 * A file that does not load maps to null and is left out of the gallery.
 *
 * `complete` is false when any file failed for a reason that may pass (a
 * timeout, a 5xx, a non-image body). A 404 or 410 means NCMEC has no such
 * file, which is a final answer, so it does not make the result incomplete.
 */
async function fetchPhotoHashes(org, caseNum, photoMap) {
  const hashes = {};
  let complete = true;
  for (const { code } of parsePhotoMap(photoMap)) {
    try {
      const resp = await fetch(photographUrl(org, caseNum, code), {
        headers: NCMEC_HEADERS,
        signal: AbortSignal.timeout(20000),
      });
      const type = resp.headers.get('content-type') || '';
      if (!resp.ok || !type.startsWith('image/')) {
        hashes[code] = null;
        if (resp.status !== 404 && resp.status !== 410) complete = false;
        continue;
      }
      const buf = Buffer.from(await resp.arrayBuffer());
      hashes[code] = crypto.createHash('md5').update(buf).digest('hex');
    } catch (e) {
      log(`photo ${code} error for ${caseNum}: ${e.message}`);
      hashes[code] = null;
      complete = false;
    }
  }
  return { hashes, complete };
}

/**
 * The ordered image list for a case, as `{ images, complete }`.
 *
 * `complete` is true only when the childDetail JSON, the poster, and every
 * photoMap file all answered. Anything less is still worth showing, but the
 * caller marks the case so the next sync fetches it again. Returns null when
 * neither NCMEC source answered at all.
 */
async function fetchCaseImages(item, details) {
  const match = String(item.ncmecId || '').match(/^(\w+)\/(\d+)\/\d+$/);
  if (!match) return { images: [], complete: true };
  const [, org, caseNum] = match;
  const childBean = await fetchChildDetail(item.ncmecId);
  if (!childBean && !details?.posterImages?.length) return null;
  const { hashes: photoHashes, complete: hashesComplete } = childBean
    ? await fetchPhotoHashes(org, caseNum, childBean.photoMap)
    : { hashes: {}, complete: false };
  const images = buildCaseImages({
    name: item.name,
    orgPrefix: org,
    caseNumber: caseNum,
    childBean,
    photoHashes,
    posterImages: details?.posterImages || [],
    circumstances: details?.circumstances || childBean?.circumstance || '',
  });
  return { images, complete: Boolean(childBean && details && hashesComplete) };
}

// ─── Push Notifications ──────────────────────────────────────────────────────

/**
 * Send push notification for new missing person cases
 */
async function sendPushNotification(newCase) {
  if (!PUSH_FUNCTION_KEY) {
    log('No PUSH_FUNCTION_KEY set, skipping push notification');
    return;
  }

  log(`Sending push notification for ${newCase.name}...`);

  try {
    const resp = await fetch(`${PUSH_SEND_URL}?code=${encodeURIComponent(PUSH_FUNCTION_KEY)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        notification: {
          title: `Missing Person Alert: ${newCase.name}`,
          body: `${newCase.name}, age ${newCase.age}, missing from ${newCase.missingFrom.city}. Tap for details.`,
          data: {
            type: 'missing-persons',
            tag: `missing-${newCase.id}`,
            url: `/alerts/${newCase.id}`,
            requireInteraction: true,
            threadId: 'missing-persons',
            channelId: 'missing-persons',
          },
        },
        tags: ['missing-persons:enabled'],
      }),
    });

    if (resp.ok) {
      log(`Push notification sent for ${newCase.name}`);
    } else {
      warn(`Push notification failed: HTTP ${resp.status}`);
    }
  } catch (e) {
    warn(`Push notification error: ${e.message}`);
  }
}

// ─── Main Pipeline ───────────────────────────────────────────────────────────

/**
 * Read the last published output from the public blob. Returns null when it
 * cannot be fetched or parsed, in which case the sync starts fresh.
 */
async function fetchPublishedData() {
  try {
    const resp = await fetch(PUBLIC_BLOB_URL, { signal: AbortSignal.timeout(15000) });
    if (!resp.ok) {
      warn(`Published data HTTP ${resp.status}, starting fresh`);
      return null;
    }
    const data = await resp.json();
    if (!Array.isArray(data.cases)) return null;
    log(`Loaded ${data.cases.length} previously published cases from blob`);
    return data;
  } catch (e) {
    warn(`Could not load published data (${e.message}), starting fresh`);
    return null;
  }
}

async function main() {
  console.log('[missing-persons] Starting sync...');

  // Load city-county mapping
  const cityCountyMap = loadCityCountyMap();

  // Load existing data for deduplication and ID preservation
  let existingData = { cases: [], idMap: {}, lastSync: null };
  if (fs.existsSync(OUTPUT_PATH)) {
    try {
      existingData = JSON.parse(fs.readFileSync(OUTPUT_PATH, 'utf-8'));
    } catch {
      warn('Could not parse existing data, starting fresh');
    }
  } else {
    existingData = (await fetchPublishedData()) || existingData;
  }

  const idMap = existingData.idMap || {};

  // Save previous state for diffing
  if (fs.existsSync(OUTPUT_PATH)) {
    fs.copyFileSync(OUTPUT_PATH, PREVIOUS_PATH);
  }

  // 1. Fetch RSS feed
  const rssItems = await fetchRSSFeed();
  if (rssItems.length === 0) {
    warn('No items from RSS feed, keeping existing data');
    return;
  }

  // 2. Filter to Bay Area
  const bayAreaItems = [];
  for (const item of rssItems) {
    const county = isBayAreaCity(item.missingCity, cityCountyMap);
    if (county) {
      item.county = county;
      bayAreaItems.push(item);
      log(`Bay Area match: ${item.name} from ${item.missingCity} (${county})`);
    }
  }

  log(`${bayAreaItems.length} of ${rssItems.length} cases are in the Bay Area`);

  // 3. Process each case
  const cases = [];
  const newCases = [];

  for (const item of bayAreaItems) {
    // "New" still means "not seen in a previous sync" — that is what drives push
    // notifications, and it must not change just because ids became derivable.
    const isNew = !idMap[item.ncmecId];

    // Deterministic from NCMEC's own case number; idMap is now only a record of
    // what we have already seen, not the source of truth for the id.
    const bnId = caseIdFromSource(item.ncmecId);

    // Any previously-issued random "BN…" id is kept as an alias. Push
    // notifications we already sent contain `/alerts/<old id>`, and a person
    // tapping one is looking for a missing child — they must not land on a 404
    // because we tidied up our id scheme. The alerts route renders these as
    // redirects to the canonical id.
    const previousId = idMap[item.ncmecId];
    const legacyIds = previousId && previousId !== bnId ? [previousId] : [];

    idMap[item.ncmecId] = bnId;

    // Build case object
    const caseObj = {
      id: bnId,
      legacyIds,
      sourceId: item.ncmecId,
      source: 'ncmec',
      name: item.name,
      age: item.age,
      missingDate: item.missingDate,
      missingFrom: {
        city: item.missingCity,
        county: item.county,
        state: item.missingState || 'CA',
      },
      photoUrl: item.photoUrl || '',
      posterUrl: item.link || `${NCMEC_POSTER_BASE}/${item.ncmecId}`,
      contact: {
        agency: '',
        phone: '1-800-THE-LOST (1-800-843-5678)',
      },
      syncedAt: new Date().toISOString(),
    };

    const existing = existingData.cases?.find((c) => c.sourceId === item.ncmecId);
    // Cases scraped while the poster parser was out of date have no sex and no
    // circumstances. Re-fetch those once so the backfill happens on its own.
    // Cases whose image list is missing or incomplete (a source failed last
    // time, or the case predates `imagesComplete`) are fetched again too.
    const needsBackfill =
      !isNew &&
      existing &&
      ((!existing.physical?.sex && !existing.circumstances) || existing.imagesComplete !== true);

    // Fetch detailed info from NCMEC poster page (new cases and backfills only)
    if (isNew || needsBackfill) {
      const details = await fetchCaseDetails(item.ncmecId);
      if (details) {
        caseObj.physical = {
          sex: details.sex,
          race: details.race,
          height: details.height,
          weight: details.weight,
          hairColor: details.hairColor,
          eyeColor: details.eyeColor,
        };
        caseObj.dateOfBirth = details.dateOfBirth;
        caseObj.circumstances = details.circumstances || '';
        if (details.contactAgency) {
          caseObj.contact.agency = details.contactAgency;
        }
        if (details.contactPhone) {
          caseObj.contact.phone = details.contactPhone;
        }
      }

      // Every image NCMEC publishes for the case, primary first. `photoUrl`
      // stays as it was for readers that only know the single image.
      const result = await fetchCaseImages(item, details);
      if (result) {
        // An incomplete retry must not replace a fuller list from an earlier sync.
        // When a photoMap file fails, its poster copy matches nothing and would
        // be shown under the wrong label, so a partial result is used only for
        // a case that has no list yet.
        const keepExisting =
          !result.complete && Array.isArray(existing?.images) && existing.images.length > 0;
        caseObj.images = keepExisting ? existing.images : result.images;
        caseObj.imagesComplete = result.complete;
        if (!caseObj.photoUrl && caseObj.images[0]) caseObj.photoUrl = caseObj.images[0].url;
      } else if (Array.isArray(existing?.images)) {
        caseObj.images = existing.images;
        caseObj.imagesComplete = false;
      }

      // A backfill whose poster fetch failed keeps what it already had.
      if (!details && existing) {
        caseObj.physical = existing.physical;
        caseObj.dateOfBirth = existing.dateOfBirth;
        caseObj.circumstances = existing.circumstances;
        if (existing.contact?.agency) caseObj.contact.agency = existing.contact.agency;
        if (existing.contact?.phone) caseObj.contact.phone = existing.contact.phone;
      }

      // Fallback: if no agency from NCMEC poster, use city-to-PD mapping
      if (!caseObj.contact.agency && item.missingCity) {
        const pd = CITY_PD_MAP[item.missingCity.toLowerCase()];
        if (pd) {
          caseObj.contact.agency = pd.agency;
          caseObj.contact.phone = pd.phone;
          log(`Using city PD fallback for ${item.name}: ${pd.agency}`);
        }
      }

      // LLM enrichment was removed with the retired inference server. The
      // fields stay in the output because the apps and the site read them.
      caseObj.summary = caseObj.circumstances || '';
      caseObj.caseType = 'Missing';
      caseObj.lastSeenWearing = '';
      caseObj.enrichedByLlm = false;

      if (isNew) {
        newCases.push(caseObj);
      } else if (existing?.syncedAt) {
        caseObj.syncedAt = existing.syncedAt;
      }

      // Be polite to NCMEC servers
      await new Promise((r) => setTimeout(r, 1000));
    } else {
      // Reuse existing data for known cases
      if (existing) {
        // Keep the first-seen timestamp so an unchanged case does not change
        // the fingerprint below and trigger a re-upload.
        caseObj.syncedAt = existing.syncedAt || caseObj.syncedAt;
        caseObj.physical = existing.physical;
        caseObj.dateOfBirth = existing.dateOfBirth;
        caseObj.circumstances = existing.circumstances;
        caseObj.summary = existing.summary;
        caseObj.caseType = existing.caseType;
        caseObj.lastSeenWearing = existing.lastSeenWearing;
        caseObj.enrichedByLlm = existing.enrichedByLlm;
        if (Array.isArray(existing.images)) caseObj.images = existing.images;
        caseObj.imagesComplete = existing.imagesComplete;
        if (existing.contact?.agency) {
          caseObj.contact.agency = existing.contact.agency;
        }
        if (existing.contact?.phone) {
          caseObj.contact.phone = existing.contact.phone;
        }
      }
    }

    cases.push(caseObj);
  }

  // Sort by missing date, most recent first
  cases.sort((a, b) => {
    const dateA = a.missingDate ? new Date(a.missingDate) : new Date(0);
    const dateB = b.missingDate ? new Date(b.missingDate) : new Date(0);
    return dateB - dateA;
  });

  // 4. Check if case data actually changed before writing/uploading
  // Key order differs between a refetched case and a reused one, so compare
  // with sorted keys; plain JSON.stringify saw a change on every run.
  const caseFingerprint = stableStringify(cases);
  const existingFingerprint = stableStringify(existingData.cases || []);

  if (caseFingerprint === existingFingerprint && newCases.length === 0) {
    console.log(
      `[missing-persons] No changes detected — skipping write and upload (${cases.length} cases unchanged)`
    );
    console.log('[missing-persons] Sync complete');
    return;
  }

  const output = {
    cases,
    idMap,
    lastSync: new Date().toISOString(),
    totalCalifornia: rssItems.length,
    totalBayArea: cases.length,
    newCasesThisSync: newCases.length,
  };

  // Write output file using atomic write to temp file + rename (avoids TOCTOU race)
  const outputDir = path.dirname(OUTPUT_PATH);
  const jsonString = JSON.stringify(output, null, 2);
  const tmpPath = OUTPUT_PATH + '.tmp.' + process.pid;

  fs.mkdirSync(outputDir, { recursive: true });
  try {
    fs.writeFileSync(tmpPath, jsonString);
    fs.renameSync(tmpPath, OUTPUT_PATH);
  } catch (err) {
    // Clean up temp file on failure
    try {
      fs.unlinkSync(tmpPath);
    } catch (_) {
      /* ignore */
    }
    console.error(`[missing-persons] Failed to write file: ${sanitizeLogArg(err.message)}`);
    throw err;
  }
  console.log(
    `[missing-persons] Wrote ${cases.length} Bay Area cases (${newCases.length} new) to ${OUTPUT_PATH}`
  );

  // 5. Upload to Azure Blob Storage
  await uploadToBlob({
    container: AZURE_STORAGE_CONTAINER,
    blob: AZURE_STORAGE_BLOB,
    data: jsonString,
    label: 'missing-persons',
  });

  // 6. Send push notifications for new cases
  if (newCases.length > 0) {
    console.log(`[missing-persons] ${newCases.length} new case(s) detected`);
    for (const newCase of newCases) {
      await sendPushNotification(newCase);
    }
  }

  console.log('[missing-persons] Sync complete');
}

main().catch((e) => {
  console.error('[missing-persons] Fatal error:', sanitizeLogArg(e.message || e));
  process.exit(1);
});
