/**
 * What a query is about, as opposed to which words it contains.
 *
 * WHY THIS EXISTS: the precision floor in corpus.mjs counts matching words, and
 * the words are often right while the topic is wrong. "I need a shelter
 * tonight" matched animal shelters, "I am homeless" ranked Pets of the
 * Homeless first, "WIC" ranked a science museum that takes WIC cards for
 * discounted admission, and "rent help" ranked a state park that rents boats.
 * Each of those entries does contain the word. None of them answers the
 * question. A topic lexicon fixes that without changing which entries match.
 *
 * Everything here is pure and data-only, so tests can pin it directly.
 */

/**
 * Needs topics: the query words that name one, and the categories that answer
 * it. A query can name several topics; an entry fits when any of its
 * categories (primary or secondary) is one of theirs.
 */
export const TOPICS = [
  {
    name: 'housing',
    words:
      /^(shelters?|homeless(ness)?|unhoused|unsheltered|rent|rents|rental|evict(ed|ion|ions)?|housing|tenants?|motel|encampment|landlord|apartment|warming|parking)$/,
    categories: ['housing'],
  },
  {
    name: 'food',
    words:
      /^(food|foods|hungry|hunger|meals?|groceries|grocery|grocer|pantry|pantries|calfresh|snap|ebt|wic|lunch|dinner|breakfast)$/,
    categories: ['food'],
  },
  {
    name: 'health',
    words:
      /^(health|medical|clinics?|doctors?|dental|dentist|teeth|prescriptions?|medications?|medicine|medi|mental|therapy|counseling|detox|substance|addiction|recovery|rehab|hospital|vision|glasses|insurance)$/,
    categories: ['health', 'benefits-offices'],
  },
  {
    name: 'legal',
    words:
      /^(lawyers?|attorneys?|legal|court|expungement|expunge|immigration|immigrant|undocumented|daca|citizenship|asylum|evict(ed|ion|ions)?|tenants?)$/,
    categories: ['legal'],
  },
  {
    name: 'utilities',
    words: /^(pge|pg|utility|utilities|electric|electricity|gas|water|energy|heating|bill|bills)$/,
    categories: ['utilities'],
  },
  {
    name: 'technology',
    words: /^(internet|wifi|broadband|phone|phones|laptop|computer|lifeline)$/,
    categories: ['technology', 'library-resources'],
  },
  {
    name: 'transportation',
    words: /^(transit|bus|bart|muni|clipper|fare|fares|ride|rides|paratransit|train)$/,
    categories: ['transportation'],
  },
  {
    name: 'employment',
    words: /^(jobs?|work|employment|training|career|careers|resume|hiring|unemployment)$/,
    categories: ['employment'],
  },
  {
    name: 'childcare',
    words: /^(childcare|daycare|preschool|diapers?|infant|infants|baby|babies)$/,
    categories: ['education', 'food', 'health', 'community'],
  },
  {
    name: 'money',
    words: /^(tax|taxes|cash|money|income|eitc|ssi|disability|benefits)$/,
    categories: ['finance', 'federal-benefits', 'benefits-offices'],
  },
  {
    name: 'documents',
    words: /^(id|ids|identification|license|birth|certificate|documents?|passport)$/,
    categories: ['transportation', 'legal', 'benefits-offices'],
  },
  {
    // Day-to-day needs of people without a home: drop-in centers answer these.
    name: 'basics',
    words:
      /^(showers?|laundry|hygiene|restrooms?|bathrooms?|toilets?|charging|charger|charge|storage|lockers?|mail|belongings)$/,
    categories: ['community', 'housing'],
  },
  {
    name: 'safety',
    words: /^(domestic|violence|abuse|abused|assault|unsafe|trafficking|stalking)$/,
    categories: ['safety', 'legal'],
  },
];

/**
 * Categories that answer leisure questions. On a needs query (one that names a
 * topic above) they sink below everything else, unless the query also names
 * leisure itself: "free museum days for families" still finds museums.
 */
const LEISURE = {
  categories: ['pet-resources', 'museum admission', 'recreation', 'retail'],
  words:
    /^(pets?|dogs?|cats?|animals?|vets?|veterinar\w*|museums?|parks?|zoo|aquarium|recreation|camping|hiking|shopping|stores?|discounts?|admission|fun|activities)$/,
};

/**
 * Animal charities filed under "community" (a humane society's donation drive,
 * a cat rescue) are pet programs in everything but category. An animal shelter
 * is the one kind of shelter that is never the answer to "I need a shelter".
 */
const ANIMAL_TITLE =
  /\b(humane|spca|animals?|pets?|cats?|dogs?|kittens?|pupp(y|ies)|veterinar\w*|nine lives)\b/i;
function isAnimalRow(row) {
  return ANIMAL_TITLE.test(String(row?.title || ''));
}

/**
 * On a housing query, pet and health entries sink as well. A health program
 * often mentions people who are homeless, and an animal shelter is a shelter,
 * but neither is a place to sleep tonight. Naming the topic lifts this, so
 * "medical respite for homeless people" still ranks health programs.
 */
const OFF_TOPIC_FOR_HOUSING = [
  { category: 'pet-resources', unless: LEISURE.words },
  { category: 'health', unless: TOPICS.find((t) => t.name === 'health').words },
];

/**
 * On a basic-needs query, utility programs sink: "storage for belongings"
 * matched battery storage rebates, which share only the word.
 */
const OFF_TOPIC_FOR_BASICS = [
  { category: 'utilities', unless: TOPICS.find((t) => t.name === 'utilities').words },
];

/**
 * Ordinance sections that only frame a chapter: its purpose, its definitions,
 * its title. They contain every word of the chapter's subject and answer
 * nothing, so they sink unless the person asks what a term means.
 */
// Each part consumes characters the next cannot, so a long run of spaces or
// dots cannot make the match backtrack. Titles are also cut to 200 characters.
const BOILERPLATE_TITLE =
  /^(?:(?:sec(?:tion)?\.? ?)?\d+(?:[.-][\da-z]+)*[.:]?[ -]*)?(?:purpose|intent|findings|(?:specific |general )?definitions|technical terminology|(?:short )?title|scope|applicability|severability|authority)\b/i;
const isBoilerplateTitle = (title) =>
  BOILERPLATE_TITLE.test(
    String(title || '')
      .slice(0, 200)
      .replace(/\s+/g, ' ')
      .trim()
  );
const DEFINITION_WORDS = /^(definitions?|defined|define|means?|meaning|purpose|intent)$/;

/**
 * Populations some programs serve exclusively, and the words that name them.
 * Used only to order on-topic results; nothing is filtered out.
 */
const POPULATIONS = [
  ['youth', /^(youth|young|teens?|teenagers?|kids?|minors?|children|child|tay|students?)$/],
  ['veterans', /^(veterans?|vets?|military)$/],
  ['seniors', /^(seniors?|senior|elders?|elderly|older|aging|retirees?|homebound)$/],
];

/** Groups that mean a program is open to the public at large. */
const GENERAL_GROUPS = ['everyone', 'income-eligible', 'families'];

/**
 * Words that mean the person is asking about a rule. Without one of these,
 * ordinance and state-law sections rank after programs in search_resources:
 * "help paying rent" in Daly City should not open with an ordinance's
 * definitions section. find_local_code is the tool for rules.
 */
const LAW_WORDS =
  /^(laws?|legal|illegal|allowed|ordinances?|codes?|rules?|rights|permits?|ban|banned|regulations?|tenants?|landlords?|evict(ed|ion|ions)?)$/;

/**
 * Colloquial phrasings, rewritten into the words the directory uses. Applied
 * to the query before search, so both candidate selection and the precision
 * floor see the rewrite. Kept short on purpose: each line fixed a query that
 * returned nothing useful in the audit.
 */
const REWRITES = [
  [/\bclean(ing)?\s+(up\s+)?((my|a|your)\s+)?(criminal\s+)?record\b/gi, 'expungement'],
  [/\bcriminal\s+record\b/gi, 'expungement'],
  [/\b(detox|rehab)\b/gi, '$1 substance use treatment'],
  [/\bliving\s+in\s+(my|a)\s+(car|van|rv|vehicle)\b/gi, 'safe parking homeless'],
  [/\bnowhere\s+to\s+(sleep|stay|go)\b/gi, 'shelter homeless'],
  [/\bkicked\s+out\b/gi, 'eviction homeless'],
  [/\b(pg\s*&\s*e|pge)\b/gi, 'pg e'],
];

/**
 * A plural reduced to a stem that still prefix-matches the singular.
 *
 * WHY: the index has no stemming and matches each query word as a prefix, so
 * "prescriptions" could never find an entry that says "prescription", and
 * "free prescriptions" returned two results. A stem is a prefix of both forms:
 * "prescription" finds "prescriptions", "famil" finds "family" and "families".
 * Words under five letters are left alone ("bus", "kids", "days").
 */
export function stem(word) {
  const w = String(word || '').toLowerCase();
  if (w.length < 5 || !/^[a-z]+$/.test(w)) return w;
  if (/ies$/.test(w)) return w.slice(0, -3);
  if (/(ss|x|ch|sh)es$/.test(w)) return w.slice(0, -2);
  if (/ss$|us$|is$/.test(w)) return w;
  if (/s$/.test(w)) return w.slice(0, -1);
  return w;
}

/** The query as the directory would phrase it. Identity when nothing applies. */
export function rewriteQuery(query) {
  let q = String(query || '');
  for (const [re, to] of REWRITES) q = q.replace(re, to);
  return q.replace(/[A-Za-z]+/g, (w) => {
    const s = stem(w);
    return s === w.toLowerCase() ? w : s;
  });
}

function tokens(query) {
  return [
    ...new Set(
      String(query || '')
        .toLowerCase()
        .match(/[a-z0-9]+/g) || []
    ),
  ];
}

/**
 * True when a word, or a word it could be the stem of, matches `re`. The topic
 * lists are written in whole words; the query reaching them has been stemmed.
 */
function wordIs(re, w) {
  return [w, `${w}s`, `${w}es`, `${w}ies`, `${w}y`].some((f) => re.test(f));
}

/** The needs topics a query names, by name. */
export function queryTopics(query) {
  const t = tokens(query);
  return TOPICS.filter((topic) => t.some((w) => wordIs(topic.words, w))).map((x) => x.name);
}

/** True when a query is about housing, shelter, rent, or homelessness. */
export function isHousingQuery(query) {
  return queryTopics(query).includes('housing');
}

/** True when a query asks about a rule rather than for help. */
export function isLawQuery(query) {
  return tokens(query).some((w) => wordIs(LAW_WORDS, w));
}

/** Every category a row belongs to, lowercase, primary first. */
export function rowCategories(row) {
  const meta = row?.meta && typeof row.meta === 'object' ? row.meta : {};
  const all = [row?.category, ...(Array.isArray(meta.categories) ? meta.categories : [])];
  return [...new Set(all.filter(Boolean).map((c) => String(c).toLowerCase()))];
}

/** True when a row belongs to `category`, as its primary or a secondary category. */
export function inCategory(row, category) {
  return rowCategories(row).includes(String(category || '').toLowerCase());
}

/**
 * How well a row fits what the query is about: +1 on topic, -1 off topic,
 * 0 when the query names no topic or the row is neither. A sort key, applied
 * after the count of matched words, so it only reorders entries that matched
 * the same number of the person's words.
 *
 * Ordinances and state law sink on any query that does not ask about a rule,
 * whether or not it names a topic. Pass `lawScoped` when the caller already
 * restricted the search to law, so the rule does not apply to find_local_code.
 */
export function intentRank(row, query, { lawScoped = false } = {}) {
  const isLaw = row?.type === 'muni_code' || row?.type === 'ca_code';
  if (isLaw && !lawScoped && !isLawQuery(query)) return -1;
  if (
    isLaw &&
    isBoilerplateTitle(row?.title) &&
    !tokens(query).some((w) => wordIs(DEFINITION_WORDS, w))
  ) {
    return -1;
  }
  const topics = queryTopics(query);
  if (topics.length === 0) return 0;

  const t = tokens(query);
  const cats = rowCategories(row);
  const named = (re) => t.some((w) => wordIs(re, w));
  // Museum venues and programs carry the "Museum Admission" category.
  const leisure =
    cats.some((c) => LEISURE.categories.includes(c)) ||
    String(row?.type || '').startsWith('museum') ||
    isAnimalRow(row);
  if (leisure && !named(LEISURE.words)) return -1;
  if (topics.includes('housing')) {
    if (isAnimalRow(row) && !named(LEISURE.words)) return -1;
    for (const { category, unless } of OFF_TOPIC_FOR_HOUSING) {
      if (cats.includes(category) && !named(unless)) return -1;
    }
  }
  if (topics.includes('basics') && !topics.includes('utilities')) {
    for (const { category, unless } of OFF_TOPIC_FOR_BASICS) {
      if (cats.includes(category) && !named(unless)) return -1;
    }
  }
  const wanted = new Set(
    TOPICS.filter((x) => topics.includes(x.name)).flatMap((x) => x.categories)
  );
  if (!cats.some((c) => wanted.has(c))) return 0;
  // A program only for one population ranks after the general ones unless the
  // person names that population: "I am homeless" in Hayward opens with the
  // county's access points, not a shelter for ages 18 to 24.
  const groups = Array.isArray(row?.meta?.groups) ? row.meta.groups : [];
  const general = groups.some((g) => GENERAL_GROUPS.includes(g));
  for (const [group, re] of POPULATIONS) {
    if (!general && groups.includes(group) && !named(re)) return 0.5;
  }
  return 1;
}
