/**
 * Eligibility screener rules. Imports the TypeScript engine directly through
 * Node's type stripping, the same way search-relevance.test.cjs does.
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');

let mod;
const load = async () => (mod ||= await import('../../src/lib/eligibility.ts'));

const base = { household: 1, situations: [], interests: [] };
const ids = (ms) => ms.map((m) => m.id);
const find = (ms, id) => ms.find((m) => m.id === id);

test('income limits scale with household size', async () => {
  const { screen, fplMonthly } = await load();
  const income = Math.round(fplMonthly(4, 190)); // over 200% for 1, under for 4
  const single = screen({ ...base, age: 35, household: 1, income });
  const family = screen({ ...base, age: 35, household: 4, income });
  assert.ok(!ids(single).includes('calfresh'), 'single adult over the limit');
  assert.equal(find(family, 'calfresh')?.status, 'likely', 'family of 4 under the limit');
});

test('reasons name the household size, income, and limit', async () => {
  const { screen } = await load();
  const m = find(screen({ ...base, age: 35, household: 3, income: 2000 }), 'calfresh');
  assert.match(m.reasons.join(' '), /household of 3 people has \$2,000 a month/);
  assert.match(m.reasons.join(' '), /limit is \$[\d,]+/);
});

test('no income given marks income-tested programs as maybe', async () => {
  const { screen } = await load();
  const ms = screen({ ...base, age: 35, household: 2, income: undefined });
  assert.equal(find(ms, 'calfresh')?.status, 'maybe');
  assert.equal(find(ms, 'food-banks')?.status, 'likely');
});

test('age rules: Medicare at 65, senior meals at 60, Clipper START 19 to 64', async () => {
  const { screen } = await load();
  const at66 = ids(screen({ ...base, age: 66, income: 1000 }));
  const at40 = ids(screen({ ...base, age: 40, income: 1000 }));
  assert.ok(
    at66.includes('medicare') && at66.includes('senior-meals') && !at66.includes('clipper-start')
  );
  assert.ok(
    !at40.includes('medicare') && !at40.includes('senior-meals') && at40.includes('clipper-start')
  );
});

test('family programs need children or pregnancy', async () => {
  const { screen } = await load();
  const none = ids(screen({ ...base, age: 30, household: 3, income: 1500 }));
  const kids = ids(
    screen({ ...base, age: 30, household: 3, income: 1500, situations: ['children'] })
  );
  for (const id of ['calworks', 'wic', 'school-meals']) {
    assert.ok(!none.includes(id), `${id} hidden without children`);
    assert.ok(kids.includes(id), `${id} shown with children`);
  }
});

test('FERA covers households of any size above the CARE limit', async () => {
  const { screen, tableMonthly } = await load();
  const t = await import('../../src/lib/eligibility-thresholds.ts');
  const care = tableMonthly(t.CARE_LIMITS, 3);
  const fera = tableMonthly(t.FERA_LIMITS, 3);
  const between = Math.round((care + fera) / 2);
  const ms = ids(screen({ ...base, age: 40, household: 3, income: between }));
  assert.ok(ms.includes('fera') && !ms.includes('care'));
  // CPUC lists 1- and 2-person households: above $43,281 and up to $54,100 a year.
  const care2 = tableMonthly(t.CARE_LIMITS, 2);
  const fera2 = tableMonthly(t.FERA_LIMITS, 2);
  const ms2 = ids(
    screen({ ...base, age: 40, household: 2, income: Math.round((care2 + fera2) / 2) })
  );
  assert.ok(ms2.includes('fera') && !ms2.includes('care'));
  assert.ok(!ids(screen({ ...base, age: 40, household: 2, income: fera2 + 50 })).includes('fera'));
});

test('interests filter the results', async () => {
  const { screen, programById } = await load();
  const ms = screen({ ...base, age: 40, income: 500, interests: ['food'] });
  assert.ok(ms.length > 0);
  assert.ok(ms.every((m) => programById.get(m.id).interest === 'food'));
});

test('likely matches sort before maybe matches', async () => {
  const { screen } = await load();
  const ms = screen({ ...base, age: 70, income: 900, situations: ['disability'] });
  const firstMaybe = ms.findIndex((m) => m.status === 'maybe');
  assert.ok(ms.slice(firstMaybe).every((m) => m.status === 'maybe'));
});

test('every program has a name, summary, and apply link', async () => {
  const { PROGRAMS } = await load();
  for (const p of PROGRAMS) {
    assert.ok(p.name && p.summary && p.apply.href && p.apply.label, p.id);
    assert.doesNotMatch(p.apply.href, /211bayarea/, `${p.id} links to 211`);
  }
});

test('children can get Medi-Cal when the parents earn too much', async () => {
  const { screen, fplMonthly } = await load();
  const income = Math.round(fplMonthly(4, 180)); // over 138%, under the child limit
  const m = screen({ ...base, age: 34, household: 4, income, situations: ['children'] }).find(
    (x) => x.id === 'medi-cal'
  );
  assert.ok(m, 'Medi-Cal shown');
  assert.match(m.reasons.join(' '), /children in your household may qualify/);
});
