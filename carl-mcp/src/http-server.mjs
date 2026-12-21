#!/usr/bin/env node
/**
 * Self-hostable Streamable HTTP transport: `node src/http-server.mjs`.
 *
 * The same MCP server as stdio, reachable over a URL. Use this for Docker, a
 * VM, or any host that is not Azure Functions (which has its own thin wrapper
 * in http/src/functions/mcp.mjs). Both apply the policy in http-policy.mjs.
 *
 * Stateless, like the Functions build: a fresh server per request, so the
 * process can sit behind any load balancer without session affinity. Carl is
 * read-only, so there is no state worth keeping between calls.
 */

import http from 'node:http';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { createCarlServer, healthReport, warmUp } from './server.mjs';
import {
  CORS_HEADERS,
  MAX_BODY_BYTES,
  METHOD_NOT_ALLOWED,
  TOO_LARGE,
  TOO_MANY_REQUESTS,
  BodyTooLarge,
  clientAddress,
  createRateLimiter,
  jsonRpcError,
} from './http-policy.mjs';

const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || '0.0.0.0';
const MCP_PATH = process.env.CARL_MCP_PATH || '/mcp';

const log = (msg) => process.stderr.write(`[carl] ${msg}\n`);

/**
 * Believe X-Forwarded-For and CF-Connecting-IP only when this server sits
 * behind a proxy that overwrites them. Exposed directly, a client could set
 * them and get a fresh rate-limit bucket on every request.
 */
const TRUST_PROXY = process.env.CARL_TRUST_PROXY === '1';

/** Read and parse a JSON body, rejecting oversized payloads. */
function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY_BYTES) {
        reject(new BodyTooLarge('request body too large'));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) return resolve(undefined);
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new SyntaxError('invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function send(res, status, body, extra = {}) {
  res.writeHead(status, { 'content-type': 'application/json', ...CORS_HEADERS, ...extra });
  res.end(body);
}

export function createHttpServer({
  rateLimiter = createRateLimiter(),
  trustProxy = TRUST_PROXY,
} = {}) {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

    if (req.method === 'OPTIONS') {
      res.writeHead(204, CORS_HEADERS);
      res.end();
      return;
    }

    if (url.pathname === '/health') {
      try {
        send(res, 200, JSON.stringify(await healthReport()));
      } catch (err) {
        log(`health failed: ${err?.name || 'Error'}`);
        send(res, 503, JSON.stringify({ ok: false, error: 'corpus unavailable' }));
      }
      return;
    }

    if (url.pathname !== MCP_PATH) {
      send(res, 404, jsonRpcError(-32601, `Not found. The MCP endpoint is ${MCP_PATH}`));
      return;
    }

    if (req.method !== 'POST') {
      send(res, 405, METHOD_NOT_ALLOWED, { allow: 'POST, OPTIONS' });
      return;
    }

    const address = clientAddress((h) => req.headers[h], {
      peer: req.socket.remoteAddress,
      trusted: trustProxy,
    });
    const verdict = rateLimiter(address);
    if (!verdict.allowed) {
      send(res, 429, TOO_MANY_REQUESTS, { 'retry-after': String(verdict.retryAfterSeconds) });
      return;
    }

    if (Number(req.headers['content-length'] || 0) > MAX_BODY_BYTES) {
      send(res, 413, TOO_LARGE);
      return;
    }

    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      if (err instanceof BodyTooLarge) send(res, 413, TOO_LARGE);
      else send(res, 400, jsonRpcError(-32700, 'Parse error: invalid JSON'));
      return;
    }

    const server = createCarlServer({ log });
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined, // stateless
      enableJsonResponse: true,
    });
    for (const [k, v] of Object.entries(CORS_HEADERS)) res.setHeader(k, v);

    try {
      await server.connect(transport);
      await transport.handleRequest(req, res, body);
    } catch (err) {
      log(`request failed: ${err.name}`);
      if (!res.headersSent) send(res, 500, jsonRpcError(-32603, 'Internal server error'));
      else res.end();
    } finally {
      await transport.close().catch(() => {});
      await server.close().catch(() => {});
    }
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  warmUp({ log });
  const server = createHttpServer();
  server.listen(PORT, HOST, () => log(`carl-mcp listening on http://${HOST}:${PORT}${MCP_PATH}`));
  for (const sig of ['SIGINT', 'SIGTERM']) {
    process.on(sig, () => server.close(() => process.exit(0)));
  }
}
