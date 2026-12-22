/**
 * Turning corpus rows into text and structured data an assistant can quote.
 *
 * Every formatter here exists to fight one specific failure: a chatbot
 * paraphrasing a social service into something subtly wrong. Phone numbers,
 * eligibility caveats and source URLs travel WITH the result so the model can
 * cite rather than recall.
 *
 * Each tool returns the same facts twice: as Markdown `content` for hosts that
 * read text, and as `structuredContent` for hosts that read JSON (ChatGPT
 * prefers it). Both are built from one row mapping, `toEntry()`, so they
 * cannot disagree.
 */

import { stripKeywordTail } from './corpus.mjs';
import { SITE_BASE } from './sources.mjs';

const TYPE_LABEL = {
  resource: 'Program',
  ca_code: 'California law',
  muni_code: 'Local ordinance',
  museum_venue: 'Museum',
  museum_program: 'Museum program',
};

/**
 * Readable body text for a row.
 *
 * The shared builder concatenates a program's description, full description,
 * how-to, impact rating and keywords into one searchable body. The full
 * description usually opens with the short description, so every program read
 * its first sentence twice, and the tail ended in "high CalFresh, EBT, ...".
 * Neither belongs in a quote, so this drops repeated sentences, the keyword
 * tail, and the bare impact rating.
 */
export function readableBody(row) {
  const structured = structuredBody(row);
  if (structured) return structured;
  let text = String(row?.body || '');
  if (row?.type === 'resource') {
    text = stripKeywordTail(text, row.keywords).replace(/\s+(high|medium|low)\s*$/i, '');
  }
  const seen = new Set();
  const kept = [];
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    const key = sentence.toLowerCase().replace(/\s+/g, ' ').trim();
    if (key.length > 20 && seen.has(key)) continue;
    seen.add(key);
    kept.push(sentence);
  }
  return kept.join(' ').trim();
}

/**
 * The description, what they offer, how to get it, and requirements, from the
 * program's own fields rather than the search body. Null when the corpus was
 * built from data that does not carry them, so readableBody falls back.
 *
 * WHY: the search body is every field run together with the keyword list on
 * the end. Stripping the tail back off only works when the tail is found, and
 * it was not always found, so get_resource ended some descriptions with a
 * comma-separated keyword dump. Building from the fields has no tail to strip.
 */
function structuredBody(row) {
  const m = row?.meta || {};
  if (row?.type !== 'resource' || !(m.summary || m.description || m.whatTheyOffer)) return null;
  const parts = [];
  // `summary` is the one-line benefit; `description` usually repeats it.
  const lead = m.description || m.summary;
  if (lead) parts.push(String(lead).trim());
  if (m.summary && m.description && !String(m.description).includes(String(m.summary).trim())) {
    parts.unshift(String(m.summary).trim());
  }
  if (m.whatTheyOffer) parts.push(`What they offer:\n${String(m.whatTheyOffer).trim()}`);
  if (m.howToGetIt) parts.push(`How to get it:\n${String(m.howToGetIt).trim()}`);
  if (m.requirements) parts.push(`Requirements: ${String(m.requirements).trim()}`);
  return parts.join('\n\n');
}

/** Trim text to a quotable excerpt without cutting mid-word. */
export function excerpt(text, max = 400) {
  const clean = String(text || '')
    .replace(/\s+/g, ' ')
    .trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : max)}…`;
}

/** The Bay Navigator page for a program, when the site has one. */
export function pageUrl(row) {
  return row?.type === 'resource' && row.id
    ? `${SITE_BASE}/programs/${encodeURIComponent(row.id)}`
    : null;
}

/**
 * One row as plain data. Shared by every text formatter and every
 * structuredContent payload. Empty fields are omitted, not sent as "".
 */
export function toEntry(row, { bodyChars = null } = {}) {
  const meta = row.meta || {};
  const body = readableBody(row);
  const entry = {
    id: row.id,
    type: row.type,
    kind: TYPE_LABEL[row.type] || row.type,
    title: row.title,
    category: row.category || undefined,
    area: row.area || undefined,
    city: row.city || undefined,
    summary: bodyChars ? excerpt(body, bodyChars) : undefined,
    text: bodyChars ? undefined : body,
    categories:
      Array.isArray(meta.categories) && meta.categories.length > 1 ? meta.categories : undefined,
    subcategory: meta.subcategory || undefined,
    phone: meta.phone || undefined,
    otherPhones: Array.isArray(meta.phones) && meta.phones.length ? meta.phones : undefined,
    hours: meta.hours || undefined,
    lastVerified: meta.lastVerified || undefined,
    email: meta.email || undefined,
    address: meta.address || undefined,
    agency: meta.agency || undefined,
    cost: meta.cost || undefined,
    howToApply: meta.howToApply || undefined,
    sourceUrl: row.url || undefined,
    pageUrl: pageUrl(row) || undefined,
    textIncomplete: meta.truncated ? true : undefined,
  };
  for (const k of Object.keys(entry)) if (entry[k] === undefined) delete entry[k];
  return entry;
}

const INCOMPLETE_HIT =
  '**This text is incomplete.** The ordinance was cut off before its end, where exceptions ' +
  'and penalties usually appear. The source link has the full rule.';

/** One search hit as a compact, citable block. */
export function formatHit(row, { bodyChars = 300 } = {}) {
  const e = toEntry(row, { bodyChars });
  const lines = [`### ${e.title}`];
  lines.push(`_${[e.kind, e.category, e.city || e.area].filter(Boolean).join(' · ')}_`);
  if (e.summary) lines.push(e.summary);

  const contact = [
    e.phone && `Phone: ${e.phone}`,
    ...(e.otherPhones || []).map((p) => `${p.label || 'Also'}: ${p.number}`),
    e.hours && `Hours: ${e.hours}`,
    e.email && `Email: ${e.email}`,
    e.address && `Address: ${e.address}`,
    e.cost && `Cost: ${e.cost}`,
  ].filter(Boolean);
  if (contact.length) lines.push(contact.join(' · '));

  // An ordinance the scraper cut short must never read as the complete rule.
  // The end is where exceptions, penalties and "does not apply if..." clauses
  // live, so a partial quote can invert the answer.
  if (e.textIncomplete) lines.push(INCOMPLETE_HIT);

  if (e.sourceUrl) lines.push(`Source: ${e.sourceUrl}`);
  if (e.pageUrl) lines.push(`Bay Navigator page: ${e.pageUrl}`);
  lines.push(`\`id: ${e.id}\``);
  return lines.join('\n');
}

/** Full detail for a single record: everything we know, nothing summarized. */
export function formatDetail(row) {
  const e = toEntry(row);
  const lines = [`# ${e.title}`, ''];
  const shown = {
    ...e,
    category: e.categories ? e.categories.join(', ') : e.category,
    otherPhones: e.otherPhones
      ? e.otherPhones.map((p) => (p.label ? `${p.label}: ${p.number}` : p.number)).join('; ')
      : undefined,
  };
  for (const [k, label] of [
    ['kind', 'Type'],
    ['category', e.categories ? 'Categories' : 'Category'],
    ['subcategory', 'Subcategory'],
    ['area', 'Area'],
    ['city', 'City'],
    ['phone', 'Phone'],
    ['otherPhones', 'Other phones'],
    ['hours', 'Hours'],
    ['email', 'Email'],
    ['address', 'Address'],
    ['agency', 'Agency'],
    ['cost', 'Cost'],
    ['howToApply', 'How to apply'],
    ['sourceUrl', 'Source'],
    ['pageUrl', 'Bay Navigator page'],
    ['lastVerified', 'Last verified'],
  ]) {
    if (shown[k]) lines.push(`**${label}:** ${shown[k]}`);
  }
  if (e.textIncomplete) {
    lines.push(
      '',
      '**This text is incomplete.** The ordinance was cut off, so it is not the full rule. The source link has the rest.'
    );
  }
  if (e.text) lines.push('', e.text);
  return lines.join('\n');
}

/** Page metadata shared by the text header and structuredContent. */
export function pageInfo(hits) {
  const total = typeof hits?.totalMatches === 'number' ? hits.totalMatches : hits?.length || 0;
  return {
    shown: hits?.length || 0,
    total,
    totalIsLowerBound: Boolean(hits?.totalIsLowerBound),
    truncated: total > (hits?.length || 0) || Boolean(hits?.totalIsLowerBound),
  };
}

/** Render a list of hits, or the no-match guidance when there are none. */
export function formatResults(hits, { query, bodyChars, noMatch }) {
  if (!hits || hits.length === 0) return noMatch(query);

  // Say plainly when this is a page rather than the whole answer.
  //
  // A host model asked which museums take Museums for All, received the top 10,
  // and told the user "Carl had nothing for San Mateo County". Filoli was match
  // 29. The response gave no hint it was partial, so the model presented a page
  // as an exhaustive list, which for a benefits directory means telling someone
  // no help exists near them when it does.
  const { shown, total, totalIsLowerBound, truncated } = pageInfo(hits);

  // Legal text gets a sharper warning. Summarising 5 of 40 ordinance sections
  // as "the rule" is the same defect as the museum case, but the consequence is
  // someone acting on a prohibition whose exemption was on page two.
  const isLaw = hits.some((h) => h.type === 'muni_code' || h.type === 'ca_code');
  const count = totalIsLowerBound ? `at least ${total}` : `${total}`;
  const header = truncated
    ? `Showing ${shown} of ${count} matches for "${query}". This is NOT the full list, so ` +
      `an entry missing from this page may still exist. list_all_matching returns every ` +
      `match for the same filters.` +
      (isLaw
        ? ` These are individual sections, not the whole rule. Other matching sections ` +
          `may change the answer, and each source link has the full text.`
        : '')
    : `Found ${shown} match${shown === 1 ? '' : 'es'} for "${query}".`;

  return [header, '', hits.map((h) => formatHit(h, { bodyChars })).join('\n\n')].join('\n');
}

/**
 * One compact line per match, for enumeration rather than reading.
 *
 * A ranked page of rich entries is the wrong shape for "which museums take
 * Museums for All?". That question wants the whole set, and a host model given
 * a truncated page will confidently present it as the whole set, which is how
 * "Carl had nothing for San Mateo County" got said about a county that has
 * Filoli and CuriOdyssey in it.
 *
 * Roughly 15 tokens per row, so all 57 museum venues cost less than eight rich
 * entries do.
 */
export function formatRoster(hits, { query, filters = {}, noMatch }) {
  if (!hits || hits.length === 0) return noMatch(query);

  const applied = Object.entries(filters)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${v}`)
    .join(', ');

  const total = typeof hits.totalMatches === 'number' ? hits.totalMatches : hits.length;
  const capped = total > hits.length;
  const scope = (query ? ` for "${query}"` : '') + (applied ? ` (${applied})` : '');
  const head = capped
    ? `${hits.length} of ${total} match${total === 1 ? '' : 'es'}${scope}. This hit the ` +
      `\`max\` cap and is STILL not the full set. Raise \`max\` or narrow the filters to see ` +
      `the rest.`
    : `Complete list: ${hits.length} match${hits.length === 1 ? '' : 'es'}${scope}. ` +
      `This IS the full set. Nothing is truncated.`;

  const rows = hits.map((h) => {
    const where = h.city || h.area || '';
    const gist = excerpt(readableBody(h), 110);
    return `- ${h.title}${where ? ` (${where})` : ''}${gist ? `: ${gist}` : ''} \`id: ${h.id}\``;
  });

  return [head, '', ...rows, '', `get_resource returns the full record for any id above.`].join(
    '\n'
  );
}
