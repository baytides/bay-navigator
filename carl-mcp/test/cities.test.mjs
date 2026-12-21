/**
 * Guards the vendored city-to-county table against drift from cities.yml.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SOURCE, VENDORED, parseCities, render } from '../scripts/sync-cities.mjs';

test('vendored city table matches src/data/cities.yml', (t) => {
  if (!fs.existsSync(SOURCE)) {
    t.skip('repo source not present (running outside the monorepo)');
    return;
  }
  assert.equal(
    fs.readFileSync(VENDORED, 'utf8'),
    render(parseCities(fs.readFileSync(SOURCE, 'utf8'))),
    'vendored city table has drifted; run `node scripts/sync-cities.mjs` in carl-mcp/'
  );
});

test('every vendored city maps to a Bay Area county label', () => {
  const map = JSON.parse(fs.readFileSync(VENDORED, 'utf8'));
  assert.ok(Object.keys(map).length >= 100, 'city table looks truncated');
  for (const [city, county] of Object.entries(map)) {
    assert.match(county, /County$|^San Francisco$/, `${city} has an odd county label: ${county}`);
  }
});
