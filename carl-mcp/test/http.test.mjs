/**
 * The HTTP edge: CORS, method handling, rate limiting, and a real MCP round
 * trip over Streamable HTTP. Uses the self-hosted server, which applies the
 * same http-policy.mjs as the Azure Function.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { createHttpServer } from '../src/http-server.mjs';
import { clientAddress, createRateLimiter } from '../src/http-policy.mjs';

const server = createHttpServer({ rateLimiter: createRateLimiter({ limit: 5, windowMs: 60_000 }) });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
test.after(() => server.close());

const rpc = (method, params = {}, headers = {}) =>
  fetch(`${base}/mcp`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      accept: 'application/json, text/event-stream',
      ...headers,
    },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  });

test('a CORS preflight is answered', async () => {
  const r = await fetch(`${base}/mcp`, { method: 'OPTIONS' });
  assert.equal(r.status, 204);
  assert.equal(r.headers.get('access-control-allow-origin'), '*');
  assert.match(r.headers.get('access-control-allow-headers'), /MCP-Protocol-Version/);
});

test('GET on the MCP endpoint is 405, as the spec requires of a stateless server', async () => {
  const r = await fetch(`${base}/mcp`);
  assert.equal(r.status, 405);
  assert.match(r.headers.get('allow'), /POST/);
});

test('initialize and tools/list work over HTTP with CORS headers', async () => {
  const init = await rpc(
    'initialize',
    { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } },
    { 'x-forwarded-for': '203.0.113.1' }
  );
  assert.equal(init.status, 200);
  assert.equal(init.headers.get('access-control-allow-origin'), '*');
  const body = await init.json();
  assert.equal(body.result.serverInfo.name, 'carl');

  const list = await rpc('tools/list', {}, { 'x-forwarded-for': '203.0.113.1' });
  const tools = (await list.json()).result.tools;
  assert.ok(tools.some((t) => t.name === 'search_resources'));
});

test('a client over the rate limit gets 429 with Retry-After', async () => {
  const ip = { 'x-forwarded-for': '198.51.100.7' };
  let last;
  for (let i = 0; i < 6; i += 1) last = await rpc('tools/list', {}, ip);
  assert.equal(last.status, 429);
  assert.ok(Number(last.headers.get('retry-after')) >= 1);
  // A different client is unaffected.
  const other = await rpc('tools/list', {}, { 'x-forwarded-for': '198.51.100.8' });
  assert.equal(other.status, 200);
});

test('invalid JSON is a parse error, not a crash', async () => {
  const r = await fetch(`${base}/mcp`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
    body: '{not json',
  });
  assert.equal(r.status, 400);
});

test('/health reports counts and version', async () => {
  const r = await fetch(`${base}/health`);
  const body = await r.json();
  assert.equal(body.ok, true);
  assert.ok(body.records > 0);
  assert.ok(body.version);
});

test('client addresses lose their ports', () => {
  const h = (map) => (name) => map[name];
  assert.equal(clientAddress(h({ 'x-forwarded-for': '1.2.3.4:5555, 10.0.0.1' })), '1.2.3.4');
  assert.equal(clientAddress(h({ 'x-forwarded-for': '[2001:db8::1]:443' })), '2001:db8::1');
  assert.equal(clientAddress(h({ 'cf-connecting-ip': '2001:db8::2' })), '2001:db8::2');
  assert.equal(clientAddress(h({}), '127.0.0.1'), '127.0.0.1');
});
