/**
 * Carl over Streamable HTTP: the remote transport, as an Azure Function.
 *
 * WHY BOTH TRANSPORTS: stdio covers desktop clients that spawn a local
 * process. Web clients such as claude.ai and ChatGPT can only reach a URL, so
 * they need this. The public URL is https://baynavigator.org/mcp, which a
 * Cloudflare Worker (infrastructure/cloudflare/mcp-proxy) forwards here.
 *
 * STATELESS BY DESIGN: a Functions consumption plan scales across instances
 * with no request affinity, so a session created on instance A would 404 on
 * instance B. Omitting `sessionIdGenerator` puts the transport in stateless
 * mode: a fresh server per request, no cross-request state. Carl is read-only,
 * so there is nothing to keep anyway.
 *
 * The corpus is the expensive part (~6s to build). It is cached on the
 * instance's local disk and in module scope, so only the first request after a
 * cold start pays for it.
 *
 * PRIVACY: request bodies (which hold the query text) are never logged. Only
 * failures are logged, by error class and location.
 */

import { app } from '@azure/functions';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { createCarlServer, healthReport, warmUp } from '@baytides/carl-mcp';
import {
  CORS_HEADERS,
  MAX_BODY_BYTES,
  METHOD_NOT_ALLOWED,
  TOO_LARGE,
  TOO_MANY_REQUESTS,
  clientAddress,
  createRateLimiter,
  fromTrustedProxy,
  jsonRpcError,
} from '@baytides/carl-mcp/http-policy';

// Module scope survives between invocations on a warm instance.
warmUp({ log: (m) => console.log(`[carl] ${m}`) });
const rateLimiter = createRateLimiter();

/** Hosts permitted in the Host header; blocks DNS-rebinding attacks. */
const ALLOWED_HOSTS = (process.env.CARL_ALLOWED_HOSTS || '')
  .split(',')
  .map((h) => h.trim())
  .filter(Boolean);

const json = (status, body, extra = {}) => ({
  status,
  headers: { 'content-type': 'application/json', ...CORS_HEADERS, ...extra },
  body,
});

/** Copy a fetch Response, adding CORS headers. The body streams through. */
function withCors(response) {
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(CORS_HEADERS)) headers.set(k, v);
  return new Response(response.body, { status: response.status, headers });
}

async function handler(request, context) {
  const log = (m) => context.log(`[carl] ${m}`);

  if (request.method === 'OPTIONS') return { status: 204, headers: CORS_HEADERS };
  if (request.method !== 'POST') return json(405, METHOD_NOT_ALLOWED, { allow: 'POST, OPTIONS' });

  // The function's own hostname is public, so forwarding headers are only
  // believed from the Cloudflare Worker, which proves itself with
  // CARL_PROXY_SECRET. Until that secret is configured on both sides
  // (fromTrustedProxy returns null), the previous behavior is kept so the
  // production limiter does not suddenly pool every Worker request together.
  const getHeader = (h) => request.headers.get(h);
  const proxied = fromTrustedProxy(getHeader);
  const verdict = rateLimiter(clientAddress(getHeader, { trusted: proxied !== false }));
  if (!verdict.allowed) {
    return json(429, TOO_MANY_REQUESTS, { 'retry-after': String(verdict.retryAfterSeconds) });
  }
  if (Number(request.headers.get('content-length') || 0) > MAX_BODY_BYTES) {
    return json(413, TOO_LARGE);
  }

  // A fresh server and transport per request: required for stateless mode, and
  // it keeps one malformed request from poisoning later ones.
  const server = createCarlServer({ log });
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined, // stateless
    enableJsonResponse: true, // plain JSON replies; no SSE stream to keep open
    // Content-Length is optional, so the header check above misses chunked
    // bodies. The transport counts bytes as it reads; hold it to our limit
    // rather than the SDK's 4 MiB default.
    maxRequestBodySize: MAX_BODY_BYTES,
    ...(ALLOWED_HOSTS.length
      ? { enableDnsRebindingProtection: true, allowedHosts: ALLOWED_HOSTS }
      : {}),
  });

  try {
    await server.connect(transport);
    return withCors(await transport.handleRequest(request.request ?? request));
  } catch (err) {
    log(`request failed: ${err.name}`);
    return json(500, jsonRpcError(-32603, 'Internal server error'));
  } finally {
    // Stateless: nothing should outlive the response.
    await transport.close().catch(() => {});
    await server.close().catch(() => {});
  }
}

app.http('mcp', {
  route: 'mcp',
  methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
  authLevel: 'anonymous', // public civic data; no secrets behind this
  handler,
});

/** Liveness probe that also reports what the corpus holds. */
app.http('health', {
  route: 'health',
  methods: ['GET'],
  authLevel: 'anonymous',
  handler: async () => {
    try {
      return json(200, JSON.stringify(await healthReport()));
    } catch (err) {
      console.log(`[carl] health failed: ${err?.name || 'Error'}`);
      return json(503, JSON.stringify({ ok: false, error: 'corpus unavailable' }));
    }
  },
});
