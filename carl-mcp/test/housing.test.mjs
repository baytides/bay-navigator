/**
 * Regression tests for the housing and shelter queries from a live test in
 * Claude, and for the wider audit that followed.
 *
 * What failed, and where it came from:
 *   - "I need a shelter tonight" and "I am homeless" ranked animal shelters and
 *     Pets of the Homeless first. Scoring: the words match, the topic does not.
 *   - "help paying rent" in Daly City opened with Redwood City ordinance
 *     definitions. Index and filter: a city resolved to its county, and every
 *     ordinance in the county passed.
 *   - Haven Family House is a shelter filed under community. Tags: one
 *     category per entry, so a housing filter or ranking could not see it.
 *   - get_resource ended some descriptions with the keyword list. Index: the
 *     body is every field joined, and the tail strip missed repeated keywords.
 *   - "free dental" ranked museums, "WIC" ranked a science museum, and "clean my
 *     record" ranked Clean Cars 4 All. Scoring: "free" counted as evidence, and
 *     colloquial wording never reached the directory's terms.
 *
 * The first block runs offline on fixtures. The last block runs against the
 * live corpus, like area-resolution.test.mjs, for behavior production data
 * already shows.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

import {
  enrichProgramMeta,
  refine,
  resolveCity,
  stripKeywordTail,
  search,
  getById,
} from '../src/corpus.mjs';
import { intentRank, isHousingQuery, rewriteQuery, stem, queryTopics } from '../src/intent.mjs';
import { toEntry, formatDetail, readableBody } from '../src/format.mjs';
import { localHelp, renderLocalHelp, countyFor, COUNTIES } from '../src/local-help.mjs';

const require = createRequire(import.meta.url);
const kp = require('../src/vendor/knowledge-pack.cjs');
const ENTRY_POINTS = require('../src/data/housing-entry-points.json');
const CRISIS = require('../src/data/county-crisis.json');

// ------------------------------------------------------------- fixtures

const PROGRAMS = {
  programs: [
    {
      id: 'daly-city-partnership',
      name: 'Daly City Partnership',
      category: 'housing',
      categories: ['housing', 'community', 'food'],
      description: 'Shelter referrals and emergency rent help for Daly City, Colma, and Broadmoor',
      fullDescription: 'Daly City Partnership is the Core Service Agency for Daly City.',
      whatTheyOffer: '- Emergency rent help\n- Shelter referrals',
      howToGetIt: '1. Walk in to 350 90th Street',
      keywords: 'Daly City Partnership, shelter, rent help, homeless, Daly City, Colma, Broadmoor',
      areas: ['San Mateo County'],
      city: 'Daly City',
      phone: '650-301-3300',
      phones: [{ label: 'Food program', number: '650-555-0100' }],
      hours: 'Mon to Fri 9am to 5pm',
      lastUpdated: '2026-12-21',
    },
    {
      id: 'samaritan-house-south',
      name: 'Samaritan House South',
      category: 'housing',
      categories: ['housing', 'community'],
      description: 'Emergency rent and utility help and shelter referrals',
      keywords: 'Samaritan House South, shelter, rent help, homeless, East Palo Alto, Menlo Park',
      areas: ['San Mateo County'],
      city: 'East Palo Alto',
    },
    {
      id: 'haven-family-house',
      name: 'Haven Family House (LifeMoves)',
      category: 'community',
      categories: ['community', 'housing'],
      description: 'Interim shelter for families experiencing homelessness',
      keywords: 'Haven Family House, family shelter, homeless families',
      areas: ['San Mateo County'],
    },
    {
      id: 'pets-of-the-homeless',
      name: 'Pets of the Homeless',
      category: 'pet-resources',
      description:
        'Pet food and emergency vet care for pets of people who are homeless, and shelter for pets',
      keywords: 'pets, homeless, shelter, pet food',
      areas: ['Nationwide'],
    },
    {
      id: 'humane-society-donations',
      name: 'Peninsula Humane Society & SPCA Donations',
      category: 'community',
      description: 'Donate supplies to the animal shelter',
      keywords: 'animal shelter, donations',
      areas: ['San Mateo County'],
    },
    {
      id: 'free-clinic',
      name: 'Street Medicine Clinic',
      category: 'health',
      description: 'Medical care for people who are homeless',
      keywords: 'homeless, clinic, medical',
      areas: ['San Mateo County'],
    },
    {
      id: 'science-museum',
      name: 'Science Museum',
      category: 'recreation',
      description: 'Discounted admission with a WIC or EBT card',
      keywords: 'museum, WIC, EBT, discount',
      areas: ['Santa Clara County'],
    },
    {
      id: 'wic',
      name: 'WIC (Women, Infants, and Children)',
      category: 'food',
      description: 'Food and nutrition help for pregnant people and young children',
      keywords: 'WIC, food, infants',
      areas: ['Statewide'],
    },
  ],
};

function fixtureDb() {
  const records = enrichProgramMeta(kp.loadPrograms(PROGRAMS), PROGRAMS);
  records.push({
    id: 'muni:redwood-27-1',
    type: 'muni_code',
    title: 'Sec. 27.1. - PURPOSE',
    body: 'The purpose of this chapter is to set rent and paying rules for tenants.',
    category: 'Municipal Code',
    area: '',
    city: 'Redwood City',
    keywords: 'rent',
    url: '',
    lat: null,
    lon: null,
    meta: {},
  });
  return kp.buildDatabase(records);
}

const db = fixtureDb();
const run = (query, opts = {}) =>
  refine(kp.searchCorpus(db, rewriteQuery(query), { limit: 80 }), rewriteQuery(query), opts).map(
    (h) => h.id
  );

// ------------------------------------------------------ ranking (offline)

test('"I need a shelter tonight" ranks housing before animal shelters and pet programs', () => {
  const ids = run('I need a shelter tonight');
  const firstPet = Math.min(
    ids.indexOf('pets-of-the-homeless') === -1 ? Infinity : ids.indexOf('pets-of-the-homeless'),
    ids.indexOf('humane-society-donations') === -1
      ? Infinity
      : ids.indexOf('humane-society-donations')
  );
  const lastHousing = Math.max(
    ids.indexOf('daly-city-partnership'),
    ids.indexOf('haven-family-house')
  );
  assert.ok(lastHousing >= 0, `housing entries missing: ${ids}`);
  assert.ok(lastHousing < firstPet, `a pet entry outranked housing: ${ids}`);
});

test('"I am homeless" does not open with Pets of the Homeless', () => {
  const ids = run('I am homeless');
  assert.notEqual(ids[0], 'pets-of-the-homeless', ids.join(', '));
  assert.ok(ids.indexOf('haven-family-house') < ids.indexOf('pets-of-the-homeless'));
});

test('health programs rank below housing on a housing query, but not when health is asked for', () => {
  const plain = run('homeless');
  assert.ok(plain.indexOf('daly-city-partnership') < plain.indexOf('free-clinic'));
  const medical = run('homeless medical clinic');
  assert.equal(medical[0], 'free-clinic');
});

test('a secondary category counts: Haven Family House is housing as well as community', () => {
  const haven = kp
    .searchCorpus(db, 'haven', { limit: 5 })
    .find((h) => h.id === 'haven-family-house');
  assert.deepEqual(haven.meta.categories, ['community', 'housing']);
  assert.equal(intentRank(haven, 'family shelter'), 1);
});

test('an ordinance sinks below programs unless the query asks about a rule', () => {
  const ids = run('help paying rent');
  assert.ok(ids.includes('muni:redwood-27-1'), 'the ordinance should still match');
  assert.equal(ids.at(-1), 'muni:redwood-27-1', ids.join(', '));
  const law = run('rent ordinance');
  assert.ok(
    law.indexOf('muni:redwood-27-1') < law.indexOf('pets-of-the-homeless') ||
      !law.includes('pets-of-the-homeless')
  );
});

test('the agency serving the named city comes first within the county', () => {
  const ids = run('rent help', { area: 'San Mateo County', city: 'Daly City' });
  assert.equal(ids[0], 'daly-city-partnership', ids.join(', '));
  const epa = run('rent help', { area: 'San Mateo County', city: 'East Palo Alto' });
  assert.equal(epa[0], 'samaritan-house-south', epa.join(', '));
});

test('"WIC" ranks the WIC program above a museum that accepts WIC cards', () => {
  const ids = run('WIC');
  assert.ok(ids.indexOf('wic') < ids.indexOf('science-museum'), ids.join(', '));
  // Asking for the museum still finds it first.
  assert.equal(run('WIC museum')[0], 'science-museum');
});

// ------------------------------------------------------ intent helpers

test('housing intent is detected from the words people use', () => {
  for (const q of [
    'I need a shelter tonight',
    'help paying rent',
    'I am homeless',
    'eviction notice',
    'warming center',
  ]) {
    assert.ok(isHousingQuery(rewriteQuery(q)), q);
  }
  for (const q of ['food bank', 'free dental', 'WIC']) assert.ok(!isHousingQuery(q), q);
});

test('colloquial phrasing is rewritten into directory terms', () => {
  assert.equal(rewriteQuery('clean my record'), 'expungement');
  assert.match(rewriteQuery('detox'), /substance use treatment/);
  assert.match(rewriteQuery('I am living in my car'), /safe parking/);
  assert.deepEqual(queryTopics(rewriteQuery('free prescriptions')), ['health']);
});

test('plurals stem to a prefix of the singular, short words are left alone', () => {
  assert.equal(stem('prescriptions'), 'prescription');
  assert.equal(stem('families'), 'famil');
  assert.equal(stem('glasses'), 'glass');
  assert.equal(stem('homeless'), 'homeless');
  assert.equal(stem('bus'), 'bus');
  assert.equal(stem('kids'), 'kids');
});

test('a city in an area filter is recognized, a county is not', () => {
  assert.equal(resolveCity('daly city'), 'Daly City');
  assert.equal(resolveCity('San Mateo'), 'San Mateo');
  assert.equal(resolveCity('San Mateo County'), null);
  assert.equal(resolveCity('East Bay'), null);
});

// ------------------------------------------------------ get_resource output

test('the keyword tail is stripped even when the first keyword repeats inside the list', () => {
  const kw = 'Salesforce, Ohana Floor, free event venue, Salesforce Tower';
  assert.equal(stripKeywordTail(`A venue for nonprofits. ${kw}`, kw), 'A venue for nonprofits.');
});

test('get_resource returns hours, last verified, other phones, and categories as fields', () => {
  const row = kp
    .searchCorpus(db, 'daly city partnership', { limit: 3 })
    .find((h) => h.id === 'daly-city-partnership');
  const e = toEntry(row);
  assert.equal(e.hours, 'Mon to Fri 9am to 5pm');
  assert.equal(e.lastVerified, '2026-12-21');
  assert.deepEqual(e.otherPhones, [{ label: 'Food program', number: '650-555-0100' }]);
  assert.deepEqual(e.categories, ['housing', 'community', 'food']);

  const text = readableBody(row);
  assert.ok(!/Colma, Broadmoor\s*$/.test(text), `keyword tail leaked: ${text.slice(-80)}`);
  assert.match(text, /What they offer:/);

  const detail = formatDetail(row);
  assert.match(detail, /\*\*Hours:\*\* Mon to Fri 9am to 5pm/);
  assert.match(detail, /\*\*Last verified:\*\* 2026-12-21/);
  assert.match(detail, /\*\*Other phones:\*\* Food program: 650-555-0100/);
  assert.match(detail, /\*\*Categories:\*\* housing, community, food/);
  assert.ok(!detail.includes('shelter, rent help, homeless'), 'keywords leaked into the detail');
});

// ------------------------------------------------------ urgent housing path

test('a city resolves to its county for urgent help', () => {
  assert.equal(countyFor('Daly City'), 'San Mateo County');
  assert.equal(countyFor('SF'), 'San Francisco');
  assert.equal(countyFor('sonoma county'), 'Sonoma County');
  assert.equal(countyFor('Fresno'), null);
});

test('get_emergency_help for Daly City names the Daly City agency first', () => {
  const h = localHelp('Daly City');
  assert.equal(h.county, 'San Mateo County');
  assert.equal(h.housingHelp.forCity.agency, 'Daly City Partnership');
  assert.equal(h.housingHelp.contacts[0].label, 'Daly City Partnership');
  assert.equal(h.countyCrisis[0].county, 'San Mateo County');
  const text = renderLocalHelp(h);
  assert.match(text, /650-301-3300/);
  assert.match(text, /2-1-1/);
});

test('every county has a shelter entry point and a crisis team, each with official sources', () => {
  assert.equal(COUNTIES.length, 9);
  for (const c of COUNTIES) {
    const entry = ENTRY_POINTS.counties[c];
    const crisis = CRISIS.counties[c];
    assert.ok(entry && entry.contacts.length > 0, `${c} has no entry point`);
    assert.ok(crisis && crisis.contacts.length > 0, `${c} has no crisis team`);
    for (const url of [...entry.sources, ...crisis.sources]) {
      assert.match(url, /^https:\/\//, `${c}: ${url}`);
      assert.ok(!/211bayarea|findhelp|yelp/i.test(url), `${c} cites a disallowed source: ${url}`);
    }
  }
});

test('every San Mateo city in the agency map points at a listed agency', () => {
  const smc = ENTRY_POINTS.counties['San Mateo County'];
  const labels = new Set(smc.contacts.map((c) => c.label));
  for (const [city, agency] of Object.entries(smc.cities)) {
    assert.ok(labels.has(agency), `${city} maps to unknown agency ${agency}`);
  }
});

test('a place outside the Bay Area is reported, not guessed', () => {
  const h = localHelp('Fresno');
  assert.equal(h.covered, false);
  assert.equal(h.housingHelp, null);
  assert.match(renderLocalHelp(h), /not in the nine Bay Area counties/);
});

test('with no place, every county crisis team is returned', () => {
  const h = localHelp();
  assert.equal(h.countyCrisis.length, 9);
  assert.equal(h.housingHelp, null);
});

// ------------------------------------------------------ live corpus

test("live: a Daly City search returns no other city's ordinances", async () => {
  const hits = await search('help paying rent', { area: 'Daly City', limit: 25 });
  const others = hits.filter(
    (h) => h.type === 'muni_code' && String(h.city).toLowerCase() !== 'daly city'
  );
  assert.deepEqual(
    others.map((h) => `${h.city}: ${h.title}`),
    [],
    'ordinances from other cities leaked into a Daly City search'
  );
});

test('live: "I am homeless" in Hayward does not open with a pet program', async () => {
  const hits = await search('I am homeless', { area: 'Hayward', limit: 5 });
  assert.ok(hits.length > 0);
  assert.notEqual(hits[0].category, 'pet-resources', hits.map((h) => h.title).join(' | '));
});

test('live: "free dental" ranks no museum in the top five', async () => {
  const hits = await search('free dental', { area: 'San Jose', limit: 5 });
  const museums = hits.filter((h) => /museum|recreation/i.test(`${h.category} ${h.type}`));
  assert.deepEqual(
    museums.map((h) => h.title),
    []
  );
});

test('live: "clean my record" no longer returns clean-air car programs first', async () => {
  const hits = await search('clean my record', { area: 'Oakland', limit: 5 });
  assert.ok(
    !hits.length || !/clean cars/i.test(hits[0].title),
    hits.map((h) => h.title).join(' | ')
  );
});

test('live: get_resource text has no trailing keyword list', async () => {
  const row = await getById('ohana-floor-salesforce');
  if (!row) return; // the entry may be retired; the fixture test above still pins the fix
  assert.ok(
    !/Salesforce Tower,?\s*\d*\s*\w*\s*$/.test(readableBody(row)),
    readableBody(row).slice(-120)
  );
});

// ------------------------------------------------- second audit pass

test('chapter boilerplate sinks in a law search unless definitions are asked for', () => {
  const law = (title) => ({ type: 'muni_code', title, meta: {} });
  for (const t of [
    'Sec. 27.1. - PURPOSE:',
    'Sec. 27.3. - SPECIFIC DEFINITIONS:',
    '12.04.010 - Title.',
  ]) {
    assert.equal(intentRank(law(t), 'shelter rules', { lawScoped: true }), -1, t);
  }
  assert.equal(
    intentRank(law('7.20.020 - Shelter and shelter maintenance requirements.'), 'shelter rules', {
      lawScoped: true,
    }),
    0
  );
  assert.equal(
    intentRank(law('Sec. 27.3. - SPECIFIC DEFINITIONS:'), 'definition of shelter', {
      lawScoped: true,
    }),
    0
  );
});

test('basic-needs words name a topic, and utility programs sink on them', () => {
  assert.deepEqual(queryTopics('showers'), ['basics']);
  assert.deepEqual(queryTopics('laundry'), ['basics']);
  const battery = {
    type: 'program',
    category: 'utilities',
    title: 'Battery Storage Rebate',
    meta: {},
  };
  const dropIn = { type: 'program', category: 'community', title: 'Drop-In Center', meta: {} };
  assert.equal(intentRank(battery, 'storage for belongings'), -1);
  assert.equal(intentRank(dropIn, 'storage for belongings'), 1);
  assert.equal(intentRank(battery, 'battery storage electric bill'), 1);
});

test('safe parking is a housing question', () => {
  assert.ok(isHousingQuery('safe parking'));
});

test('a program only for youth ranks after general ones unless youth is named', () => {
  const youth = {
    type: 'program',
    category: 'housing',
    title: 'Youth Shelter',
    meta: { groups: ['youth', 'unhoused'] },
  };
  const general = {
    type: 'program',
    category: 'housing',
    title: 'Access Point',
    meta: { groups: ['unhoused', 'income-eligible'] },
  };
  assert.ok(intentRank(general, 'I am homeless') > intentRank(youth, 'I am homeless'));
  assert.equal(intentRank(youth, 'youth shelter'), 1);
  assert.equal(intentRank(youth, 'shelter for teens'), 1);
});

test('detox keeps its own word when rewritten', () => {
  assert.match(rewriteQuery('detox'), /^detox substance use treatment$/);
});

test('live: new county shelter entries open shelter searches outside San Mateo', async () => {
  const cases = [
    ['shelter', 'San Jose', 'santa-clara-here4you'],
    ['emergency shelter', 'Santa Rosa', 'sam-jones-hall-shelter'],
    ['homeless families', 'Vallejo', 'resource-connect-solano'],
    ['safe parking', 'Mountain View', 'mountain-view-safe-parking'],
    ['warming center', 'San Jose', 'san-jose-overnight-warming-locations'],
    ['youth shelter', 'San Francisco', 'huckleberry-house'],
  ];
  for (const [q, area, id] of cases) {
    const ids = (await search(q, { area, limit: 3 })).map((h) => h.id);
    if (!ids.length) continue; // production data predates these entries
    if (!(await getById(id))) continue;
    assert.ok(ids.includes(id), `${q} @ ${area}: ${ids.join(', ')}`);
  }
});

test('PG&E queries match the indexed words pg and e', () => {
  for (const q of ['PG&E assistance', 'pg & e bill', 'pge discount']) {
    const out = rewriteQuery(q);
    assert.match(out, /\bpg e\b/i, q);
    assert.doesNotMatch(out, /\bpge\b/i, q);
  }
  assert.ok(queryTopics('PG&E assistance').includes('utilities'));
});

test('boilerplate title check stays fast on long runs of spaces and dots', () => {
  const law = { type: 'muni_code', title: `1${'.-'.repeat(20000)}${' '.repeat(20000)}x` };
  const started = Date.now();
  intentRank(law, 'is it legal to keep chickens');
  assert.ok(Date.now() - started < 50);
  assert.equal(
    intentRank({ type: 'muni_code', title: 'Sec. 3-1. Definitions.' }, 'chickens ordinance', {
      lawScoped: true,
    }),
    -1
  );
});
