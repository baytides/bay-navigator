/**
 * resolveLocationInput turns what someone typed, or what "Use my location"
 * wrote, into a county. Every county must resolve from "<Name> County", the
 * exact string the location button writes.
 */
const { test } = require('node:test');
const assert = require('node:assert');

const load = () => import('../../src/lib/location.ts');

const COUNTIES = {
  Alameda: 'alameda',
  'Contra Costa': 'contra-costa',
  Marin: 'marin',
  Napa: 'napa',
  'San Francisco': 'san-francisco',
  'San Mateo': 'san-mateo',
  'Santa Clara': 'santa-clara',
  Solano: 'solano',
  Sonoma: 'sonoma',
};

for (const [name, slug] of Object.entries(COUNTIES)) {
  test(`"${name} County" resolves to ${slug}`, async () => {
    const { resolveLocationInput } = await load();
    assert.strictEqual(resolveLocationInput(`${name} County`, {}, {})?.countySlug, slug);
    assert.strictEqual(resolveLocationInput(name.toLowerCase(), {}, {})?.countySlug, slug);
  });
}

test('a place outside the Bay Area does not resolve', async () => {
  const { resolveLocationInput } = await load();
  assert.strictEqual(resolveLocationInput('Sacramento County', {}, {}), null);
});
