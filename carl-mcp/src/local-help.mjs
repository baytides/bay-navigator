/**
 * County-level urgent help: the mental health crisis team, and the way into
 * shelter or Coordinated Entry, for the county a city belongs to.
 *
 * WHY: "I need a shelter tonight in Daly City" is a question with one right
 * first answer, the county's shelter access point, and a ranked search cannot
 * be trusted to put it first. get_emergency_help also promised "Bay Area county
 * crisis teams" while the published feed held only domestic violence lines.
 * Both lists are small, change rarely, and are hand-checked against official
 * county pages, so they ship with the server as data files. Each entry carries
 * its sources.
 */

import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ENTRY_POINTS = require('./data/housing-entry-points.json');
const CRISIS = require('./data/county-crisis.json');
const BAY_AREA_CITIES = require('./vendor/bay-area-cities.json');

export const COUNTIES = Object.keys(CRISIS.counties);

const ALIASES = {
  sf: 'San Francisco',
  's.f.': 'San Francisco',
  'the city': 'San Francisco',
  'east bay': 'Alameda County',
  'south bay': 'Santa Clara County',
  'silicon valley': 'Santa Clara County',
  'north bay': 'Marin County',
  'the peninsula': 'San Mateo County',
};

/**
 * The county a place belongs to, or null outside the nine counties.
 * Accepts "Daly City", "San Mateo County", "san mateo", or "SF".
 */
export function countyFor(place) {
  const raw = String(place || '').trim();
  if (!raw) return null;
  const norm = raw.toLowerCase().replace(/\s+/g, ' ');
  if (ALIASES[norm]) return ALIASES[norm];
  const bare = norm.replace(/ county$/, '');
  const county = COUNTIES.find((c) => c.toLowerCase().replace(/ county$/, '') === bare);
  // "San Mateo" names a city and a county in the same county, so either reading
  // gives the same answer here.
  if (county) return county;
  const city = Object.keys(BAY_AREA_CITIES).find((c) => c.toLowerCase() === norm);
  return city ? BAY_AREA_CITIES[city] : null;
}

/** The canonical city name a place names, when it names one. */
function cityName(place) {
  const norm = String(place || '')
    .trim()
    .toLowerCase();
  return Object.keys(BAY_AREA_CITIES).find((c) => c.toLowerCase() === norm) || null;
}

/**
 * The county's crisis team and shelter access point for a place, as data.
 * Without a place, every county's crisis team and no shelter entry (it only
 * makes sense for one county). An unknown place returns `covered: false`.
 */
export function localHelp(place) {
  if (!place) {
    return {
      place: null,
      county: null,
      covered: null,
      countyCrisis: COUNTIES.map((c) => ({ county: c, ...CRISIS.counties[c] })),
      housingHelp: null,
      checked: CRISIS.checked,
    };
  }
  const county = countyFor(place);
  if (!county) {
    return {
      place: String(place),
      county: null,
      covered: false,
      countyCrisis: [],
      housingHelp: null,
      checked: CRISIS.checked,
    };
  }
  const entry = ENTRY_POINTS.counties[county] || null;
  let housingHelp = null;
  if (entry) {
    const city = cityName(place);
    // San Mateo County splits shelter access by city. Name the right agency
    // first rather than leaving the person to read eight of them.
    const yours = city && entry.cities ? entry.cities[city] : null;
    const contacts = yours
      ? [
          ...entry.contacts.filter((c) => c.label === yours),
          ...entry.contacts.filter((c) => c.label !== yours),
        ]
      : entry.contacts;
    housingHelp = {
      name: entry.name,
      summary: entry.summary,
      forCity: yours ? { city, agency: yours } : undefined,
      contacts,
      sources: entry.sources,
      checked: ENTRY_POINTS.checked,
    };
    if (!housingHelp.forCity) delete housingHelp.forCity;
  }
  return {
    place: String(place),
    county,
    covered: true,
    countyCrisis: CRISIS.counties[county] ? [{ county, ...CRISIS.counties[county] }] : [],
    housingHelp,
    checked: CRISIS.checked,
  };
}

function contactLine(c) {
  const reach = [
    c.phone && `call ${c.phone}`,
    c.text,
    c.email && `email ${c.email}`,
    c.address && `at ${c.address}`,
  ]
    .filter(Boolean)
    .join(' · ');
  const extra = [c.hours, c.for && `for ${c.for}`].filter(Boolean).join(' · ');
  return `- **${c.label}**: ${reach || 'see source'}${extra ? `\n  _${extra}_` : ''}`;
}

/** Markdown for localHelp(). Empty string when there is nothing to add. */
export function renderLocalHelp(h) {
  const parts = [];
  if (h.covered === false) {
    parts.push(
      `"${h.place}" is not in the nine Bay Area counties Bay Navigator covers, so no county ` +
        `crisis team or shelter access point is listed. 988 and 2-1-1 work anywhere in California.`
    );
    return parts.join('\n\n');
  }
  if (h.housingHelp) {
    const hh = h.housingHelp;
    parts.push(
      [
        `## Shelter and housing help in ${h.county}`,
        `**${hh.name}.** ${hh.summary}`,
        hh.forCity
          ? `For ${hh.forCity.city}, start with **${hh.forCity.agency}**, listed first.`
          : null,
        ...hh.contacts.map(contactLine),
        'When these are closed, 2-1-1 (dial 211, 24/7) can help find shelter anywhere in the Bay Area.',
        `_Sources: ${hh.sources.join(', ')}. Checked ${hh.checked}._`,
      ]
        .filter(Boolean)
        .join('\n')
    );
  }
  if (h.countyCrisis.length) {
    parts.push(
      [
        h.county
          ? `## Mental health crisis team in ${h.county}`
          : '## County mental health crisis teams',
        ...h.countyCrisis.map((c) =>
          [
            `**${c.county}: ${c.name}**`,
            ...c.contacts.map(contactLine),
            c.note ? `  ${c.note}` : null,
            `  _Source: ${c.sources[0]}_`,
          ]
            .filter(Boolean)
            .join('\n')
        ),
        `_Checked ${h.checked}. 988 works in every county._`,
      ].join('\n')
    );
  }
  return parts.join('\n\n');
}
