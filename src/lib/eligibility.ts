/**
 * Eligibility screener engine.
 *
 * Pure functions, no DOM: the /eligibility page and the unit tests both use
 * this module. Every income rule is expressed against household size, because
 * nearly every program's limit is a percentage of the federal poverty line
 * (or of area or state median income) that grows with the household.
 *
 * The figures live in ./eligibility-thresholds.ts, each with its source and
 * the period it covers. Update that file, not this one, when limits change.
 *
 * The household is a list of members, one per person, each with an age, a
 * relationship to the person answering, and optional flags. Older callers
 * that pass only `household` and `age` still work: every rule falls back to
 * those fields and to `situations` when `members` is missing.
 *
 * Results are a screen, not a decision. "likely" means the answers meet every
 * test we can check; "maybe" means a test we cannot check (assets, work
 * history, immigration status) or an answer the person chose not to give.
 */

import {
  FPL,
  CALFRESH_GROSS,
  CALWORKS_MBSAC,
  SECTION8_VLI,
  LIHEAP_LIMITS,
  CARE_LIMITS,
  FERA_LIMITS,
  LIFELINE_LIMITS,
  PROGRAM_FACTS,
} from './eligibility-thresholds.ts';

export type Situation =
  'children' | 'pregnant' | 'disability' | 'veteran' | 'student' | 'homeless' | 'immigrant';

export type Interest =
  'food' | 'health' | 'housing' | 'cash' | 'utilities' | 'transit' | 'education';

/** How a household member is related to the person answering. */
export type Relation =
  'self' | 'spouse' | 'child' | 'stepchild' | 'parent' | 'grandchild' | 'relative' | 'unrelated';

export interface Member {
  age: number;
  relation: Relation;
  pregnant?: boolean;
  disability?: boolean;
  veteran?: boolean;
}

export interface Answers {
  /** Age of the person the results are for. */
  age?: number;
  /** People in the household, including the person. Ignored when `members` is given. */
  household: number;
  /** Everyone in the household. The first member is the person answering. */
  members?: Member[];
  /** Total household income per month before taxes. Undefined: not given. */
  income?: number;
  situations: Situation[];
  /** Empty means "show everything". */
  interests: Interest[];
  /** County slug, for county-specific limits and offices. */
  county?: string;
}

export type Status = 'likely' | 'maybe';

export interface Match {
  id: string;
  status: Status;
  /** Plain-language reasons, shown under "Why this matched". */
  reasons: string[];
  /** Tests we could not check, shown under "Things to confirm". */
  caveats: string[];
}

export interface ProgramDef {
  id: string;
  name: string;
  interest: Interest;
  summary: string;
  apply: { href: string; label: string };
  guide?: string;
  /** Matching Bay Navigator program page id, when one exists. */
  directoryId?: string;
  test: (a: Answers) => Omit<Match, 'id'> | null;
}

// ---------------------------------------------------------------- helpers

export const money = (n: number) =>
  '$' + Math.round(n).toLocaleString('en-US', { maximumFractionDigits: 0 });

/** Monthly income limit at `percent` of the poverty line for `size`. */
export function fplMonthly(size: number, percent: number): number {
  const annual = FPL.base + FPL.perAdditional * (Math.max(1, size) - 1);
  return (annual * percent) / 100 / 12;
}

/** Look up a by-household-size table, extending past its last row. */
export function tableMonthly(
  table: { byHousehold: Record<string, number>; perAdditional: number },
  size: number
): number {
  const keys = Object.keys(table.byHousehold)
    .map(Number)
    .sort((x, y) => x - y);
  const max = keys[keys.length - 1];
  if (size <= max) return table.byHousehold[String(Math.max(1, size))];
  return table.byHousehold[String(max)] + table.perAdditional * (size - max);
}

type Flag = 'pregnant' | 'disability' | 'veteran';

const known = (a: Answers): a is Answers & { members: Member[] } =>
  Array.isArray(a.members) && a.members.length > 0;
const someMember = (a: Answers, fn: (m: Member) => boolean) => known(a) && a.members.some(fn);

/** A situation the person checked, or a flag on any household member. */
const has = (a: Answers, s: Situation) =>
  a.situations.includes(s) ||
  ((s === 'pregnant' || s === 'disability' || s === 'veteran') &&
    someMember(a, (m) => !!m[s as Flag]));

/** The person answering. */
const ageAtLeast = (a: Answers, n: number) => a.age !== undefined && a.age >= n;
const ageUnder = (a: Answers, n: number) => a.age !== undefined && a.age < n;

/** Anyone in the household. Without members, falls back to the person answering. */
const anyAtLeast = (a: Answers, n: number) =>
  known(a) ? a.members.some((m) => m.age >= n) : ageAtLeast(a, n);

/** A child under `n` lives here. Without members, falls back to the "children" answer. */
const kidsUnder = (a: Answers, n: number) =>
  known(a) ? a.members.some((m) => m.age < n) : has(a, 'children');

/** Reason text when someone other than the person answering meets an age rule. */
function olderMember(a: Answers, n: number): string[] {
  if (ageAtLeast(a, n) || !known(a)) return [];
  const m = a.members.find((x) => x.age >= n);
  return m ? [`Someone in your household is ${m.age}.`] : [];
}
const people = (n: number) => (n === 1 ? '1 person' : `${n} people`);

/**
 * Compare household income with a monthly limit. Returns null when income is
 * over the limit, so the program is not shown.
 */
function incomeTest(
  a: Answers,
  limit: number,
  what: string
): { status: Status; reason: string } | null {
  const size = people(a.household);
  if (a.income === undefined) {
    return {
      status: 'maybe',
      reason: `${what} is ${money(limit)} a month for a household of ${size}.`,
    };
  }
  if (a.income > limit) return null;
  return {
    status: 'likely',
    reason: `Your household of ${size} has ${money(a.income)} a month. ${what} is ${money(limit)}.`,
  };
}

function result(status: Status, reasons: string[], caveats: string[] = []): Omit<Match, 'id'> {
  return { status, reasons, caveats };
}

/** Combine an income test with other reasons. */
function withIncome(
  a: Answers,
  limit: number,
  what: string,
  reasons: string[],
  caveats: string[] = [],
  forceMaybe = false
): Omit<Match, 'id'> | null {
  const t = incomeTest(a, limit, what);
  if (!t) return null;
  return result(forceMaybe ? 'maybe' : t.status, [...reasons, t.reason], caveats);
}

// ---------------------------------------------------------------- catalog

export const PROGRAMS: ProgramDef[] = [
  // Food
  {
    id: 'calfresh',
    name: 'CalFresh',
    interest: 'food',
    summary: PROGRAM_FACTS.calfresh.summary,
    apply: { href: 'https://www.getcalfresh.org', label: 'Apply on GetCalFresh' },
    guide: '/eligibility/food-assistance',
    directoryId: 'calfresh',
    test: (a) =>
      withIncome(
        a,
        tableMonthly(CALFRESH_GROSS, a.household),
        'The CalFresh gross income limit',
        [],
        PROGRAM_FACTS.calfresh.caveats
      ),
  },
  {
    id: 'wic',
    name: 'WIC',
    interest: 'food',
    summary: PROGRAM_FACTS.wic.summary,
    apply: { href: 'https://www.myfamily.wic.ca.gov', label: 'Apply for WIC' },
    guide: '/eligibility/food-assistance',
    test: (a) => {
      if (!(has(a, 'pregnant') || kidsUnder(a, 5) || ageUnder(a, 5))) return null;
      const why = has(a, 'pregnant')
        ? 'WIC serves pregnant people, new parents, and children under 5.'
        : 'WIC serves children under 5 and their parents.';
      const caveats = [
        'Your household is likely eligible if anyone already gets CalFresh, Medi-Cal, or CalWORKs.',
      ];
      if (!known(a)) caveats.push('Children must be under 5.');
      return withIncome(a, fplMonthly(a.household, 185), 'The WIC income limit', [why], caveats);
    },
  },
  {
    id: 'food-banks',
    name: 'Food banks and pantries',
    interest: 'food',
    summary: 'Free groceries. Most pantries do not ask for income, ID, or immigration status.',
    apply: { href: '/directory?category=food', label: 'Find a pantry near you' },
    guide: '/eligibility/food-assistance',
    test: () => result('likely', ['Food banks are open to anyone who needs food.']),
  },
  {
    id: 'school-meals',
    name: 'Free school meals',
    interest: 'food',
    summary: PROGRAM_FACTS['school-meals'].summary,
    apply: { href: 'https://www.cde.ca.gov/ls/nu/sn/', label: 'About free school meals' },
    guide: '/eligibility/food-assistance',
    test: (a) =>
      (
        known(a)
          ? a.members.some((m) => m.age >= 5 && m.age <= 18)
          : kidsUnder(a, 18) || ageUnder(a, 18)
      )
        ? result('likely', [
            'California public schools serve every student breakfast and lunch at no cost.',
          ])
        : null,
  },
  {
    id: 'senior-meals',
    name: 'Meals for older adults',
    interest: 'food',
    summary:
      'Free or low-cost meals at senior centers, and home delivery for people who cannot leave home.',
    apply: { href: '/directory?category=food&q=senior%20meals', label: 'Find senior meals' },
    guide: '/eligibility/seniors',
    test: (a) =>
      anyAtLeast(a, 60)
        ? result('likely', ['Meals programs serve adults 60 and older.', ...olderMember(a, 60)])
        : null,
  },

  // Health
  {
    id: 'medi-cal',
    name: 'Medi-Cal',
    interest: 'health',
    summary: PROGRAM_FACTS['medi-cal'].summary,
    apply: { href: 'https://benefitscal.com', label: 'Apply on BenefitsCal' },
    guide: '/eligibility/healthcare',
    test: (a) => {
      if (ageUnder(a, 19)) {
        return withIncome(
          a,
          fplMonthly(a.household, PROGRAM_FACTS['medi-cal'].childPercent),
          'The Medi-Cal limit for children',
          [],
          PROGRAM_FACTS['medi-cal'].caveats
        );
      }
      if (has(a, 'pregnant')) {
        return withIncome(
          a,
          fplMonthly(a.household + 1, PROGRAM_FACTS['medi-cal'].pregnancyPercent),
          'The Medi-Cal limit during pregnancy',
          ['An unborn child counts toward household size for pregnancy coverage.'],
          PROGRAM_FACTS['medi-cal'].caveats
        );
      }
      const caveats =
        anyAtLeast(a, 65) || has(a, 'disability')
          ? [...PROGRAM_FACTS['medi-cal'].caveats, PROGRAM_FACTS['medi-cal'].agedDisabledNote]
          : PROGRAM_FACTS['medi-cal'].caveats;
      const adult = withIncome(
        a,
        fplMonthly(a.household, 138),
        'The Medi-Cal limit for adults',
        [],
        caveats
      );
      if (adult || !kidsUnder(a, 19)) return adult;
      // Over the adult limit, but children have a much higher one.
      return withIncome(
        a,
        fplMonthly(a.household, PROGRAM_FACTS['medi-cal'].childPercent),
        'The Medi-Cal limit for children',
        ['The children in your household may qualify even if the adults do not.'],
        PROGRAM_FACTS['medi-cal'].caveats
      );
    },
  },
  {
    id: 'covered-ca',
    name: 'Covered California',
    interest: 'health',
    summary: PROGRAM_FACTS['covered-ca'].summary,
    apply: { href: 'https://www.coveredca.com', label: 'Shop on Covered California' },
    guide: '/eligibility/healthcare',
    directoryId: 'covered-california',
    test: (a) => {
      if (ageAtLeast(a, 65)) return null;
      const floor = fplMonthly(a.household, 138);
      if (a.income !== undefined && a.income <= floor) return null;
      const cap = PROGRAM_FACTS['covered-ca'].subsidyCapPercent;
      if (a.income !== undefined && cap && a.income > fplMonthly(a.household, cap)) {
        return result(
          'maybe',
          ['You can buy a plan, but your income is above the limit for federal premium help.'],
          [PROGRAM_FACTS['covered-ca'].enrollment]
        );
      }
      return result(
        a.income === undefined ? 'maybe' : 'likely',
        a.income === undefined
          ? [
              'Premium help is for people who earn too much for Medi-Cal and do not get coverage through work.',
            ]
          : ['Your income is above the Medi-Cal limit, so Covered California is the next option.'],
        [
          PROGRAM_FACTS['covered-ca'].enrollment,
          'Premium help is not available if you can get affordable coverage through a job.',
          ...PROGRAM_FACTS['covered-ca'].caveats,
        ]
      );
    },
  },
  {
    id: 'medicare',
    name: 'Medicare',
    interest: 'health',
    summary: PROGRAM_FACTS.medicare.summary,
    apply: { href: 'https://www.ssa.gov/medicare', label: 'Sign up through Social Security' },
    guide: '/eligibility/seniors',
    test: (a) => {
      if (anyAtLeast(a, 65))
        return result('likely', ['Medicare covers people 65 and older.', ...olderMember(a, 65)]);
      if (has(a, 'disability'))
        return result('maybe', [
          'Medicare also covers people who have received Social Security disability benefits for 24 months.',
        ]);
      return null;
    },
  },
  {
    id: 'health-centers',
    name: 'Community health centers',
    interest: 'health',
    summary:
      'Primary care, dental, and mental health care on a sliding scale, with or without insurance.',
    apply: { href: 'https://findahealthcenter.hrsa.gov', label: 'Find a health center' },
    guide: '/eligibility/healthcare',
    test: () => result('likely', ['Health centers serve everyone and charge based on income.']),
  },
  {
    id: 'mental-health',
    name: '988 Suicide and Crisis Lifeline',
    interest: 'health',
    summary: 'Free, confidential support by phone, text, or chat, at any hour.',
    apply: { href: 'tel:988', label: 'Call or text 988' },
    guide: '/eligibility/healthcare',
    directoryId: '988-lifeline',
    test: () => result('likely', ['988 is open to anyone in emotional distress or crisis.']),
  },

  // Housing
  {
    id: 'section8',
    name: 'Section 8 Housing Choice Voucher',
    interest: 'housing',
    summary:
      'A voucher that pays part of your rent to a private landlord. Wait lists are long and open rarely.',
    apply: {
      href: 'https://www.hud.gov/states/california/renting/hawebsites',
      label: 'Find your housing authority',
    },
    guide: '/eligibility/housing-assistance',
    test: (a) => {
      const limits = a.county ? SECTION8_VLI.byCounty[a.county] : undefined;
      if (!limits) {
        return result(
          'maybe',
          ['Vouchers are for households at or below half of the local median income.'],
          [
            'Tell us your city or ZIP code to see the limit for your county.',
            'Most Bay Area wait lists are closed. Housing authorities announce when they reopen.',
          ]
        );
      }
      return withIncome(
        a,
        tableMonthly(limits, a.household),
        `The voucher limit in ${SECTION8_VLI.countyNames[a.county!]}`,
        [],
        ['Most Bay Area wait lists are closed. Housing authorities announce when they reopen.']
      );
    },
  },
  {
    id: 'shelter',
    name: 'Shelter and housing navigation',
    interest: 'housing',
    summary:
      'Emergency shelter, navigation centers, and help getting into housing through your county.',
    apply: { href: '/directory?category=housing&q=shelter', label: 'Find shelter' },
    guide: '/eligibility/housing-assistance',
    test: (a) =>
      has(a, 'homeless')
        ? result('likely', ['You said you do not have a stable place to live.'])
        : null,
  },
  {
    id: 'rent-help',
    name: 'Emergency rent help',
    interest: 'housing',
    summary:
      'One-time help with back rent for people facing eviction, through county and nonprofit programs.',
    apply: { href: '/directory?category=housing&q=rent%20help', label: 'Find rent help' },
    guide: '/eligibility/housing-assistance',
    test: (a) =>
      withIncome(
        a,
        fplMonthly(a.household, 300),
        'A common limit for these programs',
        [],
        ['Funds open and close during the year, and each program sets its own limit.'],
        true
      ),
  },

  // Cash
  {
    id: 'calworks',
    name: 'CalWORKs',
    interest: 'cash',
    summary: PROGRAM_FACTS.calworks.summary,
    apply: { href: 'https://benefitscal.com', label: 'Apply on BenefitsCal' },
    guide: '/eligibility/cash-assistance',
    directoryId: 'calworks',
    test: (a) => {
      if (!(kidsUnder(a, 18) || has(a, 'pregnant'))) return null;
      return withIncome(
        a,
        tableMonthly(CALWORKS_MBSAC, a.household),
        'The CalWORKs income limit for the Bay Area',
        ['CalWORKs is for families with children and for pregnant people.'],
        PROGRAM_FACTS.calworks.caveats
      );
    },
  },
  {
    id: 'ssi',
    name: 'SSI',
    interest: 'cash',
    summary: PROGRAM_FACTS.ssi.summary,
    apply: { href: 'https://www.ssa.gov/ssi', label: 'Apply with Social Security' },
    guide: '/eligibility/cash-assistance',
    test: (a) => {
      if (!(anyAtLeast(a, 65) || has(a, 'disability'))) return null;
      return withIncome(
        a,
        PROGRAM_FACTS.ssi.roughIncomeCeiling,
        'A rough income ceiling for SSI',
        anyAtLeast(a, 65)
          ? ['SSI covers people 65 and older with low income.', ...olderMember(a, 65)]
          : ['SSI covers people with disabilities and low income.'],
        PROGRAM_FACTS.ssi.caveats,
        true
      );
    },
  },
  {
    id: 'ssdi',
    name: 'Social Security Disability Insurance',
    interest: 'cash',
    summary: PROGRAM_FACTS.ssdi.summary,
    apply: { href: 'https://www.ssa.gov/disability', label: 'Apply with Social Security' },
    guide: '/eligibility/disability',
    test: (a) =>
      (a.situations.includes('disability') && !ageUnder(a, 18)) ||
      someMember(a, (m) => !!m.disability && m.age >= 18)
        ? result(
            'maybe',
            ['SSDI is for people who worked and paid Social Security taxes before a disability.'],
            PROGRAM_FACTS.ssdi.caveats
          )
        : null,
  },
  {
    id: 'general-assistance',
    name: 'General Assistance',
    interest: 'cash',
    summary:
      'A small monthly cash grant from your county for adults with very low income and no children at home.',
    apply: { href: '/directory?category=benefits-offices', label: 'Contact your county' },
    guide: '/eligibility/cash-assistance',
    test: (a) => {
      if (ageUnder(a, 18) || kidsUnder(a, 18)) return null;
      return withIncome(
        a,
        fplMonthly(a.household, 50),
        'A typical county limit',
        [],
        ['Each county sets its own rules and grant amount.'],
        true
      );
    },
  },
  {
    id: 'social-security',
    name: 'Social Security retirement',
    interest: 'cash',
    summary: PROGRAM_FACTS['social-security'].summary,
    apply: { href: 'https://www.ssa.gov/retirement', label: 'Apply with Social Security' },
    guide: '/eligibility/seniors',
    test: (a) =>
      anyAtLeast(a, 62)
        ? result(
            'maybe',
            ['Retirement benefits can start as early as 62.', ...olderMember(a, 62)],
            ['You need about 10 years of work where you paid Social Security taxes.']
          )
        : null,
  },

  // Utilities
  {
    id: 'care',
    name: 'CARE energy discount',
    interest: 'utilities',
    summary: PROGRAM_FACTS.care.summary,
    apply: { href: 'https://www.pge.com/care', label: 'Apply with PG&E' },
    guide: '/eligibility/utility-programs',
    directoryId: 'pge-care',
    test: (a) =>
      withIncome(
        a,
        tableMonthly(CARE_LIMITS, a.household),
        'The CARE limit',
        [],
        ['You also qualify if anyone in the household gets CalFresh, Medi-Cal, WIC, or SSI.']
      ),
  },
  {
    id: 'fera',
    name: 'FERA electric discount',
    interest: 'utilities',
    summary: PROGRAM_FACTS.fera.summary,
    apply: { href: 'https://www.pge.com/fera', label: 'Apply with PG&E' },
    guide: '/eligibility/utility-programs',
    test: (a) => {
      const careLimit = tableMonthly(CARE_LIMITS, a.household);
      if (a.income !== undefined && a.income <= careLimit) return null;
      return withIncome(a, tableMonthly(FERA_LIMITS, a.household), 'The FERA limit', [
        'FERA is for households that earn a little too much for CARE.',
      ]);
    },
  },
  {
    id: 'liheap',
    name: 'LIHEAP energy bill help',
    interest: 'utilities',
    summary: 'A once-a-year payment toward heating and electric bills, plus free weatherization.',
    apply: { href: 'https://www.csd.ca.gov/energybills', label: 'Find your local agency' },
    guide: '/eligibility/utility-programs',
    test: (a) =>
      withIncome(
        a,
        tableMonthly(LIHEAP_LIMITS, a.household),
        'The LIHEAP limit',
        [],
        ['Funding runs out each year, so apply early.']
      ),
  },
  {
    id: 'lifeline',
    name: 'California LifeLine',
    interest: 'utilities',
    summary: 'Discounted home or cell phone service.',
    apply: { href: 'https://www.californialifeline.com', label: 'Apply for LifeLine' },
    guide: '/eligibility/utility-programs',
    test: (a) =>
      withIncome(
        a,
        tableMonthly(LIFELINE_LIMITS, a.household),
        'The LifeLine limit',
        [],
        ['You also qualify if anyone in the household gets CalFresh, Medi-Cal, or SSI.']
      ),
  },
  {
    id: 'medical-baseline',
    name: 'Medical Baseline',
    interest: 'utilities',
    summary:
      'More energy at the lowest rate for people who use medical equipment at home or have certain conditions.',
    apply: { href: 'https://www.pge.com/medicalbaseline', label: 'Apply with PG&E' },
    guide: '/eligibility/utility-programs',
    test: (a) =>
      has(a, 'disability')
        ? result(
            'maybe',
            ['Medical Baseline has no income limit.'],
            ['A doctor must certify the medical need.']
          )
        : null,
  },

  // Transit
  {
    id: 'clipper-start',
    name: 'Clipper START',
    interest: 'transit',
    summary: PROGRAM_FACTS['clipper-start'].summary,
    apply: { href: 'https://www.clipperstartcard.com', label: 'Apply for Clipper START' },
    guide: '/eligibility/utility-programs',
    test: (a) => {
      const { minAge, maxAge, percent } = PROGRAM_FACTS['clipper-start'];
      if (a.age !== undefined && (a.age < minAge || a.age > maxAge)) return null;
      return withIncome(a, fplMonthly(a.household, percent), 'The Clipper START limit', [
        `Clipper START is for adults ${minAge} to ${maxAge}.`,
      ]);
    },
  },
  {
    id: 'senior-clipper',
    name: 'Senior Clipper card',
    interest: 'transit',
    summary: 'Reduced fares on Bay Area transit for riders 65 and older.',
    apply: {
      href: 'https://www.clippercard.com/ClipperWeb/discounts',
      label: 'Get a Senior Clipper card',
    },
    guide: '/eligibility/seniors',
    test: (a) =>
      anyAtLeast(a, 65)
        ? result('likely', ['Senior fares start at 65.', ...olderMember(a, 65)])
        : null,
  },
  {
    id: 'clipper-access',
    name: 'Clipper Access discount card',
    interest: 'transit',
    summary: 'Reduced fares on Bay Area transit for people with qualifying disabilities.',
    apply: {
      href: 'https://www.clippercard.com/ClipperWeb/discounts',
      label: 'Apply for Clipper Access',
    },
    guide: '/eligibility/disability',
    test: (a) =>
      has(a, 'disability')
        ? result(
            'maybe',
            ['People with qualifying disabilities can get reduced fares.'],
            ['A health care provider must certify the disability.']
          )
        : null,
  },
  {
    id: 'youth-clipper',
    name: 'Youth Clipper card',
    interest: 'transit',
    summary: 'Reduced fares for riders 18 and younger. Many agencies let young riders ride free.',
    apply: {
      href: 'https://www.clippercard.com/ClipperWeb/discounts',
      label: 'Get a Youth Clipper card',
    },
    guide: '/eligibility/students',
    test: (a) =>
      ageUnder(a, 19) || kidsUnder(a, 19)
        ? result('likely', ['Youth fares cover riders 18 and younger.'])
        : null,
  },

  // Veterans (shown under cash and health)
  {
    id: 'va-health',
    name: 'VA health care',
    interest: 'health',
    summary: 'Medical, mental health, and prescription coverage through the VA.',
    apply: {
      href: 'https://www.va.gov/health-care/apply-for-health-care-form-10-10ez/',
      label: 'Apply on VA.gov',
    },
    guide: '/eligibility/military-veterans',
    test: (a) =>
      has(a, 'veteran')
        ? result(
            'maybe',
            ['Most veterans who served on active duty can enroll.'],
            ['Your discharge status and service dates matter.']
          )
        : null,
  },
  {
    id: 'va-disability',
    name: 'VA disability compensation',
    interest: 'cash',
    summary: 'A tax-free monthly payment for health conditions connected to military service.',
    apply: { href: 'https://www.va.gov/disability/', label: 'File a claim on VA.gov' },
    guide: '/eligibility/military-veterans',
    test: (a) =>
      has(a, 'veteran')
        ? result(
            'maybe',
            ['Payments depend on your disability rating.'],
            ['Free help filing is available from county veterans service offices.']
          )
        : null,
  },

  // Education
  {
    id: 'fafsa',
    name: 'Federal student aid (FAFSA)',
    interest: 'education',
    summary: 'Pell Grants, work-study, and federal loans for college and trade school.',
    apply: { href: 'https://studentaid.gov/h/apply-for-aid/fafsa', label: 'Fill out the FAFSA' },
    guide: '/eligibility/students',
    directoryId: 'fafsa-help',
    test: (a) =>
      has(a, 'student')
        ? result('likely', ['Every student should file, since colleges use it for all aid.'])
        : null,
  },
  {
    id: 'cadaa',
    name: 'California Dream Act',
    interest: 'education',
    summary:
      'State and college aid for students who cannot file the FAFSA because of immigration status.',
    apply: { href: 'https://dream.csac.ca.gov', label: 'Apply for the Dream Act' },
    guide: '/eligibility/students',
    test: (a) =>
      has(a, 'student') && has(a, 'immigrant')
        ? result(
            'maybe',
            ['This replaces the FAFSA for many undocumented students.'],
            ['Most applicants need to have attended a California high school.']
          )
        : null,
  },
  {
    id: 'cc-promise',
    name: 'California College Promise Grant',
    interest: 'education',
    summary: 'Waives community college enrollment fees for students with low income.',
    apply: { href: 'https://www.cccapply.org', label: 'Apply with your college' },
    guide: '/eligibility/students',
    directoryId: 'california-college-promise-grant',
    test: (a) =>
      has(a, 'student')
        ? withIncome(
            a,
            fplMonthly(a.household, 150),
            'The fee waiver limit',
            [],
            ['You also qualify if you get CalWORKs, SSI, or General Assistance.']
          )
        : null,
  },
];

export const INTEREST_LABELS: Record<Interest, string> = {
  food: 'Food',
  health: 'Health care',
  housing: 'Housing',
  cash: 'Cash and income',
  utilities: 'Utility bills',
  transit: 'Transit',
  education: 'School and college',
};

/** Screen the answers against every program. Likely matches come first. */
export function screen(input: Answers): Match[] {
  const a = normalize(input);
  const out: Match[] = [];
  for (const p of PROGRAMS) {
    if (a.interests.length && !a.interests.includes(p.interest)) continue;
    const r = p.test(a);
    if (r) out.push({ id: p.id, ...r });
  }
  return out.sort((x, y) => (x.status === y.status ? 0 : x.status === 'likely' ? -1 : 1));
}

export const programById = new Map(PROGRAMS.map((p) => [p.id, p]));

/**
 * Make the members and the older fields agree. With members, household size is
 * the member count and the person answering is the first member.
 */
export function normalize(a: Answers): Answers {
  if (!known(a)) return a;
  const self = a.members.find((m) => m.relation === 'self') ?? a.members[0];
  return { ...a, household: a.members.length, age: a.age ?? self.age };
}

// ---------------------------------------------------------------- summary

const NOUNS: Record<Exclude<Relation, 'self'>, [string, string]> = {
  spouse: ['spouse or partner', 'spouses or partners'],
  child: ['child', 'children'],
  stepchild: ['stepchild or foster child', 'stepchildren or foster children'],
  parent: ['parent', 'parents'],
  grandchild: ['grandchild', 'grandchildren'],
  relative: ['relative', 'other relatives'],
  unrelated: ['person not related to you', 'people not related to you'],
};

/** "a", "a and b", "a, b, and c" */
export function listJoin(items: string[]): string {
  if (items.length < 3) return items.join(' and ');
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

const ageText = (n: number) => (n < 1 ? 'under 1' : String(n));
const agesText = (ages: number[]) =>
  ages.length === 1
    ? ages[0] < 1
      ? 'under 1 year old'
      : `age ${ages[0]}`
    : `ages ${listJoin(ages.map(ageText))}`;

/**
 * One plain sentence about the household, for the check screen. `other` is
 * true when someone is checking for another person, so "you" becomes "this
 * person".
 */
export function describeHousehold(members: Member[], other = false): string {
  const you = other ? 'This person' : 'You';
  const your = other ? 'their' : 'your';
  const rest = members.filter((m) => m.relation !== 'self');
  if (rest.length === 0) return other ? 'This person lives alone' : 'You live alone';

  const spouses = rest.filter((m) => m.relation === 'spouse');
  const kids = rest.filter((m) => m.relation === 'child' || m.relation === 'stepchild');
  const onlyFamily = spouses.length + kids.length === rest.length;

  if (onlyFamily && spouses.length <= 1 && kids.length > 0) {
    const young = kids
      .filter((k) => k.age < 18)
      .map((k) => k.age)
      .sort((x, y) => x - y);
    const grown = kids.length - young.length;
    const parts: string[] = [];
    if (young.length) {
      parts.push(
        `${young.length} ${young.length === 1 ? 'child' : 'children'} under 18 (${agesText(young)})`
      );
    }
    if (grown) parts.push(`${grown} adult ${grown === 1 ? 'child' : 'children'}`);
    const lead = spouses.length ? 'A couple' : young.length ? 'A single parent' : 'A parent';
    return `${lead} with ${listJoin(parts)}`;
  }

  // Everyone else: name each group, in the order people were entered.
  const groups = new Map<Exclude<Relation, 'self'>, number[]>();
  for (const m of rest) {
    const rel = m.relation as Exclude<Relation, 'self'>;
    if (!groups.has(rel)) groups.set(rel, []);
    groups.get(rel)!.push(m.age);
  }
  const phrases = [you];
  for (const [rel, ages] of groups) {
    if (ages.length === 1) {
      phrases.push(memberLabel({ relation: rel, age: ages[0] }, other));
    } else {
      const many = fixPronoun(nounsFor(rel)[1], other);
      const owned = rel === 'relative' || rel === 'unrelated' ? '' : your + ' ';
      phrases.push(`${owned}${ages.length} ${many} (${listJoin(ages.map(ageText))})`);
    }
  }
  return listJoin(phrases);
}

/**
 * A row can reach the summary before its relationship is chosen. Read it as
 * "not related" rather than throwing on NOUNS[''] and leaving a stale check
 * screen behind.
 */
const nounsFor = (rel: Relation): [string, string] =>
  NOUNS[rel as Exclude<Relation, 'self'>] || NOUNS.unrelated;

const fixPronoun = (s: string, other: boolean) => (other ? s.replace('to you', 'to them') : s);

/** "your parent (72)", "a relative (30)", "a person not related to you (25)" */
function memberLabel(m: Pick<Member, 'relation' | 'age'>, other: boolean): string {
  if (m.relation === 'self') return other ? 'this person' : 'you';
  const known = m.relation in NOUNS;
  const one = fixPronoun(nounsFor(m.relation)[0], other);
  const owner =
    !known || m.relation === 'relative' || m.relation === 'unrelated'
      ? 'a'
      : other
        ? 'their'
        : 'your';
  return `${owner} ${one} (${ageText(m.age)})`;
}

/** Sentences about pregnancy, disability, and military service, for the check screen. */
export function describeFlags(members: Member[], other = false): string[] {
  const out: string[] = [];
  for (const m of members) {
    const label = memberLabel(m, other);
    const who = label.charAt(0).toUpperCase() + label.slice(1);
    const you = m.relation === 'self' && !other;
    if (m.pregnant) out.push(`${who} ${you ? 'are' : 'is'} pregnant.`);
    if (m.disability) out.push(`${who} ${you ? 'have' : 'has'} a disability.`);
    if (m.veteran) out.push(`${who} ${you ? 'are' : 'is'} a veteran.`);
  }
  return out;
}
