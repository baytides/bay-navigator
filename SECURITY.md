# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability, please report it responsibly:

1. **Do NOT open a public issue**
2. Email details to the maintainers via [GitHub Security Advisories](../../security/advisories/new)
3. Include steps to reproduce, impact assessment, and any suggested fixes

We will acknowledge receipt within 48 hours and aim to release a fix within 7 days for critical issues.

## Supported Versions

| Version           | Supported   |
| ----------------- | ----------- |
| Latest (`main`)   | Yes         |
| Previous releases | Best effort |

## Security Measures

### Hosting & Infrastructure

- **Azure Static Web Apps** with global CDN and DDoS protection
- **Cloudflare** (Project Galileo) provides additional CDN, WAF, and DDoS mitigation
- **HTTPS/TLS 1.3** enforced with HSTS preload (1 year)
- **Tor hidden service** available for censorship-resistant access

### Content Security Policy

Strict CSP headers limit resource loading to explicitly allowed origins:

- `default-src 'self'`
- `script-src` allowlist: first-party only, plus Cloudflare Insights
- `connect-src` allowlist: the forms endpoint, Azure Functions, the Carl MCP server, Azure Blob Storage, Nominatim, Cloudflare Insights, and 511.org
- `frame-src 'none'`
- `object-src 'none'` and `base-uri 'self'`
- `frame-ancestors 'none'` (no embedding)
- `upgrade-insecure-requests` enforced

Known limitation: `script-src` still includes `'unsafe-inline'`, because the site
is statically hosted and ships inline island scripts that cannot carry a
per-request nonce. Moving to hashed inline scripts is tracked as future work.

### Additional Security Headers

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Embedder-Policy: credentialless`
- `Permissions-Policy` restricts camera, microphone, geolocation, payment APIs

### Code Security

- **CodeQL** analysis on every push and PR, plus weekly scheduled scans
- **OSV-Scanner** for dependency vulnerability detection on PRs and weekly
- **Dependabot** automated dependency updates with auto-merge for patches, covering
  the site, Azure Functions, scripts, GitHub Actions, Flutter packages, and the
  Tor proxy Docker image
- **Least-privilege `GITHUB_TOKEN`** — every workflow declares an explicit
  `permissions` block
- **Pre-commit hooks** via Husky for local linting

### Data Privacy

- **No user accounts, no cookies, no tracking pixels**
- **No personal data collected or stored**
- **No analytics service.** The self-hosted Plausible instance was retired in
  September 2026, and the site ships no analytics script of its own.
- **GPS coordinates never leave the device** — all distance calculations are client-side
- Mobile crash reporting (Sentry) is opt-in only

### AI Services (Carl)

- **Bay Navigator runs no language model.** The self-hosted model server was
  retired in September 2026.
- **In the apps**, Carl runs on the device through Apple Intelligence, so
  questions do not leave the device.
- **Everywhere else**, Carl is an MCP server
  (`baynavigator-carl-mcp.azurewebsites.net/mcp`) that AI chat clients call.
  The server exposes read-only search over public program data, municipal
  codes, and crisis resources. It logs only request failures, and it receives
  only the search parameters the client sends, not the conversation.

### Azure Functions

- Function-level authorization keys for sensitive endpoints
- Azure managed identities where possible
- No secrets in code — all credentials via GitHub Secrets or Azure Key Vault

## Scope

The following are in scope for security reports:

- baynavigator.org (web application)
- Azure Functions endpoints
- The Carl MCP server (baynavigator-carl-mcp.azurewebsites.net)
- Mobile applications (iOS, Android)
- GitHub Actions workflows
- Infrastructure-as-code (Bicep templates)

## Out of Scope

- Third-party services we link to (program websites)
- Denial of service attacks
