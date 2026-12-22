/**
 * The tool surface as a host sees it.
 *
 * Both connector directories check the same things on every tool: a title, an
 * explicit read-only annotation, a description, and (for ChatGPT) structured
 * output that matches the declared schema. These tests call the server through
 * a real MCP client so a schema mismatch fails here, not in review.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';

import { createCarlServer, INSTRUCTIONS, SERVER_VERSION } from '../src/server.mjs';

async function connect() {
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  const server = createCarlServer();
  await server.connect(serverSide);
  const client = new Client({ name: 'carl-test', version: '1.0.0' });
  await client.connect(clientSide);
  return client;
}

const client = await connect();
const { tools } = await client.listTools();

test('the server identifies itself with a title, version, and icon', () => {
  const info = client.getServerVersion();
  assert.equal(info.name, 'carl');
  assert.equal(info.version, SERVER_VERSION);
  assert.ok(info.title);
  assert.ok(info.websiteUrl?.startsWith('https://'));
  assert.ok(info.icons?.length > 0);
});

test('the routing rules fit in the first 512 characters of the instructions', () => {
  const head = INSTRUCTIONS.slice(0, 512);
  for (const name of [
    'search_resources',
    'get_resource',
    'find_local_code',
    'get_emergency_help',
  ]) {
    assert.ok(head.includes(name), `${name} is not named in the first 512 characters`);
  }
});

test('every tool is titled, read-only, and declares an output schema', () => {
  assert.ok(tools.length >= 11);
  for (const t of tools) {
    assert.ok(t.name.length <= 64, `${t.name} name too long`);
    assert.ok(t.title, `${t.name} has no title`);
    assert.ok(t.annotations?.title, `${t.name} has no annotations.title`);
    assert.equal(t.annotations.readOnlyHint, true, `${t.name} readOnlyHint`);
    assert.equal(t.annotations.destructiveHint, false, `${t.name} destructiveHint`);
    assert.equal(typeof t.annotations.openWorldHint, 'boolean', `${t.name} openWorldHint`);
    assert.ok(t.outputSchema, `${t.name} has no outputSchema`);
    assert.ok(t.description.length > 80, `${t.name} description is too thin`);
  }
});

test('tool descriptions describe rather than command the model', () => {
  // Directory review rejects descriptions that steer the model. These are the
  // phrasings the old descriptions used.
  const steering = /\b(ALWAYS|NEVER|Do not|Do NOT|MUST|immediately)\b/;
  for (const t of tools) {
    assert.doesNotMatch(t.description, steering, `${t.name} description steers the model`);
  }
});

test('search and fetch match the shape research clients expect', async () => {
  const s = await client.callTool({ name: 'search', arguments: { query: 'food bank' } });
  assert.ok(!s.isError);
  const { results } = s.structuredContent;
  assert.ok(results.length > 0);
  for (const r of results) {
    assert.ok(r.id && r.title, 'result needs id and title');
    assert.match(r.url, /^https:\/\//, 'citation url must be absolute and non-empty');
  }
  assert.deepEqual(JSON.parse(s.content[0].text), s.structuredContent);

  const f = await client.callTool({ name: 'fetch', arguments: { id: results[0].id } });
  assert.ok(!f.isError);
  assert.equal(f.structuredContent.id, results[0].id);
  assert.ok(f.structuredContent.text.length > 50);
  assert.match(f.structuredContent.url, /^https:\/\//);
});

const CALLS = [
  ['search_resources', { query: 'food bank', area: 'Oakland', limit: 3 }],
  ['search_resources', { query: 'zzqx qqzv' }],
  ['get_resource', { id: 'alameda-food-bank' }],
  ['get_resource', { id: 'no-such-id' }],
  ['list_all_matching', { category: 'Museum Admission', area: 'San Mateo County' }],
  ['find_local_code', { query: 'parking', city: 'Oakland' }],
  ['find_local_code', { query: 'chickens', city: 'Atlantis' }],
  ['find_local_code', { query: 'security deposit' }],
  ['list_filters', {}],
  ['transit_directions', { destination: 'SFO', origin: 'Oakland' }],
  ['get_emergency_help', {}],
  ['get_emergency_help', { area: 'Daly City' }],
  ['get_emergency_help', { area: 'Fresno' }],
  ['search_resources', { query: 'I need a shelter tonight', area: 'Redwood City' }],
  ['get_resource', { id: 'haven-family-house' }],
];

for (const [name, args] of CALLS) {
  test(`${name} ${JSON.stringify(args)} returns text and valid structured content`, async () => {
    // callTool validates structuredContent against the tool's outputSchema.
    const r = await client.callTool({ name, arguments: args });
    assert.ok(!r.isError, r.content?.[0]?.text);
    assert.equal(r.content[0].type, 'text');
    assert.ok(r.content[0].text.length > 0, 'empty text result');
    assert.equal(typeof r.structuredContent, 'object');
  });
}

test('list_all_matching refuses to dump the whole corpus', async () => {
  const r = await client.callTool({ name: 'list_all_matching', arguments: {} });
  assert.equal(r.isError, true);
  assert.match(r.content[0].text, /at least one filter/);
});

test('over-long input is rejected with a clear error', async () => {
  const r = await client.callTool({
    name: 'search_resources',
    arguments: { query: 'x'.repeat(500) },
  });
  assert.equal(r.isError, true);
});

test('program results link to the Bay Navigator page', async () => {
  const r = await client.callTool({ name: 'get_resource', arguments: { id: 'alameda-food-bank' } });
  assert.equal(
    r.structuredContent.entry.pageUrl,
    'https://baynavigator.org/programs/alameda-food-bank'
  );
});

test('the ChatGPT plugin package matches this release', async () => {
  const { readFile } = await import('node:fs/promises');
  const read = async (p) => JSON.parse(await readFile(new URL(p, import.meta.url), 'utf8'));
  const plugin = await read('../chatgpt-plugin/plugin.json');
  const mcp = await read('../chatgpt-plugin/mcp.json');
  assert.equal(plugin.version, SERVER_VERSION, 'bump chatgpt-plugin/plugin.json with package.json');
  assert.equal(mcp.mcpServers.carl.url, 'https://baynavigator.org/mcp');
  const { test_cases: cases } = plugin.extensions['com.openai'].review;
  assert.equal(cases.positive.length, 5, 'OpenAI review requires exactly five positive cases');
  assert.equal(cases.negative.length, 3, 'OpenAI review requires exactly three negative cases');
  const names = new Set(tools.map((t) => t.name));
  for (const c of cases.positive) {
    for (const t of c.tools_triggered.split(',').map((s) => s.trim())) {
      assert.ok(names.has(t), `test case names unknown tool ${t}`);
    }
  }
  assert.ok(
    plugin.extensions['com.openai'].interface.shortDescription.length <= 30,
    'shortDescription is limited to 30 characters'
  );
});

test('get_emergency_help always includes 911, 988, and 2-1-1', async () => {
  const r = await client.callTool({ name: 'get_emergency_help', arguments: {} });
  const phones = new Set(r.structuredContent.national.map((h) => h.phone));
  for (const p of ['911', '988', '211']) assert.ok(phones.has(p), `missing ${p}`);
});

test('an area outside the Bay Area is reported, not silently dropped', async () => {
  const list = await client.callTool({ name: 'list_all_matching', arguments: { area: 'Fresno' } });
  assert.ok(!list.isError);
  assert.equal(list.structuredContent.total, 0);
  assert.match(list.content[0].text, /does not cover "Fresno"/);

  const s = await client.callTool({
    name: 'search_resources',
    arguments: { query: 'food bank', area: 'Fresno' },
  });
  assert.equal(s.structuredContent.results.length, 0);
  assert.match(s.content[0].text, /does not cover "Fresno"/);
});
