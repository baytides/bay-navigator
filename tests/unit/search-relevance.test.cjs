/**
 * Search relevance, run against the real engine (src/lib/search-core.ts), the
 * real synonym and best-bet config, and the generated index.
 *
 * Each case is a query phrased the way a person types it, with a pattern the
 * top results must contain and, where it matters, one they must not. These
 * cases failed before the December 2026 rework; keep them passing.
 *
 * Requires public/api/search-index.json (node scripts/generate/generate-api.cjs).
 */
const { test, before } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const yaml = require('js-yaml');

const ROOT = path.join(__dirname, '..', '..');
let search;

before(async () => {
  const core = await import(path.join(ROOT, 'src/lib/search-core.ts'));
  const cfg = yaml.load(fs.readFileSync(path.join(ROOT, 'src/data/search-config.yml'), 'utf8'));
  const docs = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public/api/search-index.json'), 'utf8')
  ).documents;
  const cities = yaml.load(fs.readFileSync(path.join(ROOT, 'src/data/cities.yml'), 'utf8'));
  const slug = (n) =>
    String(n)
      .toLowerCase()
      .replace(/\s+county$/, '')
      .trim()
      .replace(/\s+/g, '-');
  const entries = (Array.isArray(cities) ? cities : [])
    .filter((c) => c.name && c.county)
    .map((c) => [core.normalize(c.name), slug(c.county)])
    .sort((a, b) => b[0].length - a[0].length);
  const countyOf = (q) => {
    for (const [city, county] of entries) {
      if (new RegExp(`\\b${city}\\b`).test(q)) return { county, match: city };
    }
    return null;
  };
  search = core.makeSearcher(docs, cfg, { countyOf });
});

const CASES = [
  { q: 'i need food', top: /CalFresh|Food Bank|Pantry/, forbid: /Pet|Humane|Banfield/ },
  { q: 'food stamps', first: /^CalFresh \(food stamps\)$/ },
  { q: 'food bank oakland', first: /Alameda County Community Food Bank/, county: 'alameda' },
  { q: 'east bay food bank', top: /Alameda County Community Food Bank/ },
  { q: "i'm getting evicted", top: /Eviction|Tenant|Legal/ },
  { q: 'behind on rent san jose', top: /San Jose Housing|Santa Clara/, county: 'santa-clara' },
  { q: 'place to sleep tonight', top: /Shelter|Coordinated Entry/, forbid: /Tuft/ },
  { q: 'cant pay pge bill', top: /PG&E|REACH|LIHEAP|Arrearage/ },
  { q: 'dentist', first: /Denti-Cal/ },
  { q: 'depressed', top: /Crisis|Behavioral|988|Mental/ },
  { q: 'no insurance', top: /Covered California|Medi-Cal/ },
  { q: 'therapy', forbid: /Muttville|Dog/ },
  { q: 'seniors', forbid: /Muttville|Walgreens/ },
  { q: 'help for seniors in marin', county: 'marin' },
  { q: 'legal aid sf', top: /Legal/, county: 'san-francisco' },
  { q: 'medi-cal', first: /^Medi-Cal/ },
  { q: 'immigration lawyer', top: /Immigra|Law/ },
  { q: 'free museum', top: /Museum/ },
  { q: 'free pet food', top: /Pet|Humane|Animal|SPCA/ },
  // Words that describe the kind of answer are not required to match.
  { q: 'help paying rent', top: /Section 8|Housing|Tenant/, forbid: /Medicare/ },
  { q: 'cash assistance', first: /CalWORKs/ },
  // "PG&E" is one word to the people typing it.
  { q: 'pge', first: /^PG&E/ },
  { q: 'pg&e bill', top: /PG&E/ },
  { q: 'at&t', first: /AT&T/ },
  // A fuzzy match keeps the first letter: "glasses" is not "classes".
  { q: 'glasses', first: /EyeCare/, forbid: /Adult|Education/ },
  // What a program offers is searchable, not only its name and summary.
  { q: 'memory care', top: /Veterans Homes/ },
];

for (const c of CASES) {
  test(`search: "${c.q}"`, () => {
    const out = search(c.q, { limit: 10 });
    const names = out.results.map((r) => r.name);
    const top3 = names.slice(0, 3).join(' | ');
    assert.ok(names.length > 0, `no results for "${c.q}"`);
    if (c.first) assert.match(names[0], c.first, `first result was: ${names[0]}`);
    if (c.top) assert.match(top3, c.top, `top 3 were: ${top3}`);
    if (c.forbid) assert.doesNotMatch(top3, c.forbid, `top 3 were: ${top3}`);
    if (c.county) assert.ok(out.counties.includes(c.county), `county was ${out.counties}`);
  });
}

test('every best bet points at a program that exists', () => {
  const out = search('food', { limit: 1 });
  assert.deepStrictEqual(out.deadBets, []);
});

test('a pinned program from another county is not shown', () => {
  const out = search('food oakland', { limit: 10 });
  assert.ok(
    !out.results.some((r) => /Second Harvest/.test(r.name)),
    'Second Harvest (Santa Clara) pinned into an Oakland search'
  );
});

test('no best-bet list repeats an id', () => {
  const cfg = yaml.load(fs.readFileSync(path.join(ROOT, 'src/data/search-config.yml'), 'utf8'));
  const repeats = Object.entries(cfg.best_bets || {})
    .map(([q, raw]) => [q, Array.isArray(raw) ? raw : [raw]])
    .filter(([, ids]) => new Set(ids).size !== ids.length)
    .map(([q]) => q);
  assert.deepStrictEqual(repeats, [], `best bets with repeated ids: ${repeats.join(', ')}`);
});

test('a repeated pin is shown once', async () => {
  const core = await import(path.join(ROOT, 'src/lib/search-core.ts'));
  const docs = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public/api/search-index.json'), 'utf8')
  ).documents;
  const id = docs.find((d) => d.id === 'pge-care') ? 'pge-care' : docs[0].id;
  const dup = core.makeSearcher(docs, { best_bets: { pge: [id, id] } });
  const ids = dup('pge', { limit: 10 }).results.map((r) => r.id);
  assert.strictEqual(ids.filter((x) => x === id).length, 1, `results were: ${ids.join(', ')}`);
  assert.strictEqual(new Set(ids).size, ids.length, 'search returned a duplicate result');
});
