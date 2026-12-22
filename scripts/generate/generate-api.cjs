#!/usr/bin/env node
/**
 * Generate Static JSON API from YAML Program Data
 *
 * This script converts YAML program files into JSON API endpoints
 * for consumption by the mobile app.
 */

const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

// Configuration
// Data files are now in src/data (Astro project structure)
// API output goes to public/api so Astro copies it to dist/api
const DATA_DIR = path.join(__dirname, '../../src/data');
const CITIES_FILE = path.join(__dirname, '../../src/data/cities.yml');
const API_DIR = path.join(__dirname, '../../public/api');
const PROGRAMS_DIR = path.join(API_DIR, 'programs');

// Ensure API directories exist
if (!fs.existsSync(API_DIR)) {
  fs.mkdirSync(API_DIR, { recursive: true });
}
if (!fs.existsSync(PROGRAMS_DIR)) {
  fs.mkdirSync(PROGRAMS_DIR, { recursive: true });
} else {
  // Clean up old program files to remove deleted programs
  const oldFiles = fs.readdirSync(PROGRAMS_DIR).filter((f) => f.endsWith('.json'));
  oldFiles.forEach((f) => fs.unlinkSync(path.join(PROGRAMS_DIR, f)));
  console.log(`🧹 Cleaned up ${oldFiles.length} old program files`);
}

// Category metadata with icons
const CATEGORY_METADATA = {
  'benefits-offices': { name: 'Benefits Offices', icon: '🏢' },
  community: { name: 'Community', icon: '🏘️' },
  education: { name: 'Education', icon: '📚' },
  employment: { name: 'Employment', icon: '💼' },
  equipment: { name: 'Equipment', icon: '🔧' },
  'federal-benefits': { name: 'Federal Benefits', icon: '🏛️' },
  finance: { name: 'Finance', icon: '💰' },
  food: { name: 'Food', icon: '🍎' },
  health: { name: 'Health', icon: '💊' },
  housing: { name: 'Housing', icon: '🏠' },
  legal: { name: 'Legal', icon: '⚖️' },
  lgbtq: { name: 'LGBTQ+', icon: '🏳️‍🌈' },
  'library-resources': { name: 'Library Resources', icon: '📖' },
  'pet-resources': { name: 'Pet Resources', icon: '🐾' },
  recreation: { name: 'Recreation', icon: '⚽' },
  retail: { name: 'Retail', icon: '🛍️' },
  safety: { name: 'Safety', icon: '🛡️' },
  technology: { name: 'Technology', icon: '💻' },
  transportation: { name: 'Transportation', icon: '🚌' },
  utilities: { name: 'Utilities', icon: '🏠' },
};

// Groups metadata with icons (formerly "eligibility")
const GROUPS_METADATA = {
  'income-eligible': {
    name: 'Income-Eligible',
    description: 'For people who qualify based on income',
    icon: '💳',
  },
  seniors: { name: 'Seniors (65+)', description: 'For adults age 65 and older', icon: '👵' },
  youth: { name: 'Youth', description: 'For children and young adults', icon: '🧒' },
  'college-students': {
    name: 'College Students',
    description: 'For enrolled college students',
    icon: '🎓',
  },
  veterans: {
    name: 'Veterans / Active Duty',
    description: 'For military veterans and active duty',
    icon: '🎖️',
  },
  families: { name: 'Families', description: 'For families with children', icon: '👨‍👩‍👧' },
  disability: {
    name: 'People with Disabilities',
    description: 'For individuals with disabilities',
    icon: '🧑‍🦽',
  },
  lgbtq: { name: 'LGBT+', description: 'For LGBTQ+ community members', icon: '🌈' },
  'first-responders': {
    name: 'First Responders',
    description: 'For police, firefighters, EMTs, nurses',
    icon: '🚒',
  },
  teachers: {
    name: 'Teachers/Educators',
    description: 'For K-12 teachers and school staff',
    icon: '👩‍🏫',
  },
  unemployed: {
    name: 'Unemployed/Job Seekers',
    description: 'For people actively seeking employment',
    icon: '💼',
  },
  immigrants: {
    name: 'Immigrants/Refugees',
    description: 'For new arrivals, undocumented, DACA',
    icon: '🌍',
  },
  unhoused: { name: 'Unhoused', description: 'For people experiencing homelessness', icon: '🏠' },
  pregnant: { name: 'Pregnant Women', description: 'For prenatal and maternal care', icon: '🤰' },
  caregivers: {
    name: 'Caregivers',
    description: 'For people caring for elderly or disabled family',
    icon: '🤲',
  },
  'foster-youth': {
    name: 'Foster Youth',
    description: 'For current and former foster youth',
    icon: '🏡',
  },
  reentry: {
    name: 'Formerly Incarcerated',
    description: 'For reentry support programs',
    icon: '🔓',
  },
  nonprofits: {
    name: 'Nonprofit Organizations',
    description: 'For registered nonprofits',
    icon: '🤝',
  },
  everyone: { name: 'Everyone', description: 'Available to all residents', icon: '🌎' },
  // Used by 14 programs but previously absent here. groups.json is built from
  // Object.keys(GROUPS_METADATA), so those 14 were unreachable by group filter.
  survivors: {
    name: 'Survivors',
    description: 'For survivors of violence, abuse, or crime',
    icon: '🕊️',
  },
};

/**
 * Coerce a YAML `verified_date` into a YYYY-MM-DD string.
 * js-yaml parses unquoted dates into Date objects, so handle both shapes.
 * Returns null when absent — callers must treat that as "not verified",
 * never substitute today's date.
 */
function normalizeVerifiedDate(value) {
  if (!value) return null;
  if (value instanceof Date) return value.toISOString().split('T')[0];
  const s = String(value).trim();
  return /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(0, 10) : null;
}

// Area type mapping
const AREA_TYPES = {
  'San Francisco': 'county',
  'Alameda County': 'county',
  'Contra Costa County': 'county',
  'Marin County': 'county',
  'Napa County': 'county',
  'San Mateo County': 'county',
  'Santa Clara County': 'county',
  'Solano County': 'county',
  'Sonoma County': 'county',
  'Bay Area': 'region',
  Statewide: 'state',
  Nationwide: 'nationwide',
};

console.log('🚀 Generating API files from YAML data...\n');

// Load city-to-county mapping
const CITY_TO_COUNTY = {};
if (fs.existsSync(CITIES_FILE)) {
  const citiesContent = fs.readFileSync(CITIES_FILE, 'utf8');
  const cities = yaml.load(citiesContent) || [];
  cities.forEach((city) => {
    // Store both exact name and lowercase for flexible matching
    CITY_TO_COUNTY[city.name] = city.county;
    CITY_TO_COUNTY[city.name.toLowerCase()] = city.county;
  });
  console.log(`📍 Loaded ${cities.length} city-to-county mappings`);
}

// Load suppressed programs list
const SUPPRESSED_FILE = path.join(DATA_DIR, 'suppressed.yml');
let suppressedIds = new Set();
if (fs.existsSync(SUPPRESSED_FILE)) {
  const suppressedData = yaml.load(fs.readFileSync(SUPPRESSED_FILE, 'utf8'));
  if (Array.isArray(suppressedData)) {
    suppressedIds = new Set(suppressedData.map((s) => s.id));
    console.log(`🚫 Loaded ${suppressedIds.size} suppressed program IDs`);
  }
}

// Data sources with restricted redistribution licenses
// These are excluded from the public API but still displayed on the website
const RESTRICTED_SOURCES = ['ThroughLine'];

// Load all programs from YAML files
const allPrograms = [];
// Restricted-license entries stay off the API but are still listed on the
// website, so the site's program count is the API total plus these.
let restrictedListedOnSite = 0;
// Filter out non-program files (metadata files that don't contain program arrays)
const NON_PROGRAM_FILES = [
  'airports.yml',
  'bay-area-jurisdictions.yml',
  'chat-messages.yml',
  'cities.yml',
  'city-profiles.yml',
  'county-supervisors.yml',
  'custom-themes.yml',
  'groups.yml',
  'helplines.yml',
  'homepage-pills.yml',
  'quick-answers.yml',
  'search-config.yml',
  'site-config.yml',
  'suppressed.yml',
  'simple-language.yml',
  'transit-agencies.yml',
  'zipcodes.yml',
];
const categoryFiles = fs
  .readdirSync(DATA_DIR)
  .filter((f) => f.endsWith('.yml') && !NON_PROGRAM_FILES.includes(f));

console.log(`📂 Found ${categoryFiles.length} category files`);

categoryFiles.forEach((file) => {
  const categoryId = path.basename(file, '.yml');
  const filePath = path.join(DATA_DIR, file);
  const content = fs.readFileSync(filePath, 'utf8');
  const programs = yaml.load(content) || [];

  console.log(`   - ${file}: ${programs.length} programs`);

  programs.forEach((program) => {
    // Use existing ID from YAML, or generate from name as fallback
    const id =
      program.id ||
      program.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

    // Skip suppressed programs
    if (suppressedIds.has(id)) {
      console.log(`      ⏭️  Skipping suppressed program: ${program.name}`);
      return;
    }

    // Skip programs from restricted data sources (license doesn't allow redistribution)
    if (program.verified_by && RESTRICTED_SOURCES.includes(program.verified_by)) {
      restrictedListedOnSite++;
      console.log(`      🔒 Excluding from API (restricted license): ${program.name}`);
      return;
    }

    // Transform program data
    // Ensure areas is always an array
    let areas = program.area || [];
    if (typeof areas === 'string') {
      areas = [areas];
    }

    // Handle city field - auto-derive county if city is specified but area isn't
    const city = program.city || null;
    if (city && areas.length === 0) {
      // Look up county from city mapping
      const county = CITY_TO_COUNTY[city] || CITY_TO_COUNTY[city.toLowerCase()];
      if (county) {
        areas = [county];
        console.log(`      ↳ Auto-derived area "${county}" from city "${city}"`);
      } else {
        console.warn(`      ⚠️  Unknown city "${city}" - no county mapping found`);
      }
    }

    const transformed = {
      id,
      name: program.name,
      category: categoryId,
      // Finer-grained than `category`, which is derived from the filename.
      // 354 records carry a curated value ("Museums", "Parks & Open Space",
      // "Tax Preparation") that used to sit in a `category:` field the
      // generator ignored, so it never reached anyone. See
      // scripts/migrate/normalize-program-schema.cjs.
      subcategory: program.subcategory || null,
      // Every category the program belongs to, primary first. A shelter run
      // by a community agency lives in community.yml but is also housing;
      // `also_categories` in the YAML says so without moving the record.
      categories: [
        ...new Set([
          categoryId,
          ...(Array.isArray(program.also_categories) ? program.also_categories : []),
        ]),
      ],
      description: program.benefit || program.description || '',
      fullDescription: program.description || null,
      whatTheyOffer: program.what_they_offer || null,
      howToGetIt: program.how_to_get_it || null,
      groups: program.groups || program.eligibility || [],
      areas: areas,
      // Human-readable area text for records whose real coverage does not fit a
      // single canonical area ("Alameda & Contra Costa Counties"). `areas` stays
      // filterable; this is for display only.
      areaLabel: program.area_label || null,
      counties: program.counties || [],
      impact: program.impact || 'medium',
      city: city,
      website: program.link || program.website || '',
      cost: program.cost || null,
      phone: program.phone || null,
      // Further numbers, each with a label ("Spanish", "Pacifica office").
      phones: Array.isArray(program.phones)
        ? program.phones
            .filter((p) => p && p.number)
            .map((p) => ({ label: p.label || '', number: String(p.number) }))
        : [],
      // Service hours as the provider publishes them.
      hours: program.hours || null,
      email: program.email || null,
      address: program.address || null,
      requirements: program.requirements || null,
      howToApply: program.how_to_apply || null,
      // Time-limited offers: expiry date drives the "expiring soon" flare
      expires: program.expires || null,
      expiresLabel: program.expires_label || null,
      // Hidden searchable fields - not displayed but indexed by Fuse.js
      keywords: program.keywords || [],
      // Accept both spellings defensively: transportation.yml used camelCase
      // `lifeEvents` for 19 records, and because this line only read
      // `life_events`, their tags were silently dropped from the API — those
      // programs were missing from life-event browsing entirely. The data has
      // been migrated, but tolerating both means a future stray camelCase entry
      // degrades to "works" rather than "vanishes".
      lifeEvents: program.life_events || program.lifeEvents || [],
      agency: program.agency || null,
      // Provenance, not build time. This previously emitted `new Date()`, so
      // all 823 programs reported the same value — the date the site was last
      // built — while the YAML's human-set `verified_date` was ignored. That
      // told users "updated today" about records nobody had checked in months.
      //
      // Unknown must read as unknown. Empty string rather than null, because
      // the Swift client declares `lastUpdated: String` (non-optional) and the
      // Dart client does `json['lastUpdated'] as String` — a null would throw
      // in both and fail the whole programs.json decode.
      lastUpdated: normalizeVerifiedDate(program.verified_date) || '',
      // External data source tracking
      dataSource: program.data_source || 'bayNavigator',
      externalId: program.external_id || null,
      sourceUrl: program.source_url || null,
    };

    allPrograms.push(transformed);

    // Write individual program file
    const programFile = path.join(PROGRAMS_DIR, `${id}.json`);
    fs.writeFileSync(programFile, JSON.stringify(transformed, null, 2));
  });
});

console.log(`\n✅ Generated ${allPrograms.length} individual program files`);

// Generate programs.json (all programs)
const programsResponse = {
  total: allPrograms.length,
  count: allPrograms.length,
  site_total: allPrograms.length + restrictedListedOnSite,
  offset: 0,
  programs: allPrograms,
};

fs.writeFileSync(path.join(API_DIR, 'programs.json'), JSON.stringify(programsResponse, null, 2));
console.log('✅ Generated programs.json');

// Generate categories.json
const categoryCounts = {};
allPrograms.forEach((p) => {
  categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
});

const categories = Object.keys(CATEGORY_METADATA).map((id) => ({
  id,
  name: CATEGORY_METADATA[id].name,
  icon: CATEGORY_METADATA[id].icon,
  programCount: categoryCounts[id] || 0,
}));

fs.writeFileSync(path.join(API_DIR, 'categories.json'), JSON.stringify({ categories }, null, 2));
console.log('✅ Generated categories.json');

// Generate groups.json (formerly eligibility.json)
const groupsCounts = {};
allPrograms.forEach((p) => {
  p.groups.forEach((g) => {
    groupsCounts[g] = (groupsCounts[g] || 0) + 1;
  });
});

// groups.json is built from GROUPS_METADATA, so any group used in the data but
// missing here vanishes silently — no name, no icon, no count — and every
// program carrying it becomes unreachable by group filter. That is exactly how
// `survivors` (14 programs) went missing. Fail loudly instead.
const orphanGroups = Object.keys(groupsCounts).filter((g) => !GROUPS_METADATA[g]);
if (orphanGroups.length > 0) {
  console.error(
    `\n❌ Groups used in program data but absent from GROUPS_METADATA: ${orphanGroups.join(', ')}\n` +
      `   Programs affected: ${orphanGroups.map((g) => `${g}=${groupsCounts[g]}`).join(', ')}\n` +
      `   Add them to GROUPS_METADATA in this file, or correct the data.`
  );
  process.exit(1);
}

const groups = Object.keys(GROUPS_METADATA).map((id) => ({
  id,
  name: GROUPS_METADATA[id].name,
  description: GROUPS_METADATA[id].description,
  icon: GROUPS_METADATA[id].icon,
  programCount: groupsCounts[id] || 0,
}));

fs.writeFileSync(path.join(API_DIR, 'groups.json'), JSON.stringify({ groups }, null, 2));
console.log('✅ Generated groups.json');

// Generate areas.json
const areaCounts = {};
allPrograms.forEach((p) => {
  p.areas.forEach((a) => {
    areaCounts[a] = (areaCounts[a] || 0) + 1;
  });
});

const areas = Object.keys(AREA_TYPES).map((name) => ({
  id: name.toLowerCase().replace(/\s+/g, '-'),
  name,
  type: AREA_TYPES[name],
  programCount: areaCounts[name] || 0,
}));

fs.writeFileSync(path.join(API_DIR, 'areas.json'), JSON.stringify({ areas }, null, 2));
console.log('✅ Generated areas.json');

function generateSearchIndex(programs) {
  // No third-party dependency here any more. This previously required fuse.js
  // inside a try/catch and RETURNED on failure, so a missing dev dependency
  // would silently ship a build with no search index at all — the same failure
  // mode that has bitten this repo before. Index generation is now plain data
  // transformation and cannot be skipped.

  // Field weights, retained in the payload for backwards compatibility.
  // Live ranking weights are in src/lib/search-core.ts (FIELD_BOOST).
  const searchKeys = [
    { name: 'name', weight: 0.4 },
    { name: 'keywords', weight: 0.25 },
    { name: 'description', weight: 0.2 },
    { name: 'category', weight: 0.1 },
    { name: 'area', weight: 0.05 },
  ];

  const documents = programs.map((program) => ({
    id: program.id,
    name: program.name,
    description: program.description || '',
    category: program.category || '',
    categoryLabel: (CATEGORY_METADATA[program.category] || {}).name || '',
    area: Array.isArray(program.areas) ? program.areas.join(', ') : program.areas || '',
    keywords: program.keywords || '',
    city: program.city || '',
    // What the program offers, as plain words. Most listings name their actual
    // services only here ("on-site medical and dental care"), so a search for
    // "dental" could not find them while this text stayed out of the index.
    services: [
      program.subcategory,
      program.fullDescription !== program.description ? program.fullDescription : '',
      (program.whatTheyOffer || '').replace(/^\s*[-*\d.]+\s*/gm, ''),
      (program.lifeEvents || []).join(' ').replace(/-/g, ' '),
    ]
      .filter(Boolean)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim(),
    // Faceting fields. `counties` was previously absent from the index, so the
    // client-side path could not filter by county at all — "food alameda
    // county" was matched as free text and returned SF results first.
    counties: Array.isArray(program.counties) ? program.counties : [],
    groups: Array.isArray(program.groups) ? program.groups : [],
    // Surfaced so results can show provenance without a second fetch.
    lastUpdated: program.lastUpdated || '',
    // Results link to the program's own page, which carries contact details
    // and how to apply, rather than straight to an external site.
    link: `/programs/${program.id}/`,
  }));

  // No serialized Fuse index. Both search surfaces now build a MiniSearch
  // index in the browser from `documents` (823 records, well under 100ms),
  // so shipping a second prebuilt index was ~374 KB of dead payload.
  // `keys` is retained for backwards compatibility with older clients.
  const payload = {
    generatedAt: new Date().toISOString(),
    keys: searchKeys,
    documents,
  };

  fs.writeFileSync(path.join(API_DIR, 'search-index.json'), JSON.stringify(payload, null, 2));
  console.log('✅ Generated search-index.json');
}

generateSearchIndex(allPrograms);

// Generate API metadata.
//
// PUBLISHED PATHS ARE /data/*, NOT /api/*.
//
// Files are written to public/api/ in this repo, but Azure Static Web Apps
// reserves the /api/* route for its Functions backend, so the postbuild step
// (scripts/generate/relocate-api-to-data.cjs) moves the built output to
// dist/data/. Requesting /api/programs.json in production returns 500.
//
// This block used to advertise the /api/* paths, which meant the API's own
// discovery document pointed every consumer at URLs that cannot work. If the
// relocation is ever removed, change API_PUBLIC_BASE here to match.
const API_PUBLIC_BASE = '/data';

const metadata = {
  version: '1.1.0',
  generatedAt: new Date().toISOString(),
  totalPrograms: allPrograms.length,
  baseUrl: `https://baynavigator.org${API_PUBLIC_BASE}`,
  endpoints: {
    programs: `${API_PUBLIC_BASE}/programs.json`,
    categories: `${API_PUBLIC_BASE}/categories.json`,
    groups: `${API_PUBLIC_BASE}/groups.json`,
    areas: `${API_PUBLIC_BASE}/areas.json`,
    searchIndex: `${API_PUBLIC_BASE}/search-index.json`,
    singleProgram: `${API_PUBLIC_BASE}/programs/{id}.json`,
  },
};

fs.writeFileSync(path.join(API_DIR, 'metadata.json'), JSON.stringify(metadata, null, 2));
console.log('✅ Generated metadata.json');

// ─── Fetch sports data from Azure Blob Storage ──────────────────────────────
// Sports data is synced by GitHub Actions and stored in Azure Blob.
// We fetch it at build time so Astro pages can read it from public/data/.

async function fetchSportsData() {
  const SPORTS_BLOB_URL = 'https://baytidesstorage.blob.core.windows.net/api-data/sports-data.json';
  const SPORTS_OUTPUT = path.join(__dirname, '../../public/data/sports-data.json');

  console.log('\n⚾ Fetching sports data from Azure Blob Storage...');
  try {
    const resp = await fetch(SPORTS_BLOB_URL, { signal: AbortSignal.timeout(10000) });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.text();
    const parsed = JSON.parse(data); // throws on invalid JSON — validates structure
    const safeObj = typeof parsed === 'object' && parsed !== null ? parsed : {};
    const teamCount = Object.keys(safeObj.teams || {}).length;

    const outDir = path.dirname(SPORTS_OUTPUT);
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
    // Write re-serialised value, not raw network bytes (CWE-912) // lgtm[js/network-data-written-to-disk]
    fs.writeFileSync(SPORTS_OUTPUT, JSON.stringify(safeObj));
    console.log(`✅ Fetched sports data (${teamCount} teams) → ${SPORTS_OUTPUT}`);
  } catch (e) {
    console.warn(`⚠️  Could not fetch sports data: ${e.message}`);
    console.warn('   Sports pages will use stale/empty data if available locally.');
  }
}

fetchSportsData().then(() => {
  console.log('\n🎉 API generation complete!');
  console.log(`📊 Summary:`);
  console.log(`   - Total programs: ${allPrograms.length}`);
  console.log(`   - Categories: ${categories.length}`);
  console.log(`   - Groups: ${groups.length}`);
  console.log(`   - Service areas: ${areas.length}`);
  console.log(`\n📁 Files written to: ${API_DIR}`);
});
