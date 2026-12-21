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

// ------------------------------------------------------------ household members

const you = (age, extra = {}) => ({ relation: 'self', age, ...extra });
const person = (relation, age, extra = {}) => ({ relation, age, ...extra });
const household = (members, rest = {}) => ({
  household: 1, // ignored: the member count wins
  age: members[0].age,
  members,
  situations: [],
  interests: [],
  ...rest,
});
const expectIds = (ms, yes, no) => {
  const got = ids(ms);
  for (const id of yes) assert.ok(got.includes(id), `${id} should match`);
  for (const id of no) assert.ok(!got.includes(id), `${id} should not match`);
};

test('couple with 3 kids under 18', async () => {
  const { screen, fplMonthly, describeHousehold } = await load();
  const members = [
    you(36),
    person('spouse', 35),
    person('child', 2),
    person('child', 7),
    person('stepchild', 12),
  ];
  // Over the adult Medi-Cal limit (138%) and under the children's limit.
  const income = Math.round(fplMonthly(5, 180));
  const ms = screen(household(members, { income }));
  expectIds(
    ms,
    ['wic', 'school-meals', 'medi-cal', 'youth-clipper', 'calfresh'],
    ['general-assistance', 'medicare', 'senior-meals', 'ssi', 'senior-clipper', 'va-health']
  );
  assert.match(find(ms, 'medi-cal').reasons.join(' '), /children in your household may qualify/);
  assert.match(find(ms, 'calfresh').reasons.join(' '), /household of 5 people/);
  // CalWORKs has a much lower limit; at a lower income the children qualify the family.
  expectIds(screen(household(members, { income: 2000 })), ['calworks'], ['general-assistance']);
  expectIds(screen(household(members, { income })), [], ['calworks']);
  assert.equal(describeHousehold(members), 'A couple with 3 children under 18 (ages 2, 7, and 12)');
});

test('single parent with an infant', async () => {
  const { screen, describeHousehold } = await load();
  const members = [you(24), person('child', 0)];
  const ms = screen(household(members, { income: 1500 }));
  expectIds(
    ms,
    ['wic', 'calworks', 'medi-cal', 'calfresh'],
    ['school-meals', 'general-assistance', 'senior-meals', 'medicare']
  );
  assert.match(find(ms, 'calfresh').reasons.join(' '), /household of 2 people/);
  assert.equal(
    describeHousehold(members),
    'A single parent with 1 child under 18 (under 1 year old)'
  );
});

test('grandparent raising a grandchild', async () => {
  const { screen, describeHousehold } = await load();
  const members = [you(67), person('grandchild', 9)];
  const ms = screen(household(members, { income: 1200 }));
  expectIds(
    ms,
    [
      'medicare',
      'senior-meals',
      'senior-clipper',
      'ssi',
      'school-meals',
      'calworks',
      'youth-clipper',
    ],
    ['wic', 'clipper-start', 'covered-ca', 'general-assistance']
  );
  assert.equal(describeHousehold(members), 'You and your grandchild (9)');
});

test('adult living with a parent over 65', async () => {
  const { screen, describeHousehold } = await load();
  const members = [you(40), person('parent', 72, { disability: true })];
  const ms = screen(household(members, { income: 1200 }));
  expectIds(
    ms,
    ['medicare', 'senior-meals', 'senior-clipper', 'ssi', 'ssdi', 'clipper-start'],
    ['wic', 'school-meals', 'calworks', 'youth-clipper']
  );
  // Senior programs say who in the household they are for.
  assert.match(find(ms, 'medicare').reasons.join(' '), /Someone in your household is 72/);
  // The respondent's own age still drives applicant rules.
  assert.ok(ids(ms).includes('clipper-start'), 'Clipper START uses the respondent age');
  assert.equal(describeHousehold(members), 'You and your parent (72)');
});

test('a pregnant member', async () => {
  const { screen, fplMonthly, describeFlags } = await load();
  const members = [you(30), person('spouse', 28, { pregnant: true })];
  // Over the adult limit (138% for 2), under 213% for 3 (the unborn child counts).
  const income = Math.round(fplMonthly(2, 160));
  const ms = screen(household(members, { income }));
  expectIds(ms, ['wic', 'calfresh', 'medi-cal'], ['school-meals', 'youth-clipper', 'medicare']);
  assert.match(find(ms, 'medi-cal').reasons.join(' '), /during pregnancy/);
  // CalWORKs counts pregnancy, but this income is over its limit; check at low income.
  expectIds(screen(household(members, { income: 800 })), ['calworks'], ['school-meals']);
  assert.deepEqual(describeFlags(members), ['Your spouse or partner (28) is pregnant.']);
});

test('school meals need a child from 5 to 18', async () => {
  const { screen } = await load();
  const toddler = ids(screen(household([you(30), person('child', 3)], { income: 1000 })));
  const teen = ids(screen(household([you(30), person('child', 15)], { income: 1000 })));
  assert.ok(!toddler.includes('school-meals') && toddler.includes('wic'));
  assert.ok(teen.includes('school-meals') && !teen.includes('wic'));
});

test('veteran flag on a member feeds the VA programs', async () => {
  const { screen } = await load();
  const ms = ids(screen(household([you(30), person('spouse', 45, { veteran: true })])));
  assert.ok(ms.includes('va-health') && ms.includes('va-disability'));
});
