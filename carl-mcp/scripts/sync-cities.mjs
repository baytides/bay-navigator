#!/usr/bin/env node
/**
 * Re-vendor the Bay Area city-to-county table.
 *
 * src/data/cities.yml is the authoritative list of Bay Area cities, towns, and
 * census-designated places. carl-mcp ships standalone, so it carries a JSON copy
 * of that table. Without it, area resolution could only learn a city from
 * records that name it, and cities such as Dublin or Cupertino read as outside
 * the Bay Area.
 *
 * Run this after changing cities.yml; `npm test` fails until you do.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const SOURCE = path.resolve(here, '..', '..', 'src', 'data', 'cities.yml');
export const VENDORED = path.resolve(here, '..', 'src', 'vendor', 'bay-area-cities.json');

/**
 * Parse cities.yml into { "City Name": "County label" }, sorted by name.
 * The file is a flat list of `- name:` entries with a `county:` field, so a
 * line scan is enough and keeps carl-mcp free of a YAML dependency.
 */
export function parseCities(text) {
  const out = {};
  let name = null;
  for (const line of text.split(/\r?\n/)) {
    const n = line.match(/^- name:\s*(.+?)\s*$/);
    if (n) {
      name = n[1].replace(/^['"]|['"]$/g, '');
      continue;
    }
    const c = line.match(/^\s+county:\s*(.+?)\s*$/);
    if (c && name) {
      out[name] = c[1].replace(/^['"]|['"]$/g, '');
      name = null;
    }
  }
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
}

export const render = (map) => `${JSON.stringify(map, null, 2)}\n`;

if (import.meta.url === `file://${process.argv[1]}`) {
  // Read and write directly instead of checking existsSync first, so the file
  // cannot change between the check and the use.
  const readIfPresent = (file) => {
    try {
      return fs.readFileSync(file, 'utf8');
    } catch (err) {
      if (err.code === 'ENOENT') return null;
      throw err;
    }
  };
  const source = readIfPresent(SOURCE);
  if (source === null) {
    console.error(`Source table not found at ${SOURCE} (are you outside the repo?)`);
    process.exit(1);
  }
  const next = render(parseCities(source));
  const before = readIfPresent(VENDORED);
  fs.writeFileSync(VENDORED, next);
  console.log(
    before === next
      ? 'already in sync'
      : `re-vendored ${Object.keys(JSON.parse(next)).length} cities`
  );
}
