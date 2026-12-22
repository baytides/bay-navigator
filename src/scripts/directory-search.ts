/**
 * The directory's only controller.
 *
 * This replaces two controllers that both owned the same 800 cards. The page
 * script hid cards for filters and pagination; SearchBar.astro, through three
 * window-global modules, hid and reordered them for search. Neither knew what
 * the other had done, so the county filter never reached the search engine,
 * pagination counted cards the search had hidden, and a category chosen
 * before typing was dropped after.
 *
 * Here one state object, mirrored in the URL, drives one render: search, then
 * filters, then sort, then the page of cards.
 */

import { getSearcher } from '@/lib/search-client';
import { resolveLocationInput } from '@/lib/location';
import { stem, tokenize, type SearchConfig } from '@/lib/search-core';
import { CRISIS_QUERY, mergeCrisisResults } from '@/lib/crisis-search';

declare global {
  interface Window {
    SearchCrisis?: {
      init: (o: { announceToScreenReader: (m: string, urgent?: boolean) => void }) => void;
      checkForCrisis: (q: string) => 'emergency' | 'mental-health' | null;
      showCrisisBanner: (type: 'emergency' | 'mental-health') => void;
    };
  }
}

interface Card {
  id: string;
  el: HTMLElement;
  name: string;
  category: string;
  groups: string[];
  counties: string[];
  verified: boolean;
}

interface State {
  q: string;
  near: string;
  county: string;
  category: string;
  group: string;
  verified: boolean;
  sort: 'relevance' | 'alpha';
  page: number;
  perPage: number | 'all';
}

const $ = <T extends HTMLElement = HTMLElement>(id: string) =>
  document.getElementById(id) as T | null;

const cfgEl = $('search-config');
const searchConfig: SearchConfig = {
  synonyms: JSON.parse(cfgEl?.dataset.synonyms || '{}'),
  best_bets: JSON.parse(cfgEl?.dataset.bestBets || '{}'),
  query_rewrites: JSON.parse(cfgEl?.dataset.queryRewrites || '{}'),
};
const zipToCity: Record<string, string> = JSON.parse(cfgEl?.dataset.zipToCity || '{}');
const cityToCounty: Record<string, string> = JSON.parse(cfgEl?.dataset.cityToCounty || '{}');

const grid = $('programs-grid')!;
const cards: Card[] = [...grid.querySelectorAll<HTMLElement>('article[data-program-id]')].map(
  (el) => ({
    id: el.dataset.programId || '',
    el,
    name: el.querySelector('[data-program-name]')?.textContent?.trim() || '',
    category: el.dataset.categorySlug || '',
    groups: (el.dataset.groups || '').split(',').filter(Boolean),
    counties: (el.dataset.counties || '').split(',').filter(Boolean),
    verified: el.dataset.verified === 'true',
  })
);
const byId = new Map(cards.map((c) => [c.id, c]));
// Server order is alphabetical; keep it for "A to Z" and for browsing.
const alphaOrder = cards.map((c) => c.id);

const form = document.querySelector<HTMLFormElement>('[data-finder]');
const qInput = $<HTMLInputElement>('search-input');
const nearInput = $<HTMLInputElement>('location-input');
const countBtns = [...document.querySelectorAll<HTMLButtonElement>('.county-filter-btn')];
const groupBtns = [...document.querySelectorAll<HTMLButtonElement>('.group-filter-btn')];
const categorySelect = $<HTMLSelectElement>('category-select');
const verifiedBox = $<HTMLInputElement>('verified-only');
const perPageSelect = $<HTMLSelectElement>('per-page');
const sortBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-sort]')];
const heading = $('results-count')!;
const notice = $('search-notice');
const emptyState = $('empty-state');
const pagination = $('pagination');
const pageNumbers = $('page-numbers');
const prevBtn = $<HTMLButtonElement>('prev-page');
const nextBtn = $<HTMLButtonElement>('next-page');
const chips = $('active-filters');
const clearFiltersBtn = $('clear-filters');
const filtersToggle = $('filters-toggle');
const filtersPanel = $('filters-panel');
const filtersBadge = $('filters-count-badge');
const announcer = $('search-announcer');

const COUNTY_NAMES = new Map(
  countBtns.map((b) => [b.dataset.county || '', (b.textContent || '').trim()])
);
const countyLabel = (slug: string) => `${COUNTY_NAMES.get(slug) || slug} County`;

/** Accept ?category=food, ?category=Food and ?category=Legal%20Services alike. */
function resolveCategory(raw: string): string {
  if (!raw || !categorySelect) return 'all';
  const want = raw.trim().toLowerCase();
  for (const opt of categorySelect.options) {
    if (opt.value.toLowerCase() === want || (opt.dataset.name || '').toLowerCase() === want)
      return opt.value;
  }
  return 'all';
}

function readState(): State {
  const p = new URLSearchParams(location.search);
  const per = p.get('per');
  return {
    q: (p.get('q') || '').trim(),
    near: (p.get('near') || '').trim(),
    county: COUNTY_NAMES.has(p.get('county') || '') ? p.get('county')! : 'all',
    category: resolveCategory(p.get('category') || ''),
    group: groupBtns.some((b) => b.dataset.group === p.get('group')) ? p.get('group')! : '',
    verified: p.get('verified') === '1',
    sort: p.get('sort') === 'alpha' ? 'alpha' : 'relevance',
    page: Math.max(1, parseInt(p.get('page') || '1', 10) || 1),
    perPage: per === 'all' ? 'all' : [20, 50, 100].includes(Number(per)) ? Number(per) : 20,
  };
}

let state = readState();

function writeUrl(push: boolean) {
  const p = new URLSearchParams();
  if (state.q) p.set('q', state.q);
  if (state.near) p.set('near', state.near);
  else if (state.county !== 'all') p.set('county', state.county);
  if (state.category !== 'all') p.set('category', state.category);
  if (state.group) p.set('group', state.group);
  if (state.verified) p.set('verified', '1');
  if (state.sort === 'alpha') p.set('sort', 'alpha');
  if (state.perPage !== 20) p.set('per', String(state.perPage));
  if (state.page > 1) p.set('page', String(state.page));
  const program = new URLSearchParams(location.search).get('program');
  if (program && !push) p.set('program', program);
  const url = `${location.pathname}${p.toString() ? `?${p}` : ''}${location.hash}`;
  history[push ? 'pushState' : 'replaceState'](null, '', url);
}

/** The near field wins over the county buttons; it is the more specific answer. */
function nearToCounty(): { county: string; unresolved: boolean } {
  if (!state.near) return { county: state.county, unresolved: false };
  const hit = resolveLocationInput(state.near, zipToCity, cityToCounty);
  if (hit) return { county: hit.countySlug, unresolved: false };
  return { county: state.county, unresolved: true };
}

function syncControls() {
  if (qInput && document.activeElement !== qInput) qInput.value = state.q;
  if (nearInput && document.activeElement !== nearInput) nearInput.value = state.near;
  form
    ?.querySelector<HTMLButtonElement>('[data-finder-clear]')
    ?.toggleAttribute('hidden', !state.q);
  const county = nearToCounty().county;
  countBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.county === county)));
  groupBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.group === state.group)));
  if (categorySelect) categorySelect.value = state.category;
  if (verifiedBox) verifiedBox.checked = state.verified;
  if (perPageSelect) perPageSelect.value = String(state.perPage);
  sortBtns.forEach((b) => b.setAttribute('aria-checked', String(b.dataset.sort === state.sort)));
}

function announce(message: string) {
  if (!announcer) return;
  announcer.textContent = '';
  window.setTimeout(() => (announcer.textContent = message), 120);
}

// ─── Highlighting ────────────────────────────────────────────────────────────

function unmark(root: Element) {
  root.querySelectorAll('mark.pc-mark').forEach((m) => m.replaceWith(m.textContent || ''));
  root.normalize();
}

/** Wrap each word whose stem the search matched. Text nodes only, never HTML. */
function mark(root: Element, stems: Set<string>): boolean {
  if (!stems.size) return false;
  let found = false;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const node of nodes) {
    const text = node.data;
    const parts = text.split(/([\p{L}\p{N}&]+)/u);
    if (!parts.some((w) => w && stems.has(stem(tokenize(w).join('')) || ''))) continue;
    const frag = document.createDocumentFragment();
    for (const part of parts) {
      const t = tokenize(part).join('');
      if (t && t.length > 1 && stems.has(stem(t))) {
        const m = document.createElement('mark');
        m.className = 'pc-mark';
        m.textContent = part;
        frag.append(m);
        found = true;
      } else if (part) frag.append(part);
    }
    node.replaceWith(frag);
  }
  return found;
}

/** When a card matched only on what it offers, show that line, so the match is visible. */
function showWhy(card: Card, stems: Set<string>) {
  card.el.querySelector('.pc-why')?.remove();
  if (!stems.size) return;
  const items = card.el.querySelectorAll('.pc-more-body li');
  for (const li of items) {
    const words = tokenize(li.textContent || '').map((w) => stem(w.toLowerCase()));
    if (!words.some((w) => stems.has(w))) continue;
    const p = document.createElement('p');
    p.className = 'pc-why';
    const label = document.createElement('span');
    label.className = 'pc-why-label';
    label.textContent = 'Offers: ';
    const body = document.createElement('span');
    body.textContent = (li.textContent || '').trim();
    p.append(label, body);
    mark(body, stems);
    const desc = card.el.querySelector('.pc-desc') || card.el.querySelector('.pc-title');
    desc?.after(p);
    return;
  }
}

// ─── Render ──────────────────────────────────────────────────────────────────

let runId = 0;

async function render({ focusHeading = false } = {}) {
  const id = ++runId;
  syncControls();
  const { county, unresolved } = nearToCounty();

  let ranked: string[];
  let matched: Record<string, string[]> = {};
  let lowConfidence = false;
  let queryCounty = '';

  if (state.q) {
    heading.textContent = 'Searching';
    const searcher = await getSearcher('/data/search-index.json', searchConfig, cityToCounty);
    if (id !== runId) return;
    // A flagged search keeps the person's own need and adds crisis lines. See
    // src/lib/crisis-search.ts for why neither search alone is enough.
    const crisisType = window.SearchCrisis?.checkForCrisis(state.q) || null;
    const opts = { limit: cards.length, county: county !== 'all' ? county : undefined };
    const out = searcher(state.q, opts);
    let ids = out.results.map((r) => r.id);
    matched = out.matched;
    if (crisisType) {
      const help = searcher(CRISIS_QUERY[crisisType], opts);
      ids = mergeCrisisResults(
        state.q,
        crisisType,
        { ids, matched: out.matched },
        help.results.map((r) => r.id)
      );
      matched = { ...help.matched, ...out.matched };
    }
    ranked = ids.filter((x) => byId.has(x));
    lowConfidence = !crisisType && out.lowConfidence && ranked.length > 0;
    if (county === 'all' && out.counties.length === 1) queryCounty = out.counties[0];
    if (state.sort === 'alpha') {
      const set = new Set(ranked);
      ranked = alphaOrder.filter((x) => set.has(x));
    }
  } else {
    ranked = alphaOrder.filter((x) => {
      const c = byId.get(x)!.counties;
      return county === 'all' || c.includes('all') || c.includes(county);
    });
  }

  const results = ranked
    .map((x) => byId.get(x)!)
    .filter(
      (c) =>
        (state.category === 'all' || c.category === state.category) &&
        (!state.group || c.groups.includes(state.group)) &&
        (!state.verified || c.verified)
    );

  const total = results.length;
  const per = state.perPage === 'all' ? Math.max(total, 1) : state.perPage;
  const pages = Math.max(1, Math.ceil(total / per));
  if (state.page > pages) state.page = pages;
  const start = (state.page - 1) * per;
  const visible = results.slice(start, start + per);

  // Hide everything, then show and order the current page.
  for (const c of cards) c.el.style.display = 'none';
  grid.querySelectorAll('.pc-why').forEach((p) => p.remove());
  // The current page goes first in the source, in rank order, so the first
  // card in the document is the first result.
  grid.prepend(...visible.map((c) => c.el));
  for (const c of visible) {
    c.el.style.display = '';
    for (const r of c.el.querySelectorAll('.pc-title, .pc-desc')) unmark(r);
    c.el.querySelector('.pc-why')?.remove();
    const stems = new Set(matched[c.id] || []);
    if (stems.size) {
      const hitTitle = mark(c.el.querySelector('.pc-title')!, stems);
      const descEl = c.el.querySelector('.pc-desc');
      const hitDesc = descEl ? mark(descEl, stems) : false;
      if (!hitTitle && !hitDesc) showWhy(c, stems);
    }
  }

  // Heading: what was searched, where, and how many.
  const where =
    county !== 'all' ? countyLabel(county) : queryCounty ? countyLabel(queryCounty) : '';
  const n = `${total.toLocaleString()} ${total === 1 ? 'program' : 'programs'}`;
  heading.textContent = state.q
    ? `${n} for “${state.q}”${where ? ` in ${where}` : ''}`
    : where
      ? `${n} in ${where}`
      : `${n}`;

  // Notes about how the search was read.
  const notes: string[] = [];
  if (unresolved)
    notes.push(
      `“${state.near}” is not a Bay Area city or ZIP code we recognize, so results are not limited to one county.`
    );
  if (queryCounty)
    notes.push(
      `Your search names a place in ${countyLabel(queryCounty)}, so these results serve that county or the whole Bay Area.`
    );
  if (lowConfidence)
    notes.push('No program matches every word you searched for. These are the closest matches.');
  if (notice) {
    notice.replaceChildren(
      ...notes.map((t) => {
        const p = document.createElement('p');
        p.textContent = t;
        return p;
      })
    );
    notice.hidden = notes.length === 0;
  }

  emptyState?.classList.toggle('hidden', total > 0);
  renderPagination(pages);
  renderChips(county);
  crisis();

  if (focusHeading) {
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: false });
  } else if (state.q) {
    announce(heading.textContent || '');
  }
}

function renderPagination(pages: number) {
  if (!pagination || !pageNumbers || !prevBtn || !nextBtn) return;
  pagination.classList.toggle('hidden', pages <= 1);
  prevBtn.disabled = state.page <= 1;
  nextBtn.disabled = state.page >= pages;
  const nums: Array<number | null> = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - state.page) <= 1) nums.push(i);
    else if (nums[nums.length - 1] !== null) nums.push(null);
  }
  pageNumbers.replaceChildren(
    ...nums.map((i) => {
      if (i === null) {
        const s = document.createElement('span');
        s.className = 'dir-ellipsis';
        s.setAttribute('aria-hidden', 'true');
        s.textContent = '…';
        return s;
      }
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'dir-page-num';
      b.textContent = String(i);
      b.setAttribute('aria-label', `Page ${i}`);
      if (i === state.page) b.setAttribute('aria-current', 'page');
      b.addEventListener('click', () => goTo(i));
      return b;
    })
  );
}

function goTo(page: number) {
  state.page = page;
  writeUrl(true);
  void render();
  $('programs')?.scrollIntoView({ block: 'start' });
}

function renderChips(county: string) {
  if (!chips) return;
  const list: Array<{ label: string; clear: () => void }> = [];
  if (county !== 'all')
    list.push({
      label: countyLabel(county),
      clear: () => {
        state.county = 'all';
        state.near = '';
      },
    });
  if (state.category !== 'all') {
    const opt = categorySelect?.querySelector<HTMLOptionElement>(
      `option[value="${CSS.escape(state.category)}"]`
    );
    list.push({
      label: opt?.dataset.name || state.category,
      clear: () => (state.category = 'all'),
    });
  }
  if (state.group) {
    const b = groupBtns.find((x) => x.dataset.group === state.group);
    list.push({ label: (b?.textContent || state.group).trim(), clear: () => (state.group = '') });
  }
  if (state.verified)
    list.push({ label: 'Official sources only', clear: () => (state.verified = false) });

  chips.replaceChildren(
    ...list.map((f) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'dir-chip';
      const label = document.createElement('span');
      label.textContent = f.label;
      const x = document.createElement('span');
      x.setAttribute('aria-hidden', 'true');
      x.textContent = '×';
      const sr = document.createElement('span');
      sr.className = 'sr-only';
      sr.textContent = 'Remove filter: ';
      b.append(sr, label, x);
      b.addEventListener('click', () => {
        f.clear();
        update();
      });
      return b;
    })
  );
  chips.classList.toggle('hidden', list.length === 0);
  clearFiltersBtn?.classList.toggle('hidden', list.length === 0);
  if (filtersBadge) {
    filtersBadge.textContent = String(list.length);
    filtersBadge.classList.toggle('hidden', list.length === 0);
  }
}

function crisis() {
  const sc = window.SearchCrisis;
  if (!sc) return;
  const type = state.q ? sc.checkForCrisis(state.q) : null;
  if (type) {
    if (document.getElementById('crisis-banner')?.dataset.type !== type) {
      sc.showCrisisBanner(type);
      const b = document.getElementById('crisis-banner');
      if (b) b.dataset.type = type;
    }
  } else document.getElementById('crisis-banner')?.remove();
}

/** A filter or sort changed: back to page 1, record it, render. */
function update(push = false) {
  state.page = 1;
  writeUrl(push);
  void render();
}

// ─── Events ──────────────────────────────────────────────────────────────────

let typing: number | undefined;
qInput?.addEventListener('input', () => {
  window.clearTimeout(typing);
  typing = window.setTimeout(() => {
    const q = qInput.value.trim();
    if (q === state.q) return;
    state.q = q;
    update();
  }, 250);
});

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  window.clearTimeout(typing);
  state.q = (qInput?.value || '').trim();
  state.near = (nearInput?.value || '').trim();
  if (!state.near) state.county = state.county || 'all';
  state.page = 1;
  writeUrl(true);
  void render({ focusHeading: true });
});

countBtns.forEach((b) =>
  b.addEventListener('click', () => {
    state.county = b.dataset.county || 'all';
    state.near = '';
    update();
  })
);
groupBtns.forEach((b) =>
  b.addEventListener('click', () => {
    state.group = state.group === b.dataset.group ? '' : b.dataset.group || '';
    update();
  })
);
categorySelect?.addEventListener('change', () => {
  state.category = categorySelect.value;
  update();
});
verifiedBox?.addEventListener('change', () => {
  state.verified = verifiedBox.checked;
  update();
});
perPageSelect?.addEventListener('change', () => {
  const v = perPageSelect.value;
  state.perPage = v === 'all' ? 'all' : Number(v);
  update();
});
sortBtns.forEach((b) =>
  b.addEventListener('click', () => {
    state.sort = b.dataset.sort === 'alpha' ? 'alpha' : 'relevance';
    update();
  })
);
prevBtn?.addEventListener('click', () => goTo(state.page - 1));
nextBtn?.addEventListener('click', () => goTo(state.page + 1));

function clearAll() {
  state = { ...state, county: 'all', near: '', category: 'all', group: '', verified: false };
  update();
}
clearFiltersBtn?.addEventListener('click', clearAll);
$('empty-state-clear')?.addEventListener('click', () => {
  state.q = '';
  clearAll();
});

filtersToggle?.addEventListener('click', () => {
  if (!filtersPanel) return;
  const open = filtersPanel.classList.contains('hidden');
  filtersPanel.classList.toggle('hidden', !open);
  filtersToggle.setAttribute('aria-expanded', String(open));
  const label = filtersToggle.querySelector('[data-i18n="common.filter"]');
  if (label) label.textContent = open ? 'Hide filters' : 'Show filters';
});

window.addEventListener('popstate', () => {
  state = readState();
  void render();
});

// ─── Start ───────────────────────────────────────────────────────────────────

window.SearchCrisis?.init({
  announceToScreenReader: (m) => announce(m),
});

/** ?program=<id> or #program-<id>: open the page that holds that card. */
async function revealProgram() {
  const fromQuery = new URLSearchParams(location.search).get('program');
  const fromHash = location.hash.startsWith('#program-') ? location.hash.slice(9) : '';
  const target = byId.get(fromQuery || fromHash);
  if (!target) return;
  if (target.el.style.display === 'none') {
    state = {
      ...state,
      q: '',
      near: '',
      county: 'all',
      category: 'all',
      group: '',
      verified: false,
    };
    state.sort = 'alpha';
    state.page =
      Math.floor(alphaOrder.indexOf(target.id) / (state.perPage === 'all' ? 1e9 : state.perPage)) +
      1;
    await render();
  }
  target.el.classList.add('pc--target');
  target.el.scrollIntoView({ block: 'center' });
  target.el.setAttribute('tabindex', '-1');
  target.el.focus({ preventScroll: true });
}

void render().then(revealProgram);
window.addEventListener('hashchange', () => void revealProgram());
