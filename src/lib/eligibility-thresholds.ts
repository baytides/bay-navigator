/**
 * Eligibility figures for the screener, with sources.
 *
 * PLACEHOLDER VALUES: replaced from official sources before this ships.
 */

export interface SizeTable {
  /** Monthly gross income limit by household size. */
  byHousehold: Record<string, number>;
  /** Added per person past the last row. */
  perAdditional: number;
  source: string;
  period: string;
}

export const FPL = {
  year: 2026,
  base: 15960,
  perAdditional: 5680,
  source: 'https://aspe.hhs.gov/topics/poverty-economic-mobility/poverty-guidelines',
};

const placeholder = (base: number, step: number): SizeTable => ({
  byHousehold: Object.fromEntries(
    [1, 2, 3, 4, 5, 6, 7, 8].map((n) => [String(n), base + step * (n - 1)])
  ),
  perAdditional: step,
  source: '',
  period: '',
});

export const CARE_LIMITS: SizeTable = placeholder(2660, 940);
export const FERA_LIMITS: SizeTable = placeholder(3325, 1175);
export const LIHEAP_LIMITS: SizeTable = placeholder(3200, 1000);
export const LIFELINE_LIMITS: SizeTable = placeholder(2700, 900);
export const CALWORKS_MBSAC: SizeTable = placeholder(1100, 700);

export const SECTION8_VLI: {
  byCounty: Record<string, SizeTable>;
  countyNames: Record<string, string>;
} = {
  byCounty: {},
  countyNames: {
    alameda: 'Alameda County',
    'contra-costa': 'Contra Costa County',
    marin: 'Marin County',
    napa: 'Napa County',
    'san-francisco': 'San Francisco',
    'san-mateo': 'San Mateo County',
    'santa-clara': 'Santa Clara County',
    solano: 'Solano County',
    sonoma: 'Sonoma County',
  },
};

export const PROGRAM_FACTS = {
  calfresh: { summary: 'Monthly money for groceries on an EBT card.', caveats: [] as string[] },
  wic: {
    summary:
      'Healthy food, formula, and nutrition support for pregnant people, new parents, and children under 5.',
  },
  'school-meals': {
    summary: 'Free breakfast and lunch for every public school student in California.',
  },
  'medi-cal': {
    summary:
      'Free or low-cost health coverage, including doctor visits, hospital care, prescriptions, dental, and mental health.',
    childPercent: 266,
    pregnancyPercent: 213,
    caveats: [] as string[],
    agedDisabledNote:
      'Adults 65 and older and people with disabilities may qualify under different rules.',
  },
  'covered-ca': {
    summary:
      'Private health plans, with help paying the premium for many people who earn too much for Medi-Cal.',
    subsidyCapPercent: 400 as number | null,
    enrollment: 'Open enrollment runs from November 1 to January 31.',
  },
  medicare: {
    summary:
      'Federal health insurance for people 65 and older and for some people with disabilities.',
  },
  calworks: {
    summary: 'Monthly cash aid and job services for families with children.',
    caveats: [] as string[],
  },
  ssi: {
    summary:
      'Monthly cash for people 65 and older, blind, or disabled with low income and few assets.',
    roughIncomeCeiling: 2000,
    caveats: [] as string[],
  },
  ssdi: {
    summary:
      'Monthly payments for people who worked and can no longer work because of a disability.',
    caveats: [] as string[],
  },
  'social-security': { summary: 'Monthly retirement income based on your work history.' },
  care: { summary: 'A discount of 30 to 35 percent on PG&E gas and electric bills.' },
  fera: { summary: 'An 18 percent discount on PG&E electric bills.' },
  'clipper-start': {
    summary: 'Half-price single rides on most Bay Area transit.',
    minAge: 19,
    maxAge: 64,
    percent: 200,
  },
};
