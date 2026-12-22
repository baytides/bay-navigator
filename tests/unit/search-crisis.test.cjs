/**
 * Crisis searches: what the detector flags, and what a flagged search returns.
 *
 * Runs public/assets/js/search-crisis.js in a sandbox and the real search
 * engine against the generated index (node scripts/generate/generate-api.cjs).
 */
const { test, before } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const yaml = require('js-yaml');

const ROOT = path.join(__dirname, '..', '..');

function loadDetector() {
  const ctx = { window: {}, document: { getElementById: () => null } };
  vm.createContext(ctx);
  vm.runInContext(
    fs.readFileSync(path.join(ROOT, 'public/assets/js/search-crisis.js'), 'utf8'),
    ctx
  );
  return ctx.window.SearchCrisis.checkForCrisis;
}

const checkForCrisis = loadDetector();

for (const q of [
  'rape',
  'i was raped',
  'date rape',
  'Rape crisis center',
  'my rapist',
  'raping',
  'molested as a child',
  'molestation',
  'sexually assaulted',
  'sexual abuse',
  'sexual violence',
  'incest',
  'groped on the bus',
]) {
  test(`"${q}" is flagged as an emergency`, () => {
    assert.strictEqual(checkForCrisis(q), 'emergency');
  });
}

for (const q of ['therapist', 'grape juice', 'drapes', 'scrape', 'trapeze', 'rape statistics']) {
  test(`"${q}" is not flagged`, () => {
    assert.strictEqual(checkForCrisis(q), null);
  });
}

let flaggedSearch;

before(async () => {
  const core = await import(path.join(ROOT, 'src/lib/search-core.ts'));
  const { CRISIS_QUERY, mergeCrisisResults } = await import(
    path.join(ROOT, 'src/lib/crisis-search.ts')
  );
  const cfg = yaml.load(fs.readFileSync(path.join(ROOT, 'src/data/search-config.yml'), 'utf8'));
  const docs = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public/api/search-index.json'), 'utf8')
  ).documents;
  const search = core.makeSearcher(docs, cfg);
  const names = new Map(docs.map((d) => [d.id, d.name]));
  // The same steps src/scripts/directory-search.ts takes.
  flaggedSearch = (q) => {
    const type = checkForCrisis(q);
    assert.ok(type, `"${q}" was not flagged`);
    const out = search(q, { limit: 50 });
    const help = search(CRISIS_QUERY[type], { limit: 50 });
    return mergeCrisisResults(
      q,
      type,
      { ids: out.results.map((r) => r.id), matched: out.matched },
      help.results.map((r) => r.id)
    ).map((id) => names.get(id));
  };
});

const hasCrisisLine = (list) => list.some((n) => /Crisis|988/.test(n));

// A program that serves survivors of sexual or domestic violence. The data has
// several, one per county, so the tests accept any of them rather than one name.
const SURVIVOR_SERVICE =
  /Women Against Rape|Sexual Abuse|Sexual Assault|Domestic Violence|Relationship Abuse/;

test('"sexual assault" leads with a survivor service and still lists crisis lines', () => {
  const out = flaggedSearch('sexual assault');
  assert.match(out[0], SURVIVOR_SERVICE, `results were: ${out.slice(0, 5).join(' | ')}`);
  assert.ok(hasCrisisLine(out), 'no crisis line in the results');
});

test('"i was raped" keeps the survivor service and drops fuzzy noise', () => {
  const out = flaggedSearch('i was raped');
  assert.match(out[0], /Women Against Rape/, `results were: ${out.slice(0, 5).join(' | ')}`);
  assert.ok(!out.some((n) => /Wildlife Refuge|Graywater|United Way/.test(n)), out.join(' | '));
  assert.ok(hasCrisisLine(out), 'no crisis line in the results');
});

test('"rape" does not keep an unrelated program that shares a prefix', () => {
  const out = flaggedSearch('rape');
  assert.match(out[0], /Women Against Rape/, `results were: ${out.slice(0, 5).join(' | ')}`);
  assert.ok(!out.some((n) => /Rate Assistance Program/.test(n)), out.join(' | '));
});

test('"domestic violence" keeps domestic violence services first', () => {
  const top = flaggedSearch('domestic violence').slice(0, 3).join(' | ');
  assert.match(top, /Narika|W\.O\.M\.A\.N\./, `top 3 were: ${top}`);
});

test('"child abuse" keeps an abuse service first', () => {
  const out = flaggedSearch('child abuse');
  assert.match(out[0], SURVIVOR_SERVICE, `results were: ${out.slice(0, 5).join(' | ')}`);
});

test('"i want to kill myself" leads with crisis lines, not a grist mill', () => {
  const out = flaggedSearch('i want to kill myself');
  assert.match(out[0], /988|Suicide|Crisis/, `results were: ${out.slice(0, 5).join(' | ')}`);
  assert.ok(!out.some((n) => /Grist Mill|Muir Woods|Open Library/.test(n)), out.join(' | '));
});

test('a search with no direct match still returns crisis lines', () => {
  const out = flaggedSearch('my husband is hitting me');
  assert.ok(out.length > 0 && hasCrisisLine(out), `results were: ${out.join(' | ')}`);
});
