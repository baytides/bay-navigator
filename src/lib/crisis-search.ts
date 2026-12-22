/**
 * Results for a search that the crisis detector flagged.
 *
 * Crisis wording often shares no words with the programs that answer it: "i
 * want to kill myself" matched a grist mill and a national monument. Replacing
 * the query with "crisis line" fixed that and broke the opposite case: "sexual
 * assault" found San Francisco Women Against Rape, and the replacement dropped
 * it for general county mental-health lines.
 *
 * So both searches run. Results from the person's own words are kept only when
 * they matched one of those words or its stem, which drops fuzzy and filler
 * matches such as "raped" matching "rapid" or "was" matching "way". Words
 * under four letters are filler here ("was", "got", "him"), so they do not
 * count. For an emergency, which
 * names a specific harm, those results lead and the crisis lines follow. For a
 * mental-health crisis, the crisis lines lead.
 */
import { normalize, stem, STOP, tokenize } from './search-core.ts';

export type CrisisType = 'emergency' | 'mental-health';

export const CRISIS_QUERY: Record<CrisisType, string> = {
  emergency: 'crisis line',
  'mental-health': 'suicide crisis',
};

export function mergeCrisisResults(
  query: string,
  type: CrisisType,
  own: { ids: string[]; matched: Record<string, string[]> },
  crisisIds: string[]
): string[] {
  const words = tokenize(normalize(query))
    .filter((w) => w.length >= 4 && !STOP.has(w))
    .map(stem);
  // A matched index term counts when it and a query word are the same word up
  // to a suffix: "rape" for "raped", "abus" for "abuse".
  // Both sides need four letters, or "rap" (a rate assistance program) would
  // count as "rape".
  const same = (t: string) =>
    t.length >= 4 && words.some((w) => t.startsWith(w) || w.startsWith(t));
  const kept = own.ids.filter((id) => (own.matched[id] || []).some(same));
  const ordered = type === 'emergency' ? [...kept, ...crisisIds] : [...crisisIds, ...kept];
  return [...new Set(ordered)];
}
