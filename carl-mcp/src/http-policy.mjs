/**
 * HTTP edge policy shared by both remote transports: the Azure Function
 * (http/src/functions/mcp.mjs) and the self-hosted Node server
 * (src/http-server.mjs). One copy, so the two cannot drift.
 *
 * PRIVACY: nothing here records a request. The rate limiter keeps a salted,
 * truncated hash of the client address in memory for one window and then
 * forgets it; the salt is random per process, so the hash cannot be joined to
 * anything outside this process. Request bodies are never read here.
 */

import crypto from 'node:crypto';

/**
 * Browser-based MCP clients (claude.ai, the MCP Inspector) need CORS. The data
 * is public and there are no cookies or credentials, so any origin is fine.
 */
export const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers':
    'Content-Type, Accept, Authorization, Mcp-Session-Id, MCP-Protocol-Version, Last-Event-ID',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id, MCP-Protocol-Version',
  'Access-Control-Max-Age': '86400',
};

/** Generous for JSON-RPC; blocks memory abuse. */
export const MAX_BODY_BYTES = 256 * 1024;

/**
 * Requests per client address per window, per instance.
 *
 * WHY SO HIGH: Claude and ChatGPT call connectors from their own servers, so
 * thousands of their users can share a handful of egress addresses. A limit
 * tuned for one person would throttle everyone on that host at once. This is a
 * guard against runaway loops and scripted abuse, not a per-user quota.
 */
export const RATE_LIMIT = Number(process.env.CARL_RATE_LIMIT || 600);
export const RATE_WINDOW_MS = Number(process.env.CARL_RATE_WINDOW_MS || 60_000);

const SALT = crypto.randomBytes(16);
const MAX_TRACKED = 50_000;

/** The first address in X-Forwarded-For, without a port. */
export function clientAddress(getHeader, fallback = '') {
  const raw =
    getHeader('cf-connecting-ip') ||
    String(getHeader('x-forwarded-for') || '')
      .split(',')[0]
      .trim() ||
    fallback ||
    '';
  // "1.2.3.4:5678" and "[::1]:5678" carry ports; bare IPv6 does not.
  const v6 = raw.match(/^\[([^\]]+)\](?::\d+)?$/);
  if (v6) return v6[1];
  if (/^\d+\.\d+\.\d+\.\d+:\d+$/.test(raw)) return raw.replace(/:\d+$/, '');
  return raw;
}

/**
 * Fixed-window limiter. Returns { allowed, retryAfterSeconds }.
 * Memory is bounded: when the table fills, expired windows are dropped, and if
 * that is not enough the table is cleared (failing open, never closed).
 */
export function createRateLimiter({ limit = RATE_LIMIT, windowMs = RATE_WINDOW_MS } = {}) {
  const windows = new Map();
  return function check(address, now = Date.now()) {
    if (!(limit > 0)) return { allowed: true, retryAfterSeconds: 0 };
    const key = crypto
      .createHash('sha256')
      .update(SALT)
      .update(String(address || 'unknown'))
      .digest('base64url')
      .slice(0, 16);

    if (windows.size >= MAX_TRACKED) {
      for (const [k, w] of windows) if (now - w.start >= windowMs) windows.delete(k);
      if (windows.size >= MAX_TRACKED) windows.clear();
    }

    let w = windows.get(key);
    if (!w || now - w.start >= windowMs) {
      w = { start: now, count: 0 };
      windows.set(key, w);
    }
    w.count += 1;
    if (w.count <= limit) return { allowed: true, retryAfterSeconds: 0 };
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((w.start + windowMs - now) / 1000)),
    };
  };
}

/** JSON-RPC error envelope for transport-level refusals. */
export function jsonRpcError(code, message) {
  return JSON.stringify({ jsonrpc: '2.0', error: { code, message }, id: null });
}

/**
 * Carl's transports are stateless, so there is no server-to-client stream to
 * open with GET and no session to end with DELETE. The Streamable HTTP spec
 * says a server without a GET stream answers 405.
 */
export const METHOD_NOT_ALLOWED = jsonRpcError(
  -32000,
  'Method not allowed. Carl is a stateless MCP server: send JSON-RPC requests with POST. ' +
    'Setup instructions: https://github.com/baytides/bay-navigator/blob/main/docs/carl-connect.md'
);

export const TOO_MANY_REQUESTS = jsonRpcError(-32000, 'Too many requests. Retry shortly.');
export const TOO_LARGE = jsonRpcError(-32600, 'Request body too large.');
