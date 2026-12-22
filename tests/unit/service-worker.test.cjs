/**
 * The service worker must leave live endpoints to the network. /geo is the
 * visitor's approximate location: a cached copy is stale after they change
 * networks, and storing it keeps location data the endpoint marks no-store.
 */
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ORIGIN = 'https://baynavigator.org';
const handlers = {};
const ctx = {
  self: { addEventListener: (type, fn) => (handlers[type] = fn) },
  location: new URL(ORIGIN),
  URL,
  caches: { open: async () => ({}), match: async () => undefined },
  fetch: async () => new Response('{}'),
  Response,
  Request,
  console,
};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', '..', 'public/sw.js'), 'utf8'), ctx);

function handled(pathname) {
  let responded = false;
  handlers.fetch({
    request: { url: ORIGIN + pathname, method: 'GET', mode: 'cors', destination: '' },
    respondWith: (p) => {
      responded = true;
      Promise.resolve(p).catch(() => {});
    },
  });
  return responded;
}

for (const p of ['/geo', '/mcp', '/mcp/sse']) {
  test(`${p} goes straight to the network`, () => {
    assert.strictEqual(handled(p), false);
  });
}

test('other same-origin requests are still handled', () => {
  assert.strictEqual(handled('/data/programs.json'), true);
  assert.strictEqual(handled('/geography'), true);
});
