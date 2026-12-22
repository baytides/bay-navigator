/**
 * Bay Navigator search core.
 *
 * Framework-agnostic and DOM-free, so the same ranking serves every surface:
 * the homepage, the directory, and the MCP connector. Previously the homepage
 * and directory each carried their own copy of rewriteQuery/expandSynonyms/
 * getBestBets with different semantics and different result limits, so the two
 * returned materially different answers for the same query by construction.
 *
 * WHY THIS REPLACES FUSE
 * ----------------------
 * Fuse's `threshold` conflates two independent questions:
 *   (a) how loosely may ONE term match?   — typo tolerance
 *   (b) how MANY of my terms must match?  — strictness
 * One knob cannot answer both, which is why tuning oscillated between "too
 * narrow" (typos die) and "too broad" (fuzzy noise floods in). Fuse also has
 * no IDF and no real AND semantics, so common words dominate.
 *
 * Here those are separate controls:
 *   (a) FUZZY / prefix          — per-term tolerance
 *   (b) progressive AND -> OR   — term strictness
 *   (c) stage-dependent gap     — tail trimming
 */

import MiniSearch from 'minisearch';

export interface ProgramLike {
  id: string;
  name: string;
  description?: string | null;
  fullDescription?: string | null;
  keywords?: string | string[] | null;
  category?: string | null;
  areas?: string[] | null;
  counties?: string[] | null;
  groups?: string[] | null;
  city?: string | null;
  /** What the program offers, its subcategory, and the life events it serves. */
  services?: string | null;
}

export interface SearchConfig {
  synonyms?: Record<string, string[] | string>;
  best_bets?: Record<string, string[] | string>;
  query_rewrites?: Record<string, string>;
}

export interface SearchResult<T extends ProgramLike> {
  results: T[];
  stage: string;
  rewritten: string | null;
  county: string | null;
  /** Every county the query resolved to; regions such as "east bay" give several. */
  counties: string[];
  /** Categories the query asks about, from INTENTS. */
  intents: string[];
  /** No document contains all of the user's actual words — present as "closest matches". */
  lowConfidence: boolean;
  /** Ids promoted by a validated best-bet pin, in pin order. */
  pinned: string[];
  total: number;
  /** best_bets entries pointing at programs that no longer exist. */
  deadBets: string[];
  /** Stemmed query terms each result matched, for highlighting. */
  matched: Record<string, string[]>;
}

export const FIELD_BOOST = {
  name: 4,
  keywords: 2.5,
  category: 2,
  description: 1,
  services: 0.8,
  area: 1,
};
export const FUZZY = 0.2;
export const MAX_RESULTS = 50;

/**
 * Three tiers, not two. The corpus is 823 records but only ~359 are
 * assistance; recreation alone is 191 and retail 56. Without this, "food"
 * surfaces museums and "rent" surfaces EV rebates.
 */
const CORE_NEED = new Set([
  'food',
  'housing',
  'health',
  'utilities',
  'legal',
  'employment',
  'finance',
  'federal-benefits',
  'benefits-offices',
  'safety',
]);
const NEUTRAL = new Set([
  'education',
  'community',
  'transportation',
  'lgbtq',
  'technology',
  'library-resources',
  'equipment',
]);

/**
 * Off-domain categories are suppressed unless the query names that domain.
 * "i need food" must not return pet food — the word matches, the domain does
 * not — while "free pet food" still must.
 */
const OFF_DOMAIN: Record<string, RegExp> = {
  'pet-resources': /\b(pet|pets|dog|dogs|cat|cats|animal|puppy|kitten|vet|veterinary)\b/,
  recreation: /\b(park|parks|hike|hiking|camp|camping|museum|trail|recreation|visit)\b/,
  retail: /\b(discount|deal|deals|coupon|shopping|store|sale)\b/,
};

/**
 * What the person is asking about, read from their own words. Each intent
 * names the categories that answer it. A query can carry several ("cant pay
 * rent or food"). Matching runs on the normalised query, so "cant", "can't"
 * and "can not" are one form.
 */
const INTENTS: Array<{ re: RegExp; categories: string[] }> = [
  {
    re: /\b(food|hungry|hunger|meal|meals|grocer\w*|pantry|pantries|calfresh|snap|ebt|wic|formula|lunch|dinner|breakfast|eat)\b/,
    categories: ['food', 'benefits-offices', 'federal-benefits'],
  },
  {
    re: /\b(rent|rental|evict\w*|landlord|tenant\w*|shelter|homeless\w*|unhoused|sleep|housing|house|apartment|section 8|motel|deposit)\b/,
    categories: ['housing', 'legal', 'safety'],
  },
  {
    re: /\b(doctor|clinic\w*|medical|medic\w*|health|hospital|dent\w*|teeth|tooth|insurance|uninsured|prescription\w*|medicine|pharmacy|therap\w*|counsel\w*|mental|depress\w*|anxiety|suicid\w*|addiction|rehab|sober|pregnan\w*|vision|glasses|hearing|medi cal|medi-cal|medicare|medicaid|covered california)\b/,
    categories: ['health', 'benefits-offices', 'federal-benefits'],
  },
  {
    re: /\b(bill|bills|pge|pg e|electric\w*|power|gas|water|utilit\w*|energy|heating|internet|wifi|broadband|phone|cell)\b/,
    categories: ['utilities', 'technology'],
  },
  {
    re: /\b(lawyer|attorney|legal|court|immigra\w*|visa|daca|asylum|citizenship|record|expunge\w*|ticket)\b/,
    categories: ['legal'],
  },
  {
    re: /\b(job|jobs|work|unemploy\w*|career|resume|hiring|employ\w*|training|laid off)\b/,
    categories: ['employment', 'education', 'finance'],
  },
  {
    re: /\b(childcare|child care|daycare|preschool|diaper\w*|baby|babies|infant|toddler|kids|children)\b/,
    categories: ['education', 'food', 'health', 'community'],
  },
  {
    re: /\b(domestic|abuse\w*|violence|assault|unsafe|stalk\w*|traffick\w*|rape)\b/,
    categories: ['safety', 'legal', 'health'],
  },
  {
    re: /\b(money|cash|tax|taxes|debt|loan|bank|savings|ssi|ssdi|social security|benefit\w*|calworks)\b/,
    categories: ['finance', 'federal-benefits', 'benefits-offices'],
  },
  {
    re: /\b(bus|bart|muni|clipper|transit|train|ferry|fare|ride|car|parking)\b/,
    categories: ['transportation'],
  },
];

/**
 * Who the person is. A match boosts programs whose `groups` include it; it
 * never filters, because statewide programs often omit groups.
 */
const GROUP_TERMS: Array<{ re: RegExp; group: string }> = [
  { re: /\b(senior|seniors|elder\w*|older adults?|aging|retire\w*)\b/, group: 'seniors' },
  { re: /\b(veteran\w*|vets?|military)\b/, group: 'veterans' },
  { re: /\b(disab\w*|wheelchair|blind|deaf)\b/, group: 'disability' },
  { re: /\b(youth|teen\w*|young adults?)\b/, group: 'youth' },
  { re: /\b(student\w*|college)\b/, group: 'college-students' },
  { re: /\b(famil\w*|kids|children|parent\w*|single mom|single dad)\b/, group: 'families' },
  { re: /\b(immigrant\w*|undocumented)\b/, group: 'immigrants' },
  { re: /\b(homeless|unhoused)\b/, group: 'unhoused' },
  { re: /\b(pregnan\w*|expecting)\b/, group: 'pregnant' },
  { re: /\b(lgbt\w*|queer|trans|transgender|gay|lesbian)\b/, group: 'lgbtq' },
  { re: /\b(low income|income eligible|poor)\b/, group: 'income-eligible' },
];

/**
 * County names and the shorthand people use. City names come from the
 * caller's countyOf resolver. Regions map to several counties.
 */
const COUNTY_ALIASES: Array<[string, string[]]> = [
  ['san francisco county', ['san-francisco']],
  ['san francisco', ['san-francisco']],
  ['san fran', ['san-francisco']],
  ['sf', ['san-francisco']],
  ['alameda county', ['alameda']],
  ['contra costa county', ['contra-costa']],
  ['contra costa', ['contra-costa']],
  ['marin county', ['marin']],
  ['marin', ['marin']],
  ['napa county', ['napa']],
  ['san mateo county', ['san-mateo']],
  ['santa clara county', ['santa-clara']],
  ['solano county', ['solano']],
  ['solano', ['solano']],
  ['sonoma county', ['sonoma']],
  ['sonoma', ['sonoma']],
  ['east bay', ['alameda', 'contra-costa']],
  ['south bay', ['santa-clara']],
  ['silicon valley', ['santa-clara']],
  ['the peninsula', ['san-mateo']],
  ['peninsula', ['san-mateo']],
  ['north bay', ['marin', 'sonoma', 'napa', 'solano']],
];

const escapeRe = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Find a county alias in the query; return its counties and the text it matched. */
function findCountyAlias(norm: string): { counties: string[]; match: string } | null {
  for (const [alias, counties] of COUNTY_ALIASES) {
    if (new RegExp(`\\b${escapeRe(alias)}\\b`).test(norm)) return { counties, match: alias };
  }
  return null;
}

const OFF_DOMAIN_FACTOR = 0.3;
const INTENT_BOOST = 2.2;
const GROUP_BOOST = 1.5;

export const STOP = new Set([
  'i',
  'me',
  'my',
  'a',
  'an',
  'the',
  'is',
  'are',
  'to',
  'for',
  'of',
  'in',
  'on',
  'need',
  'want',
  'get',
  'find',
  'looking',
  'help',
  'please',
  'near',
  'some',
  'any',
  'im',
  'am',
  'and',
  'with',
  'how',
  'do',
  'can',
  'where',
  'near',
  'nearby',
  'around',
  'tonight',
  'today',
  'now',
  'asap',
  'urgent',
  'getting',
  'got',
  'someone',
  'something',
  'what',
  'who',
  'there',
  'place',
  'places',
  'or',
  'at',
  'this',
  'that',
  'it',
  'be',
  'have',
  'has',
]);

/**
 * Words that describe the kind of answer rather than the need. They still
 * rank, but a program does not have to contain them. "help paying rent"
 * previously required "paying", matched almost nothing, fell to the loose
 * stage, and ranked Medicare Savings Programs second. "cash assistance"
 * returned one result for the same reason.
 */
const SOFT = new Set([
  'assistance',
  'assist',
  'support',
  'service',
  'services',
  'program',
  'programs',
  'resource',
  'resources',
  'free',
  'low',
  'cost',
  'cheap',
  'affordable',
  'pay',
  'paying',
  'afford',
  'cover',
  'aid',
  'options',
  'info',
  'information',
]);

/**
 * "cant pay rent", "can't pay rent" and "CAN NOT PAY RENT" must resolve to one
 * key. This also strips the characters Fuse treated as query operators, where
 * a leading "!" turned a search into a 777-result negation.
 */
/**
 * "PG&E" and "AT&T" are single words to the people typing them. The default
 * tokenizer split "PG&E" into "pg" and "e", so "pge" matched nothing and the
 * PG&E programs ranked below EV rebates.
 */
const AMP_ACRONYM = /\b([a-z]{1,3})\s*&\s*([a-z]{1,3})\b/gi;

export function tokenize(text: string): string[] {
  return String(text || '')
    .replace(AMP_ACRONYM, '$1$2')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

export function normalize(q: string): string {
  return String(q || '')
    .toLowerCase()
    .replace(/[‘’']/g, '')
    .replace(AMP_ACRONYM, '$1$2')
    .replace(/&/g, ' and ')
    .replace(/\bcan ?not\b/g, 'cant')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Conservative English stemmer, applied to the index and to queries alike.
 *
 * Plural folding alone missed the forms people type when they are in
 * trouble: "evicted" never met "eviction", "dentist" never met "dental", and
 * "depressed" never met "depression", so each returned nothing. Suffixes are
 * stripped only when a stem of at least four letters remains, which keeps
 * short, distinctive words ("bus", "gas", "wic", "snap") intact.
 */
const SUFFIXES = [
  'ations',
  'ation',
  'itions',
  'ition',
  'ions',
  'ion',
  'ments',
  'ment',
  'ingly',
  'ings',
  'ing',
  'ists',
  'ist',
  'ally',
  'ers',
  'er',
  'ed',
  'al',
  'ly',
  'es',
  's',
];

export function stem(term: string): string {
  let t = term.toLowerCase();
  if (t.length <= 4 || /\d/.test(t)) return t;
  if (t.endsWith('ies')) return `${t.slice(0, -3)}y`;
  if (t.endsWith('ss')) return t;
  for (const suf of SUFFIXES) {
    if (t.endsWith(suf) && t.length - suf.length >= 4) {
      t = t.slice(0, -suf.length);
      break;
    }
  }
  // "evict" / "evicte", "housing" / "hous": fold a trailing e so both sides agree.
  if (t.length > 4 && t.endsWith('e')) t = t.slice(0, -1);
  return t;
}

function processTerm(term: string): string | null {
  const t = term.toLowerCase();
  if (t.length < 2) return null;
  return stem(t);
}

export function buildIndex<T extends ProgramLike>(programs: T[]): MiniSearch {
  const mini = new MiniSearch({
    idField: 'id',
    fields: ['name', 'keywords', 'description', 'category', 'services', 'area'],
    storeFields: ['id'],
    searchOptions: { boost: FIELD_BOOST, prefix: true, fuzzy: FUZZY },
    tokenize,
    processTerm,
  });

  mini.addAll(
    programs.map((p) => ({
      id: p.id,
      name: p.name || '',
      keywords: Array.isArray(p.keywords) ? p.keywords.join(' ') : p.keywords || '',
      description: [p.description, p.fullDescription].filter(Boolean).join(' '),
      category: p.category || '',
      services: p.services || '',
      area: [(p.areas || []).join(' '), p.city || ''].join(' '),
    }))
  );

  return mini;
}

export interface SearcherOptions {
  /**
   * Resolve a normalised query to a county slug, e.g. "oakland" -> "alameda".
   * Returning `{ county, match }` lets the searcher drop the place name from
   * the words it must match; a bare slug still filters but leaves the text.
   */
  countyOf?: (normalizedQuery: string) => string | { county: string; match: string } | null;
}

export function makeSearcher<T extends ProgramLike>(
  programs: T[],
  config: SearchConfig = {},
  { countyOf }: SearcherOptions = {}
) {
  const mini = buildIndex(programs);
  const byId = new Map(programs.map((p) => [p.id, p]));

  // Validate best bets up front. 33 of 86 pins pointed at programs that no
  // longer exist, and a dead pin silently promotes the wrong program — the
  // reason "pge bill help" led with Medical Baseline Allowance.
  const bestBets = new Map<string, string[]>();
  const deadBets: string[] = [];
  for (const [q, raw] of Object.entries(config.best_bets || {})) {
    const ids = Array.isArray(raw) ? raw : [raw];
    const live = ids.filter((id) => {
      if (byId.has(id)) return true;
      deadBets.push(`${q} -> ${id}`);
      return false;
    });
    // A repeated id would render the same card twice and cost a result slot.
    if (live.length) bestBets.set(normalize(q), [...new Set(live)]);
  }

  const rewrites = new Map(
    Object.entries(config.query_rewrites || {}).map(([k, v]) => [normalize(k), v])
  );
  const synonyms = new Map(
    Object.entries(config.synonyms || {}).map(([k, v]) => [
      normalize(k),
      (Array.isArray(v) ? v : [v]).map(normalize),
    ])
  );

  /**
   * Draws on BOTH the rewritten query and the user's own words. A rewrite
   * narrows intent for ranking but must not discard the original wording for
   * recall — otherwise "can't pay rent" -> "rental assistance" loses "rent",
   * and with it every eviction-defense program.
   */
  function expand(effective: string, original: string) {
    const terms = effective.split(' ').filter((t) => t && !STOP.has(t));
    const extra = new Set<string>();
    for (const src of new Set([effective, original])) {
      synonyms.get(src)?.forEach((s) => extra.add(s));
      for (const t of src.split(' ')) {
        if (t && !STOP.has(t)) synonyms.get(t)?.forEach((s) => extra.add(s));
      }
    }
    terms.forEach((t) => extra.delete(t));
    return { terms, extra: [...extra] };
  }

  return function search(
    rawQuery: string,
    opts: { limit?: number; county?: string } = {}
  ): SearchResult<T> {
    const limit = opts.limit || MAX_RESULTS;
    const norm = normalize(rawQuery);
    const empty = (stage: string): SearchResult<T> => ({
      results: [],
      stage,
      rewritten: null,
      county: null,
      counties: [],
      intents: [],
      lowConfidence: false,
      pinned: [],
      total: 0,
      deadBets,
      matched: {},
    });
    if (!norm) return empty('empty');

    // Location is a facet, not free text. Resolve it first and remove the
    // place name from the words that must match: "food bank oakland" used to
    // demand "oakland" in the program text, so it fell to the loose stage.
    let counties: string[] = opts.county ? [opts.county] : [];
    let text = norm;
    if (!counties.length) {
      const alias = findCountyAlias(norm);
      const viaCity = countyOf ? countyOf(norm) : null;
      if (alias) {
        counties = alias.counties;
        text = norm.replace(new RegExp(`\\b${escapeRe(alias.match)}\\b`), ' ');
      } else if (viaCity && typeof viaCity === 'object') {
        counties = [viaCity.county];
        text = norm.replace(new RegExp(`\\b${escapeRe(viaCity.match)}\\b`), ' ');
      } else if (typeof viaCity === 'string') {
        counties = [viaCity];
      }
      text = text
        .replace(/\b(in|near|around)\s*$/, '')
        .replace(/\s+/g, ' ')
        .trim();
    }

    const rewritten = rewrites.get(text) || rewrites.get(norm) || null;
    const effective = normalize(rewritten || text);
    const { terms, extra } = expand(effective, text);
    if (!terms.length) return { ...empty('stopwords-only'), counties, county: counties[0] || null };

    const intentCats = new Set<string>();
    const primaryCats = new Set<string>();
    for (const i of INTENTS) {
      if (i.re.test(norm) || i.re.test(effective)) {
        primaryCats.add(i.categories[0]);
        i.categories.forEach((c) => intentCats.add(c));
      }
    }
    // Naming a niche domain ("pet food", "museum pass") makes it the answer.
    for (const [cat, gate] of Object.entries(OFF_DOMAIN)) {
      if (gate.test(norm)) {
        primaryCats.add(cat);
        intentCats.add(cat);
      }
    }
    const groups = GROUP_TERMS.filter((g) => g.re.test(norm)).map((g) => g.group);
    const required = terms.filter((t) => !SOFT.has(t));
    const core = (required.length ? required : terms).join(' ');

    // Does ANY document contain all of the user's actual words? Score
    // magnitude cannot answer this: "need a lawyer" scores 20 and is right,
    // "hearing aids" scores 60 and is wrong because the corpus has no
    // hearing-aid program and "hearing" fuzzy-matched "heating".
    const exactEvidence = mini.search(core, {
      boost: FIELD_BOOST,
      combineWith: 'AND',
      prefix: false,
      fuzzy: false,
    }).length;

    // Strict first; loosen only if starved. The AND stages run on core terms
    // ONLY — synonyms broaden recall and must never become requirements.
    const stages = [
      {
        name: 'and-exact',
        gap: 0.15,
        o: { combineWith: 'AND' as const, prefix: false, fuzzy: false },
      },
      {
        name: 'and-fuzzy',
        gap: 0.15,
        o: { combineWith: 'AND' as const, prefix: true, fuzzy: FUZZY },
      },
      { name: 'or-syn', gap: 0.3, o: { combineWith: 'OR' as const, prefix: true, fuzzy: FUZZY } },
    ];

    // Fuzzy matching may fix a typo, but not turn one word into another.
    // "glasses" was one edit from "classes", so adult schools ranked first.
    // A fuzzy match must keep the query term's first letter.
    const queryStems = new Set(
      (required.length ? required : terms).concat(extra.flatMap((x) => x.split(' '))).map(stem)
    );
    const initials = new Set([...queryStems].map((t) => t[0]));
    type Hit = { id: string; score: number; terms?: string[] };
    const plausible = (h: Hit) => (h.terms || []).some((t) => initials.has(t[0]));

    let hits: Hit[] = [];
    let stage = 'none';
    let gap = 0.3;
    // The first AND stage that matched anything, even if it was too few to
    // stop on. Those programs contain every word the person typed.
    let strict: Hit[] = [];
    for (const s of stages) {
      const q = s.name === 'or-syn' ? [...terms, ...extra].join(' ') : core;
      hits = (mini.search(q, { boost: FIELD_BOOST, ...s.o }) as never as Hit[]).filter(plausible);
      stage = s.name;
      gap = s.gap;
      if (s.name !== 'or-syn' && !strict.length) strict = hits;
      if (hits.length >= 3) break;
    }

    // Falling back to OR widens recall, but a program that matched every word
    // must still lead. Without this, "calfresh online" put the main CalFresh
    // entry, boosted by its synonyms, above the program named CalFresh Online.
    if (stage === 'or-syn' && strict.length) {
      const lift = (hits[0]?.score || 0) + 1;
      const strictIds = new Set(strict.map((h) => h.id));
      const strictTop = strict[0].score || 1;
      hits = [
        ...strict.map((h) => ({ ...h, score: lift + (h.score / strictTop) * lift })),
        ...hits.filter((h) => !strictIds.has(h.id)),
      ];
    }

    // Synonyms always contribute, never merely as a fallback. A precise AND
    // match on the rewritten intent would otherwise never surface a related
    // answer, because the strict stage succeeded and the loose one never ran.
    // Related hits merge in BELOW core hits, at a discount: after, not instead.
    if (extra.length && stage !== 'or-syn' && hits.length) {
      const seen = new Set(hits.map((h) => h.id));
      const top = hits[0].score;
      const related = (
        mini.search(extra.join(' '), {
          boost: FIELD_BOOST,
          combineWith: 'OR',
          prefix: true,
          fuzzy: FUZZY,
        }) as never as Hit[]
      ).filter((h) => !seen.has(h.id) && plausible(h));
      const relTop = related.length ? related[0].score : 1;
      for (const h of related) hits.push({ ...h, score: (h.score / relTop) * top * 0.5 });
    }

    if (!hits.length)
      return { ...empty('no-match'), rewritten, counties, county: counties[0] || null };

    // Topic. Programs in a category the query asks about rise; recreation,
    // retail, and pet programs fall unless the query names their domain. This
    // applies to every query, not only ones that look like a request for help:
    // "seniors" previously led with a dog rescue and a pharmacy discount day.
    for (const h of hits) {
      const doc = byId.get(h.id);
      const cat = doc?.category || '';
      // The first category an intent names is its answer; the rest are related.
      if (primaryCats.has(cat)) h.score *= INTENT_BOOST;
      else if (intentCats.has(cat)) h.score *= INTENT_BOOST * 0.55;
      else if (intentCats.size && !CORE_NEED.has(cat)) h.score *= 0.6;
      const gate = OFF_DOMAIN[cat];
      if (gate && !gate.test(norm))
        h.score *= intentCats.size ? OFF_DOMAIN_FACTOR * 0.6 : OFF_DOMAIN_FACTOR;
      if (groups.length && (doc?.groups || []).some((g) => groups.includes(g)))
        h.score *= GROUP_BOOST;
    }

    if (counties.length) {
      hits = hits.filter((h) => {
        const c = byId.get(h.id)?.counties || [];
        return c.includes('all') || c.some((x) => counties.includes(x));
      });
      for (const h of hits) {
        if ((byId.get(h.id)?.counties || []).some((x) => counties.includes(x))) h.score *= 1.25;
      }
    }
    const county = counties[0] || null;
    const intents = [...intentCats];
    if (!hits.length)
      return { ...empty('no-match-in-county'), rewritten, county, counties, intents };

    hits.sort((a, b) => b.score - a.score);

    // Tail trim, stage-dependent: AND results matched every term so keep them;
    // OR results carry a long noise tail so cut harder. This is what kills
    // "too broad" without touching typo tolerance.
    const top = hits[0].score;
    const kept = hits.filter((h) => h.score >= top * gap);

    // A pin is a curated answer, but never one from the wrong county.
    const pinned = (
      bestBets.get(norm) ||
      bestBets.get(text) ||
      bestBets.get(effective) ||
      []
    ).filter((id) => {
      const c = byId.get(id)?.counties || [];
      return (
        byId.has(id) &&
        (!counties.length || c.includes('all') || c.some((x) => counties.includes(x)))
      );
    });
    const rest = kept.map((h) => h.id).filter((id) => !pinned.includes(id));
    const ordered = [...pinned, ...rest].slice(0, limit);
    const termsById = new Map(hits.map((h) => [h.id, h.terms || []]));
    const matched: Record<string, string[]> = {};
    for (const id of ordered) matched[id] = termsById.get(id) || [];

    return {
      results: ordered.map((id) => byId.get(id)!).filter(Boolean),
      stage,
      rewritten,
      county,
      counties,
      intents,
      lowConfidence: exactEvidence === 0,
      pinned,
      total: ordered.length,
      deadBets,
      matched,
    };
  };
}
