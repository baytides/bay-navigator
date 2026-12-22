/**
 * Carl: Bay Navigator's community-resource assistant, as an MCP server.
 *
 * Carl used to be a self-hosted two-call LLM pipeline (Ollama on a GPU VM).
 * This server keeps Carl's knowledge and character while dropping the model:
 * the host chatbot brings its own intelligence, Carl brings the grounding.
 *
 * Design rules for the tool surface:
 *   - Few, sharp tools, each described by what it does rather than by orders to
 *     the host model. Both the Anthropic and OpenAI directories reject tool
 *     descriptions that try to steer the model; usage guidance lives in the
 *     server instructions instead.
 *   - Every result carries its source URL and corpus id, so the host model can
 *     cite and drill down rather than paraphrase from memory.
 *   - Every result is returned twice: Markdown `content` and JSON
 *     `structuredContent` that matches the tool's declared `outputSchema`.
 *   - No tool ever returns an empty answer; see guidance.noMatch().
 *   - Read-only, no accounts, no tracking. Tool arguments are never logged.
 */

import { createRequire } from 'node:module';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

import { listAll, search, getById, facets, getCorpus } from './corpus.mjs';
import {
  formatResults,
  formatDetail,
  formatRoster,
  toEntry,
  pageInfo,
  excerpt,
  readableBody,
} from './format.mjs';
import {
  noMatch,
  emergencyData,
  renderEmergency,
  renderEmergencyHead,
  HUMAN_FALLBACK,
} from './guidance.mjs';
import { transitData, transitDirections } from './transit.mjs';
import { conditionsData, renderConditions, sportsData, renderSports } from './conditions.mjs';
import { DATA_BASE, SITE_BASE } from './sources.mjs';
import { localHelp, renderLocalHelp } from './local-help.mjs';

const require = createRequire(import.meta.url);
const pkg = require('../package.json');

export const SERVER_NAME = 'carl';
export const SERVER_TITLE = 'Carl by Bay Navigator';
export const SERVER_VERSION = pkg.version;

/**
 * Deploy id stamped by scripts/deploy-azure.sh, so the deploy can confirm the
 * new build is the one answering. Absent in a checkout.
 */
const BUILD_ID = (() => {
  try {
    return require('./build-info.json').build || null;
  } catch {
    return null;
  }
})();
export const WEBSITE_URL = 'https://baynavigator.org';
export const SERVER_ICONS = [
  { src: `${WEBSITE_URL}/favicon.svg`, mimeType: 'image/svg+xml', sizes: ['any'] },
];

/**
 * Shown to hosts that surface server-level guidance to their model. OpenAI
 * reads the first 512 characters most reliably, so the routing rules come
 * first and the voice notes after.
 */
export const INSTRUCTIONS = `Carl searches Bay Navigator, a public directory of free and low-cost programs \
in the San Francisco Bay Area, plus California law and city ordinances. Use search_resources first for \
any Bay Area help question, with area set to the city or county. Use get_resource before explaining \
how to apply. Use find_local_code with a city for local rules. Use get_emergency_help, with the city, if someone may be \
unsafe or has nowhere to sleep tonight. Cite source links. When nothing matches, say so and suggest 2-1-1.

Programs close and phone numbers change, so answers should come from these tools rather than memory. \
Many people asking are in a hard moment: be warm and plain, and lead with the concrete next step, such \
as a phone number, an address, or what to bring. For an enumeration question ("which", "list all"), \
list_all_matching returns the complete set. Air quality, heat, and cold come from get_local_conditions.`;

/**
 * Every Carl tool reads a bounded, curated catalog and changes nothing.
 * openWorldHint is false because the tools reach Bay Navigator's own published
 * data, not the open web; OpenAI's guidelines define the hint that way.
 */
const READ_ONLY = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
};

// ------------------------------------------------------------ output shapes

const entrySchema = z
  .object({
    id: z.string(),
    type: z.string(),
    kind: z.string(),
    title: z.string(),
    category: z.string().optional(),
    area: z.string().optional(),
    city: z.string().optional(),
    summary: z.string().optional(),
    text: z.string().optional(),
    categories: z.array(z.string()).optional(),
    subcategory: z.string().optional(),
    phone: z.string().optional(),
    otherPhones: z.array(z.object({ label: z.string(), number: z.string() })).optional(),
    hours: z.string().optional(),
    lastVerified: z.string().optional(),
    email: z.string().optional(),
    address: z.string().optional(),
    agency: z.string().optional(),
    cost: z.string().optional(),
    howToApply: z.string().optional(),
    sourceUrl: z.string().optional(),
    pageUrl: z.string().optional(),
    textIncomplete: z.boolean().optional(),
  })
  .loose();

const pageShape = {
  query: z.string(),
  shown: z.number().int(),
  total: z.number().int(),
  totalIsLowerBound: z.boolean(),
  truncated: z.boolean(),
  results: z.array(entrySchema),
};

const facetList = z.array(z.object({ value: z.string(), count: z.number().int() }));

const contactSchema = z
  .object({
    name: z.string(),
    area: z.string().optional(),
    phone: z.string().optional(),
    text: z.string().optional(),
    chat: z.string().optional(),
    teenLine: z.string().optional(),
    description: z.string().optional(),
    available: z.string().optional(),
    languages: z.string().optional(),
  })
  .loose();

// ---------------------------------------------------------------- helpers

/**
 * A result whose text and structured forms come from the same data.
 * structuredContent must be a JSON object, never an array or a string.
 */
const ok = (text, structured) => ({
  content: [{ type: 'text', text }],
  structuredContent: structured,
});

const fail = (text) => ({ content: [{ type: 'text', text }], isError: true });

const FALLBACK_LINES = HUMAN_FALLBACK.map((l) => `- ${l}`).join('\n');

/**
 * Log a failure without its message. Error messages can echo input (an FTS
 * syntax error quotes the query, for one), and the privacy policy promises no
 * query text in logs, so only the error class and the code location are kept.
 */
function logFailure(log, tool, err) {
  const where = String(err?.stack || '')
    .split('\n')
    .slice(1, 4)
    .map((l) => l.trim())
    .join(' | ');
  log(`${tool} failed: ${err?.name || 'Error'}${err?.code ? ` ${err.code}` : ''} at ${where}`);
}

/** Bounded free text: long enough for any real question, short enough to cap abuse. */
const queryText = (description) => z.string().trim().min(1).max(200).describe(description);
const shortText = (description) => z.string().trim().max(100).optional().describe(description);

const pagePayload = (query, hits, bodyChars) => ({
  query,
  ...pageInfo(hits),
  results: hits.map((h) => toEntry(h, { bodyChars })),
});

/** An absolute URL for citation, which ChatGPT requires to be non-empty. */
const citeUrl = (row) => toEntry(row).pageUrl || row.url || WEBSITE_URL;

/** Text for an area filter that names somewhere outside the corpus. */
const areaNotCovered = (area) =>
  `Bay Navigator does not cover "${area}". It lists programs in the nine San Francisco Bay ` +
  `Area counties, plus statewide and national programs. list_filters shows every valid area. ` +
  `These services can help:\n${FALLBACK_LINES}`;

const ENTRY_TYPES = ['resource', 'muni_code', 'ca_code', 'museum_program', 'museum_venue'];

export function createCarlServer({ log = () => {} } = {}) {
  const server = new McpServer(
    {
      name: SERVER_NAME,
      title: SERVER_TITLE,
      version: SERVER_VERSION,
      websiteUrl: WEBSITE_URL,
      icons: SERVER_ICONS,
      description:
        'Free and low-cost Bay Area programs, benefits, and local rules from Bay Navigator.',
    },
    { capabilities: { tools: {} }, instructions: INSTRUCTIONS }
  );

  // ---------------------------------------------------------------- search
  server.registerTool(
    'search_resources',
    {
      title: 'Search Bay Area resources',
      description:
        "Searches Bay Navigator's directory of more than 800 free and low-cost programs, benefits, " +
        'and discounts in the San Francisco Bay Area: food, housing, health care, legal aid, transit, ' +
        'utilities, childcare, seniors, veterans, and immigration. The same index also holds ' +
        'California law, city ordinances, and museum free-admission rules. Returns a ranked page of ' +
        'entries with phone, address, cost, source link, and id, and states how many entries ' +
        'matched in total. Short keyword queries work best. An area filter keeps statewide and ' +
        'Bay-Area-wide programs, so a county search still includes CalFresh and Medi-Cal.',
      inputSchema: {
        query: queryText(
          'Keywords, for example "food bank", "rental assistance", "CalFresh", or "free museum days".'
        ),
        category: shortText(
          'Exact category, for example "food", "housing", or "health". list_filters lists valid values.'
        ),
        area: shortText(
          'A county ("Alameda County"), a city ("Oakland"), or shorthand ("SF", "East Bay"). A city ' +
            'resolves to its county.'
        ),
        limit: z
          .number()
          .int()
          .min(1)
          .max(25)
          .default(8)
          .describe('Maximum results on this page, 1 to 25. Default 8.'),
      },
      outputSchema: pageShape,
      annotations: { title: 'Search Bay Area resources', ...READ_ONLY },
    },
    async ({ query, category, area, limit }) => {
      try {
        const hits = await search(query, { category, area, limit });
        if (hits.unresolvedArea) {
          return ok(areaNotCovered(hits.unresolvedArea), pagePayload(query, hits, 300));
        }
        return ok(
          formatResults(hits, { query, bodyChars: 300, noMatch }),
          pagePayload(query, hits, 300)
        );
      } catch (err) {
        logFailure(log, 'search_resources', err);
        return fail(
          `Carl could not reach Bay Navigator's data. These services can help ` +
            `in the meantime:\n${FALLBACK_LINES}`
        );
      }
    }
  );

  // ------------------------------------------------------------- get detail
  server.registerTool(
    'get_resource',
    {
      title: 'Get full resource details',
      description:
        'Returns the complete record for one entry, using the id from a search_resources, ' +
        'list_all_matching, or find_local_code result: full description, what the program offers, ' +
        'how to get it, eligibility, phone and any other phone numbers, hours, email, address, ' +
        'cost, the date Bay Navigator last verified it, source link, and Bay Navigator page link.',
      inputSchema: {
        id: z
          .string()
          .trim()
          .min(1)
          .max(300)
          .describe('An id from an earlier result, for example "alameda-food-bank".'),
      },
      outputSchema: { found: z.boolean(), id: z.string(), entry: entrySchema.optional() },
      annotations: { title: 'Get full resource details', ...READ_ONLY },
    },
    async ({ id }) => {
      try {
        const row = await getById(id);
        if (!row) {
          return ok(
            `No entry has the id "${id}". Ids come from search_resources, list_all_matching, ` +
              `and find_local_code results.`,
            { found: false, id }
          );
        }
        return ok(formatDetail(row), { found: true, id, entry: toEntry(row) });
      } catch (err) {
        logFailure(log, 'get_resource', err);
        return fail(`Carl could not load "${id}". Try again shortly.`);
      }
    }
  );

  // --------------------------------------------------------- enumeration
  server.registerTool(
    'list_all_matching',
    {
      title: 'List every matching entry',
      description:
        'Returns every entry that matches a category, area, city, type, or keyword, one compact ' +
        'line each with its id, without ranking or truncation up to the max cap. Suited to ' +
        '"which", "list all", and "how many" questions, where a ranked page from ' +
        'search_resources would leave entries out. At least one filter is required.',
      inputSchema: {
        category: shortText('Exact category, for example "Museum Admission" or "food".'),
        area: shortText(
          'County, city, or shorthand. Statewide and Bay-Area-wide entries are included.'
        ),
        city: shortText(
          'City whose ordinances to list, for example "Oakland". Pair with type "muni_code".'
        ),
        type: z.enum(ENTRY_TYPES).optional().describe('Restrict to one kind of entry.'),
        contains: shortText(
          'Keep only entries whose title, text, or keywords contain this phrase, for example ' +
            '"museums for all".'
        ),
        max: z
          .number()
          .int()
          .min(1)
          .max(200)
          .default(100)
          .describe('Maximum rows, 1 to 200. Default 100. The response says when the cap was hit.'),
      },
      outputSchema: {
        total: z.number().int(),
        shown: z.number().int(),
        complete: z.boolean(),
        results: z.array(
          z
            .object({
              id: z.string(),
              title: z.string(),
              type: z.string(),
              area: z.string().optional(),
              city: z.string().optional(),
              summary: z.string().optional(),
            })
            .loose()
        ),
      },
      annotations: { title: 'List every matching entry', ...READ_ONLY },
    },
    async ({ category, area, city, type, contains, max }) => {
      if (!category && !area && !city && !type && !contains) {
        return fail(
          'list_all_matching needs at least one filter: category, area, city, type, or contains. ' +
            'list_filters shows the valid values.'
        );
      }
      try {
        const rows = await listAll({ category, area, city, type, contains, max });
        if (rows.unresolvedArea) {
          return ok(areaNotCovered(rows.unresolvedArea), {
            total: 0,
            shown: 0,
            complete: true,
            results: [],
          });
        }
        const total = rows.totalMatches ?? rows.length;
        return ok(
          formatRoster(rows, {
            query: contains || '',
            filters: { category, area, city, type },
            noMatch,
          }),
          {
            total,
            shown: rows.length,
            complete: total <= rows.length,
            results: rows.map((r) => {
              const e = { id: r.id, title: r.title, type: r.type };
              if (r.area) e.area = r.area;
              if (r.city) e.city = r.city;
              const gist = excerpt(readableBody(r), 110);
              if (gist) e.summary = gist;
              return e;
            }),
          }
        );
      } catch (err) {
        logFailure(log, 'list_all_matching', err);
        return fail(
          `Carl could not reach Bay Navigator's data. These services can help ` +
            `in the meantime:\n${FALLBACK_LINES}`
        );
      }
    }
  );

  // ----------------------------------------------------------- local codes
  server.registerTool(
    'find_local_code',
    {
      title: 'Look up a local ordinance or state law',
      description:
        'Searches the text of Bay Area city ordinances, or California state law when no city is ' +
        'given, for questions such as "is X allowed in <city>": noise, parking, pets, ADUs, ' +
        'short-term rentals, tenant rights, and permits. Rules differ between neighboring cities, ' +
        'so a local question needs the city. Returns matching sections with their text and a link ' +
        'to the official code. When a city is not covered, the response lists the cities that are.',
      inputSchema: {
        query: queryText(
          'The topic, for example "noise", "backyard chickens", or "overnight RV parking".'
        ),
        city: shortText(
          'City name, for example "San Jose" or "Oakland". list_filters lists covered cities.'
        ),
        limit: z
          .number()
          .int()
          .min(1)
          .max(15)
          .default(5)
          .describe('Maximum sections, 1 to 15. Default 5.'),
      },
      outputSchema: {
        ...pageShape,
        city: z.string().nullable(),
        cityCovered: z.boolean().nullable(),
        coveredCities: z.array(z.string()),
      },
      annotations: { title: 'Look up a local ordinance or state law', ...READ_ONLY },
    },
    async ({ query, city, limit }) => {
      try {
        const scope = city ? 'muni_code' : 'ca_code';
        const hits = await search(query, { city, type: scope, limit });
        const f = await facets();
        const covered = f.codeCities.map((c) => c.value);
        const cityCovered = city
          ? covered.some((c) => c.toLowerCase() === city.toLowerCase())
          : null;
        const payload = {
          ...pagePayload(query, hits, 900),
          city: city || null,
          cityCovered,
          coveredCities: covered,
        };

        if (hits.length === 0 && city) {
          return ok(
            cityCovered
              ? `Bay Navigator has ${city} ordinances indexed, but none matching "${query}". ` +
                  `Other wording may match, and ${city}'s full municipal code is published on the ` +
                  `city's website.`
              : `Bay Navigator does not have ${city}'s municipal code indexed. ${city} city hall ` +
                  `or 2-1-1 can answer local-rule questions.\n\n` +
                  `Cities with ordinance coverage: ${covered.join(', ') || 'none currently'}.`,
            payload
          );
        }
        if (hits.length === 0 && !city) {
          const stateCount = f.types.find((t) => t.value === 'ca_code')?.count || 0;
          return ok(
            stateCount === 0
              ? `California state law text is not indexed right now, so nothing matched "${query}". ` +
                  `The official codes are searchable at https://leginfo.legislature.ca.gov/faces/codes.xhtml. ` +
                  `For a city's own rules, pass the city; covered cities: ${covered.join(', ')}.`
              : noMatch(query),
            payload
          );
        }
        // Legal text is quoted, so give it more room than a program blurb.
        return ok(formatResults(hits, { query, bodyChars: 900, noMatch }), payload);
      } catch (err) {
        logFailure(log, 'find_local_code', err);
        return fail(
          `Carl could not search local codes. The city's own website publishes ` +
            `its municipal code.`
        );
      }
    }
  );

  // --------------------------------------------------------------- filters
  server.registerTool(
    'list_filters',
    {
      title: 'List valid filter values',
      description:
        'Lists the exact category, area, and ordinance-city values that the other Carl tools ' +
        'accept, with how many entries each has. Also a summary of what Bay Navigator covers.',
      inputSchema: {},
      outputSchema: {
        categories: facetList,
        areas: facetList,
        codeCities: facetList,
        types: facetList,
        source: z.string(),
      },
      annotations: { title: 'List valid filter values', ...READ_ONLY },
    },
    async () => {
      try {
        const f = await facets();
        const list = (rows) => rows.map((r) => `${r.value} (${r.count})`).join(', ');
        return ok(
          [
            '# Valid filter values',
            '',
            `**Categories** for \`category\`:`,
            list(f.categories),
            '',
            `**Areas** for \`area\`:`,
            list(f.areas),
            '',
            `**Cities with municipal-code coverage** for \`find_local_code.city\`:`,
            f.codeCities.length ? list(f.codeCities) : '_none currently indexed_',
            '',
            `**Entry types:** ${list(f.types)}`,
            '',
            `_Source: ${DATA_BASE}_`,
          ].join('\n'),
          { ...f, source: DATA_BASE }
        );
      } catch (err) {
        logFailure(log, 'list_filters', err);
        return fail(`Carl could not load filters. Try again shortly.`);
      }
    }
  );

  // ---------------------------------------------------------------- transit
  server.registerTool(
    'transit_directions',
    {
      title: 'Get public transit directions',
      description:
        'Builds public-transit directions links for a Bay Area trip: Apple Maps, Google Maps, and ' +
        'the regional 511 trip planner. Also names the discounted-fare programs for low-income ' +
        'riders, seniors, youth, and riders with disabilities. Builds links only; it does not ' +
        'look up live schedules.',
      inputSchema: {
        destination: z
          .string()
          .trim()
          .min(1)
          .max(200)
          .describe(
            'Where the rider is going, for example "SFO" or "1 Dr Carlton B Goodlett Pl, San Francisco".'
          ),
        origin: z
          .string()
          .trim()
          .max(200)
          .optional()
          .describe("Starting point. Omit to use the rider's current location in the maps app."),
      },
      outputSchema: {
        destination: z.string(),
        origin: z.string().nullable(),
        appleMapsUrl: z.string(),
        googleMapsUrl: z.string(),
        tripPlannerUrl: z.string(),
      },
      annotations: { title: 'Get public transit directions', ...READ_ONLY },
    },
    async ({ destination, origin }) =>
      ok(transitDirections({ destination, origin }), transitData({ destination, origin }))
  );

  // ------------------------------------------------------------- conditions
  server.registerTool(
    'get_local_conditions',
    {
      title: 'Get air quality and weather for a Bay Area city',
      description:
        'Returns current air quality (AQI) with plain-language guidance, current weather, and a ' +
        'three-day forecast for about 100 Bay Area cities. Flags dangerous heat and cold, when ' +
        'cooling or warming centers are likely open. Relevant to smoke and wildfire questions and ' +
        'to anyone who is unhoused, works outdoors, or has asthma or a heart or lung condition.',
      inputSchema: {
        city: z
          .string()
          .trim()
          .min(1)
          .max(100)
          .describe('Bay Area city name, for example "Oakland", "San Jose", or "Richmond".'),
      },
      outputSchema: {
        found: z.boolean(),
        query: z.string().optional(),
        coveredCities: z.array(z.string()).optional(),
        city: z.string().optional(),
        airQuality: z
          .object({ aqi: z.number().nullable(), label: z.string(), advice: z.string() })
          .nullable()
          .optional(),
        current: z
          .object({
            temperatureF: z.number().nullable(),
            description: z.string(),
            windMph: z.number().nullable(),
            humidity: z.number().nullable(),
          })
          .nullable()
          .optional(),
        forecast: z
          .array(
            z.object({
              date: z.string(),
              description: z.string(),
              lowF: z.number().nullable(),
              highF: z.number().nullable(),
              precipProbability: z.number().nullable(),
            })
          )
          .optional(),
        alert: z.enum(['heat', 'cold']).nullable().optional(),
        generated: z.string().nullable().optional(),
        source: z.string().optional(),
      },
      annotations: { title: 'Get air quality and weather', ...READ_ONLY },
    },
    async ({ city }) => {
      try {
        const d = await conditionsData(city);
        return ok(renderConditions(d), d);
      } catch (err) {
        logFailure(log, 'get_local_conditions', err);
        return fail(
          `Carl could not reach the air-quality or weather feed. AirNow ` +
            `(https://www.airnow.gov) has current readings, and 2-1-1 knows where to go for ` +
            `clean air, cooling, or warmth.`
        );
      }
    }
  );

  // ----------------------------------------------------------------- sports
  server.registerTool(
    'get_bay_area_sports',
    {
      title: 'Get Bay Area team records and schedules',
      description:
        'Returns records, standings, and the next and last game for Bay Area professional teams: ' +
        'Giants, Warriors, 49ers, Sharks, and Valkyries. Omit the team for all of them.',
      inputSchema: {
        team: shortText('Team name, for example "Warriors". Omit for every team.'),
      },
      outputSchema: {
        query: z.string().nullable(),
        covered: z.array(z.string()),
        teams: z.array(z.object({ name: z.string(), sport: z.string() }).loose()),
        generated: z.string().nullable(),
      },
      annotations: { title: 'Get Bay Area team records', ...READ_ONLY },
    },
    async ({ team }) => {
      try {
        const d = await sportsData(team);
        return ok(renderSports(d), d);
      } catch (err) {
        logFailure(log, 'get_bay_area_sports', err);
        return fail(`Carl could not reach the sports feed. Try again shortly.`);
      }
    }
  );

  // -------------------------------------------------------------- emergency
  const helpContact = z
    .object({
      label: z.string(),
      phone: z.string().optional(),
      text: z.string().optional(),
      email: z.string().optional(),
      address: z.string().optional(),
      hours: z.string().optional(),
      for: z.string().optional(),
    })
    .loose();
  server.registerTool(
    'get_emergency_help',
    {
      title: 'Get crisis, emergency, and shelter contacts',
      description:
        "Returns Bay Navigator's verified crisis and emergency contacts: 911, the 988 Suicide and " +
        'Crisis Lifeline, 2-1-1, national hotlines, Bay Area domestic violence and safety lines, ' +
        "and each county's own mental health crisis team. Given a city or county, it also returns " +
        "that county's emergency shelter and Coordinated Entry access point, with phone numbers, " +
        'addresses, and hours, and in San Mateo County the agency for that city. Relevant when ' +
        'someone mentions self-harm, abuse, being unsafe, or having nowhere to sleep tonight.',
      inputSchema: {
        area: shortText(
          'A city ("Daly City") or county ("San Mateo County"). Adds that county\'s shelter access ' +
            "point and crisis team. Omit for every county's crisis team."
        ),
      },
      outputSchema: {
        live: z.boolean(),
        national: z.array(contactSchema),
        bayArea: z.array(contactSchema),
        note: z.string().nullable(),
        updated: z.string().nullable(),
        source: z.string().optional(),
        place: z.string().nullable(),
        county: z.string().nullable(),
        covered: z.boolean().nullable(),
        countyCrisis: z.array(
          z
            .object({
              county: z.string(),
              name: z.string(),
              contacts: z.array(helpContact),
              note: z.string().optional(),
              sources: z.array(z.string()),
            })
            .loose()
        ),
        housingHelp: z
          .object({
            name: z.string(),
            summary: z.string(),
            forCity: z.object({ city: z.string(), agency: z.string() }).optional(),
            contacts: z.array(helpContact),
            sources: z.array(z.string()),
            checked: z.string(),
          })
          .nullable(),
      },
      annotations: { title: 'Get crisis, emergency, and shelter contacts', ...READ_ONLY },
    },
    async ({ area } = {}) => {
      const d = await emergencyData();
      const local = localHelp(area);
      const localData = { ...local };
      delete localData.checked;
      const localText = renderLocalHelp(local);
      // Shelter first when a place is named: that is the question being asked.
      const text = local.housingHelp
        ? [renderEmergencyHead(), localText, renderEmergency(d, { head: false })].join('\n\n')
        : [renderEmergency(d), localText].filter(Boolean).join('\n\n');
      return ok(text, { ...d, ...localData });
    }
  );

  // ------------------------------------------- search/fetch compatibility
  //
  // ChatGPT deep research and company knowledge only use tools named `search`
  // and `fetch` with this exact shape. They duplicate search_resources and
  // get_resource on purpose, with the compact output those features expect.
  server.registerTool(
    'search',
    {
      title: 'Search Bay Navigator (ids and links)',
      description:
        "Searches Bay Navigator's Bay Area programs, benefits, and local rules and returns only " +
        'the id, title, and citation URL of each match. This is the standard search tool used by ' +
        'research features; search_resources returns the same matches with contact details.',
      inputSchema: { query: queryText('Keywords, for example "food bank Oakland".') },
      outputSchema: {
        results: z.array(z.object({ id: z.string(), title: z.string(), url: z.string() })),
      },
      annotations: { title: 'Search Bay Navigator', ...READ_ONLY },
    },
    async ({ query }) => {
      try {
        const hits = await search(query, { limit: 10 });
        const results = hits.map((h) => ({ id: h.id, title: h.title, url: citeUrl(h) }));
        return ok(JSON.stringify({ results }), { results });
      } catch (err) {
        logFailure(log, 'search', err);
        return fail(`Carl could not reach Bay Navigator's data. Try again shortly.`);
      }
    }
  );

  server.registerTool(
    'fetch',
    {
      title: 'Fetch a Bay Navigator entry',
      description:
        'Returns the full text of one Bay Navigator entry by the id from a search result, with ' +
        'its title, citation URL, and contact details as metadata. This is the standard fetch ' +
        'tool used by research features.',
      inputSchema: {
        id: z.string().trim().min(1).max(300).describe('An id from a search result.'),
      },
      outputSchema: {
        id: z.string(),
        title: z.string(),
        text: z.string(),
        url: z.string(),
        metadata: z.record(z.string(), z.unknown()).optional(),
      },
      annotations: { title: 'Fetch a Bay Navigator entry', ...READ_ONLY },
    },
    async ({ id }) => {
      try {
        const row = await getById(id);
        if (!row) {
          return fail(`No entry has the id "${id}". Ids come from search results.`);
        }
        const metadata = toEntry(row);
        delete metadata.id;
        delete metadata.title;
        delete metadata.text;
        const doc = {
          id: row.id,
          title: row.title,
          text: formatDetail(row),
          url: citeUrl(row),
          metadata,
        };
        return ok(JSON.stringify(doc), doc);
      } catch (err) {
        logFailure(log, 'fetch', err);
        return fail(`Carl could not load "${id}". Try again shortly.`);
      }
    }
  );

  return server;
}

/** Warm the corpus so the first tool call is not slow. Failure is non-fatal. */
export async function warmUp({ log = () => {} } = {}) {
  try {
    await getCorpus({ log });
    return true;
  } catch (err) {
    log(`warm-up failed (will retry on first call): ${err.message}`);
    return false;
  }
}

/** Liveness and corpus summary for /health. Counts only, no query data. */
export async function healthReport() {
  const db = await getCorpus();
  const types = db
    .prepare('SELECT type, COUNT(*) AS n FROM resources GROUP BY type ORDER BY n DESC')
    .all();
  return {
    ok: true,
    name: SERVER_NAME,
    version: SERVER_VERSION,
    build: BUILD_ID,
    records: types.reduce((sum, t) => sum + t.n, 0),
    byType: Object.fromEntries(types.map((t) => [t.type, t.n])),
    site: SITE_BASE,
  };
}
