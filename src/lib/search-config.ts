/**
 * Shared search configuration — single source of truth for all search surfaces.
 *
 * Consumed by:
 *   - Directory page search (SearchBar.astro)
 *   - Build-time search index generation (generate-api.cjs)
 */

// ---------------------------------------------------------------------------
// Fuse.js (client-side fallback)
// ---------------------------------------------------------------------------

export const FUSE_SEARCH_KEYS = [
  { name: 'name', weight: 0.4 },
  { name: 'keywords', weight: 0.25 },
  { name: 'description', weight: 0.2 },
  { name: 'category', weight: 0.1 },
  { name: 'area', weight: 0.05 },
] as const;

export const FUSE_OPTIONS = {
  keys: [...FUSE_SEARCH_KEYS],
  threshold: 0.3,
  distance: 60,
  minMatchCharLength: 2,
  includeScore: true,
  includeMatches: true,
  ignoreLocation: true,
  useExtendedSearch: true,
} as const;
