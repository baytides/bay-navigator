/**
 * Eligibility figures for the screener, with sources.
 *
 * Compiled 2026-12-21 from official sources. Each table names its
 * source and the dates it applies to. Monthly figures derived from an annual
 * table are the annual figure divided by 12, rounded down.
 *
 * Recheck dates:
 * - January: poverty guidelines (FPL) and SSI/SSP.
 * - April: HUD income limits (Section 8).
 * - June: CARE, FERA, and LifeLine (CPUC tables run June to May).
 * - July: CalWORKs MBSAC, WIC.
 * - October: CalFresh, LIHEAP (the 2027 LIHEAP table was not yet published).
 */

export interface SizeTable {
  /** Monthly gross income limit by household size. */
  byHousehold: Record<string, number>;
  /** Added per person past the last row. */
  perAdditional: number;
  source: string;
  period: string;
}

/** 2026 HHS poverty guidelines, annual, 48 contiguous states. */
export const FPL = {
  year: 2026,
  base: 15960,
  perAdditional: 5680,
  source: 'https://aspe.hhs.gov/topics/poverty-economic-mobility/poverty-guidelines',
};

/** CalFresh gross income limit, 200% FPL, as CDSS publishes it. */
export const CALFRESH_GROSS: SizeTable = {
  byHousehold: {
    '1': 2660,
    '2': 3608,
    '3': 4554,
    '4': 5500,
    '5': 6448,
    '6': 7394,
    '7': 8340,
    '8': 9288,
  },
  perAdditional: 948,
  source:
    'https://cdss.ca.gov/portals/9/calfreshoutreach/220000_English_Income_Inserts_FFY2027.pdf',
  period: 'Oct 1 2026 to Sep 30 2027',
};

/** PG&E CARE: about 200% FPL. Households of 1 and 2 share one limit. */
export const CARE_LIMITS: SizeTable = {
  byHousehold: {
    '1': 3606,
    '2': 3606,
    '3': 4553,
    '4': 5500,
    '5': 6446,
    '6': 7393,
    '7': 8340,
    '8': 9286,
  },
  perAdditional: 946,
  source:
    'https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-costs/care-fera-program',
  period: 'Jun 1 2026 to May 31 2027',
};
/** PG&E FERA: households of 3 or more, above the CARE limit and at or below 250% FPL. */
export const FERA_LIMITS: SizeTable = {
  byHousehold: {
    '1': 4508,
    '2': 4508,
    '3': 5691,
    '4': 6875,
    '5': 8058,
    '6': 9241,
    '7': 10425,
    '8': 11608,
  },
  perAdditional: 1183,
  source:
    'https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-costs/care-fera-program',
  period: 'Jun 1 2026 to May 31 2027',
};
/** LIHEAP: 60% of state median income. */
export const LIHEAP_LIMITS: SizeTable = {
  byHousehold: {
    '1': 3331,
    '2': 4356,
    '3': 5382,
    '4': 6407,
    '5': 7432,
    '6': 8457,
    '7': 8649,
    '8': 8841,
    '9': 9034,
    '10': 9226,
  },
  perAdditional: 192,
  source: 'https://www.csd.ca.gov/Pages/LIHEAP-Income-Eligibility.aspx',
  period: '2026 program year; the 2027 table was not yet published',
};
/** California LifeLine phone discount. */
export const LIFELINE_LIMITS: SizeTable = {
  byHousehold: {
    '1': 2050,
    '2': 2775,
    '3': 3508,
    '4': 4233,
    '5': 4958,
    '6': 5683,
    '7': 6408,
    '8': 7133,
  },
  perAdditional: 725,
  source:
    'https://www.cpuc.ca.gov/-/media/cpuc-website/about-cpuc/documents/transparency-and-reporting/fact_sheets/california-lifeline/lifeline_onesheet_051126.pdf',
  period: 'Jun 1 2026 to May 31 2027',
};
/** CalWORKs Minimum Basic Standard of Adequate Care, Region 1 (all Bay Area counties). */
export const CALWORKS_MBSAC: SizeTable = {
  byHousehold: {
    '1': 963,
    '2': 1581,
    '3': 1960,
    '4': 2325,
    '5': 2653,
    '6': 2983,
    '7': 3280,
    '8': 3569,
    '9': 3872,
    '10': 4202,
  },
  perAdditional: 37,
  source:
    'https://cdss.ca.gov/portals/9/Additional-Resources/Letters-and-Notices/ACLs/2026/26-66.pdf',
  period: 'Jul 1 2026 to Jun 30 2027',
};
const S8_SOURCE =
  'https://www.hcd.ca.gov/sites/default/files/docs/grants-and-funding/income-limits-2026.pdf';
const S8_PERIOD = 'HUD FY2026 very low income (50% of area median)';

/** Section 8 Housing Choice Voucher: very low income limit by county. */
export const SECTION8_VLI: {
  byCounty: Record<string, SizeTable>;
  countyNames: Record<string, string>;
} = {
  byCounty: {
    alameda: {
      byHousehold: {
        '1': 4950,
        '2': 5658,
        '3': 6366,
        '4': 7070,
        '5': 7637,
        '6': 8204,
        '7': 8770,
        '8': 9337,
      },
      perAdditional: 565,
      source: S8_SOURCE,
      period: S8_PERIOD + ', Oakland-Fremont HMFA (Alameda, Contra Costa)',
    },
    'contra-costa': {
      byHousehold: {
        '1': 4950,
        '2': 5658,
        '3': 6366,
        '4': 7070,
        '5': 7637,
        '6': 8204,
        '7': 8770,
        '8': 9337,
      },
      perAdditional: 565,
      source: S8_SOURCE,
      period: S8_PERIOD + ', Oakland-Fremont HMFA (Alameda, Contra Costa)',
    },
    marin: {
      byHousehold: {
        '1': 6129,
        '2': 7004,
        '3': 7879,
        '4': 8754,
        '5': 9458,
        '6': 10158,
        '7': 10858,
        '8': 11558,
      },
      perAdditional: 700,
      source: S8_SOURCE,
      period: S8_PERIOD + ', San Francisco HMFA (San Francisco, Marin, San Mateo)',
    },
    napa: {
      byHousehold: {
        '1': 5141,
        '2': 5875,
        '3': 6612,
        '4': 7345,
        '5': 7937,
        '6': 8525,
        '7': 9108,
        '8': 9695,
      },
      perAdditional: 587,
      source: S8_SOURCE,
      period: S8_PERIOD + ', Napa MSA (Napa)',
    },
    'san-francisco': {
      byHousehold: {
        '1': 6129,
        '2': 7004,
        '3': 7879,
        '4': 8754,
        '5': 9458,
        '6': 10158,
        '7': 10858,
        '8': 11558,
      },
      perAdditional: 700,
      source: S8_SOURCE,
      period: S8_PERIOD + ', San Francisco HMFA (San Francisco, Marin, San Mateo)',
    },
    'san-mateo': {
      byHousehold: {
        '1': 6129,
        '2': 7004,
        '3': 7879,
        '4': 8754,
        '5': 9458,
        '6': 10158,
        '7': 10858,
        '8': 11558,
      },
      perAdditional: 700,
      source: S8_SOURCE,
      period: S8_PERIOD + ', San Francisco HMFA (San Francisco, Marin, San Mateo)',
    },
    'santa-clara': {
      byHousehold: {
        '1': 5995,
        '2': 6850,
        '3': 7708,
        '4': 8562,
        '5': 9250,
        '6': 9933,
        '7': 10620,
        '8': 11304,
      },
      perAdditional: 685,
      source: S8_SOURCE,
      period: S8_PERIOD + ', San Jose-Sunnyvale-Santa Clara HMFA (Santa Clara)',
    },
    solano: {
      byHousehold: {
        '1': 4008,
        '2': 4579,
        '3': 5154,
        '4': 5725,
        '5': 6183,
        '6': 6641,
        '7': 7100,
        '8': 7558,
      },
      perAdditional: 458,
      source: S8_SOURCE,
      period: S8_PERIOD + ', Vallejo-Fairfield MSA (Solano)',
    },
    sonoma: {
      byHousehold: {
        '1': 4808,
        '2': 5495,
        '3': 6183,
        '4': 6866,
        '5': 7416,
        '6': 7966,
        '7': 8516,
        '8': 9066,
      },
      perAdditional: 549,
      source: S8_SOURCE,
      period: S8_PERIOD + ', Santa Rosa-Petaluma MSA (Sonoma)',
    },
  },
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
  calfresh: {
    summary: 'Monthly money for groceries on an EBT card.',
    caveats: [
      'Adults 18 to 64 without a child under 14 may have to work or train 20 hours a week to keep CalFresh past 3 months. Ask about exemptions.',
      'Since April 2026, refugees, asylees, and most parolees can no longer get CalFresh. Children in the household may still qualify.',
    ],
  },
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
    caveats: [
      'Since January 2026, adults 19 and older without satisfactory immigration status cannot newly enroll in full coverage. Pregnant people and children are not affected.',
      'From January 2027, many adults 19 to 64 must show work, school, or volunteering to keep coverage. Ask about exemptions.',
    ],
    agedDisabledNote:
      'Adults 65 and older and people with disabilities may qualify under different rules, with an asset limit of $130,000 for one person and $65,000 for each additional person.',
  },
  'covered-ca': {
    summary:
      'Private health plans, with help paying the premium for many people who earn too much for Medi-Cal.',
    subsidyCapPercent: 400 as number | null,
    enrollment:
      'Open enrollment runs from November 1, 2026, to January 31, 2027. Choose a plan by December 31 for coverage that starts January 1.',
    caveats: [
      'From 2027, immigrants must be lawful permanent residents, Cuban or Haitian entrants, or COFA migrants to get federal help with premiums.',
    ],
  },
  medicare: {
    summary:
      'Federal health insurance for people 65 and older and for some people with disabilities.',
  },
  calworks: {
    summary: 'Monthly cash aid and job services for families with children.',
    caveats: [
      'The family can own up to $12,552 in property, or $18,829 if someone is 60 or older or disabled.',
      'Adults usually take part in Welfare-to-Work unless they are exempt.',
    ],
  },
  ssi: {
    summary:
      'Monthly cash for people 65 and older, blind, or disabled with low income and few assets.',
    // 2027 SSI plus California SSP for one person living independently,
    // $1,268.94, plus the $20 general income exclusion.
    roughIncomeCeiling: 1289,
    caveats: [
      'Savings and other resources must be under $2,000 for one person or $3,000 for a couple.',
      'The maximum payment in 2027 is $1,268.94 a month for one person living independently.',
    ],
  },
  ssdi: {
    summary:
      'Monthly payments for people who worked and can no longer work because of a disability.',
    caveats: [] as string[],
  },
  'social-security': { summary: 'Monthly retirement income based on your work history.' },
  care: { summary: 'A discount of 30 to 35 percent on PG&E electric bills and 20 percent on gas.' },
  fera: { summary: 'An 18 percent discount on PG&E electric bills.' },
  'clipper-start': {
    summary: 'Half-price single rides on most Bay Area transit.',
    minAge: 19,
    maxAge: 64,
    percent: 200,
  },
};
