/**
 * What Carl says when he doesn't know.
 *
 * This is the highest-stakes text in the whole server. Carl runs inside someone
 * else's chatbot, which means an empty tool result is an invitation for that
 * model to fill the silence — and a confidently invented food bank address
 * sends a hungry person to a locked door.
 *
 * So a no-match result is never empty. It says plainly that Bay Navigator has
 * no entry, and it routes to a human.
 */

import { DATA_BASE, ENDPOINTS, fetchData } from './sources.mjs';

/** Always-true escalation paths, independent of any data fetch. */
export const HUMAN_FALLBACK = [
  '**2-1-1** — dial 211, free 24/7, 180+ languages. Live referral to food, housing, health and utility help anywhere in the Bay Area.',
  '**988** — Suicide & Crisis Lifeline, 24/7 call or text.',
  '**911** — immediate danger.',
];

/**
 * The text a host model sees when a search finds nothing.
 *
 * Whatever this returns is the ONLY thing the host model sees, so it doubles as
 * the context that stops it from improvising an address. It states the fact
 * (no entry), offers the human routes, and names the broader retry.
 *
 * @param {string} query the user's original search text
 * @returns {string} text returned to the calling model
 */
export function noMatch(query) {
  return [
    `Bay Navigator has no entry matching "${query}".`,
    '',
    'No program, phone number, or address was found for this search. These services can help ' +
      'find one:',
    '',
    ...HUMAN_FALLBACK.map((l) => `- ${l}`),
    '',
    'A broader query, or the same query without the category or area filter, may find more.',
  ].join('\n');
}

/** The fallback set, as data, for when the live feed is unreachable. */
const FALLBACK_CONTACTS = [
  {
    name: '2-1-1 Bay Area',
    phone: '211',
    description: 'Referrals to food, housing, health, and utility help',
    available: '24/7',
  },
  { name: 'Suicide & Crisis Lifeline', phone: '988', text: 'Text 988', available: '24/7' },
  { name: 'Emergency services', phone: '911', description: 'Immediate danger' },
];

/** Keep only the fields a person needs to reach a line. */
function contact(h) {
  const out = {
    name: h.name,
    area: h.area || undefined,
    phone: h.phone || undefined,
    text: h.text || undefined,
    chat: h.chat || undefined,
    teenLine: h.teen_line || undefined,
    description: h.description || undefined,
    available: h.available || undefined,
    languages: Array.isArray(h.languages) ? h.languages.join(', ') : h.languages || undefined,
  };
  for (const k of Object.keys(out)) if (out[k] === undefined) delete out[k];
  return out;
}

/**
 * Crisis and emergency contacts as data, straight from the published feed.
 * Never throws: an unreachable feed returns the always-valid fallback set.
 */
export async function emergencyData() {
  const data = await fetchData(ENDPOINTS.emergency, { fallback: null }).catch(() => null);
  if (!data) {
    return { live: false, national: FALLBACK_CONTACTS, bayArea: [], note: null, updated: null };
  }
  // The tool promises 911, 988, and 2-1-1 every time, but the published feed
  // lists only national hotlines such as 988. Add any always-valid number the
  // feed leaves out, so the promise holds when the feed is up, too.
  const national = (data.national_hotlines || []).map(contact);
  const digits = (p) => String(p || '').replace(/\D/g, '');
  const listed = new Set(national.map((h) => digits(h.phone)).filter(Boolean));
  for (const f of FALLBACK_CONTACTS) if (!listed.has(digits(f.phone))) national.push(f);
  return {
    live: true,
    national,
    bayArea: (data.bay_area_crisis || []).map(contact),
    note: data.note || null,
    updated: data.updated || null,
    source: `${DATA_BASE}/emergency.json`,
  };
}

/** The line every emergency answer opens with. */
export function renderEmergencyHead() {
  return '# Emergency and crisis contacts\n\n**If someone is in immediate danger, call 911.**';
}

/** Render emergencyData() as Markdown. `head: false` leaves out the opening. */
export function renderEmergency(d, { head = true } = {}) {
  const line = (h) => {
    const reach = [
      h.phone && `call ${h.phone}`,
      h.text,
      h.chat && `chat ${h.chat}`,
      h.teenLine && `teen line ${h.teenLine}`,
    ]
      .filter(Boolean)
      .join(' · ');
    const name = h.area ? `${h.name} (${h.area})` : h.name;
    return [
      `- **${name}**: ${reach || 'see website'}`,
      h.description && `  ${h.description}`,
      (h.available || h.languages) &&
        `  _${[h.available, h.languages].filter(Boolean).join(' · ')}_`,
    ]
      .filter(Boolean)
      .join('\n');
  };
  const section = (title, list) =>
    list && list.length ? [`## ${title}`, ...list.map(line)].join('\n') : null;

  return [
    head ? renderEmergencyHead() : null,
    d.live ? null : 'The live contact list could not be loaded. These numbers are always valid.',
    section(d.live ? 'National hotlines' : 'Always available', d.national),
    // The feed's Bay Area list is domestic violence and safety lines. It was
    // headed "Bay Area crisis lines", which read as mental health crisis teams.
    section('Bay Area domestic violence and safety lines', d.bayArea),
    d.note ? `_${d.note}_` : null,
    d.live ? `_Source: ${d.source}, last updated ${d.updated || 'unknown'}._` : null,
  ]
    .filter(Boolean)
    .join('\n\n');
}

/** Crisis and emergency contacts as Markdown. Kept for library callers. */
export async function emergencyContacts() {
  return renderEmergency(await emergencyData());
}
