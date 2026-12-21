#!/usr/bin/env bash
#
# Deploy the Carl MCP server to its Azure Function App.
#
# Used both by hand and by .github/workflows/deploy-carl-mcp.yml. The awkward
# step is the `file:..` dependency: `npm install` symlinks @baytides/carl-mcp
# out of the bundle, and `--install-links` does NOT prevent that when the
# source sits in the same tree, so a plain zip deploys a dangling link and the
# app boots with "Cannot find package '@baytides/carl-mcp'". The symlink is
# replaced with a real copy below.
#
# The app is Linux Consumption with basic publishing credentials disabled.
# `config-zip` still works because on this plan it uploads the package to blob
# storage and sets WEBSITE_RUN_FROM_PACKAGE, which needs Azure RBAC rather than
# SCM credentials.
#
# Usage:
#   carl-mcp/scripts/deploy-azure.sh            test, stage, deploy, verify
#   CARL_SKIP_TESTS=1 carl-mcp/scripts/deploy-azure.sh   when CI already ran them
#   CARL_DRY_RUN=1 carl-mcp/scripts/deploy-azure.sh      stage and check, no deploy
set -euo pipefail

APP="${CARL_MCP_APP:-baynavigator-carl-mcp}"
GROUP="${CARL_MCP_GROUP:-baytides-rg}"
PUBLIC_URL="${CARL_MCP_URL:-https://baynavigator.org/mcp}"
HEALTH_URL="${CARL_MCP_HEALTH_URL:-https://$APP.azurewebsites.net/health}"

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
CARL="$ROOT/carl-mcp"
WORK="$(mktemp -d)"
STAGE="$WORK/stage"
ZIP="$WORK/mcp-deploy.zip"
trap 'rm -rf "$WORK"' EXIT
mkdir -p "$STAGE"

VERSION="$(node -p "require('$CARL/package.json').version")"

if [ "${CARL_SKIP_TESTS:-0}" != "1" ]; then
  echo "→ Running tests before shipping"
  (cd "$CARL" && npm test >/dev/null) || { echo "tests failed, not deploying"; exit 1; }
fi

# A unique id for this deploy. /health reports it, so the wait below can tell
# this build from the one it replaces even when package.json's version did not
# change (it usually does not between commits).
COMMIT="${GITHUB_SHA:-$(git -C "$ROOT" rev-parse HEAD 2>/dev/null || echo local)}"
BUILD_ID="${COMMIT:0:12}-$(date -u +%Y%m%dT%H%M%SZ)"

echo "→ Staging carl-mcp $VERSION ($BUILD_ID)"
# Mirror the repository layout so http/package.json's "file:.." and both
# committed lockfiles resolve exactly as they did when the tests ran.
mkdir -p "$STAGE/carl-mcp/http"
cp -R "$CARL/package.json" "$CARL/package-lock.json" "$CARL/src" "$STAGE/carl-mcp/"
cp -R "$CARL/http/host.json" "$CARL/http/package.json" "$CARL/http/package-lock.json" \
  "$CARL/http/src" "$STAGE/carl-mcp/http/"
printf '{"build":"%s"}\n' "$BUILD_ID" > "$STAGE/carl-mcp/src/build-info.json"

echo "→ Installing pinned production dependencies"
# npm ci, not npm install: the bundle gets the versions the tests ran against,
# not whatever the semver ranges resolve to on deploy day.
(cd "$STAGE/carl-mcp" && npm ci --omit=dev --ignore-scripts --no-audit --no-fund >/dev/null)
(cd "$STAGE/carl-mcp/http" && npm ci --omit=dev --ignore-scripts --no-audit --no-fund >/dev/null)

# npm links file: deps; replace the link with a real copy (with its own pinned
# node_modules) or the zip carries a broken link and the app fails to start.
APPDIR="$STAGE/carl-mcp/http"
PKG="$APPDIR/node_modules/@baytides/carl-mcp"
rm -f "$PKG"
mkdir -p "$PKG"
cp -R "$STAGE/carl-mcp/package.json" "$STAGE/carl-mcp/src" "$STAGE/carl-mcp/node_modules" "$PKG/"
if [ -L "$PKG" ]; then
  echo "@baytides/carl-mcp is still a symlink, so the deploy would boot broken."
  exit 1
fi

# Fail here, not in production, if the bundle cannot load its entry point.
(cd "$APPDIR" && node -e "import('@baytides/carl-mcp').then(m => { if (!m.createCarlServer) process.exit(1) })") \
  || { echo "the staged bundle cannot import @baytides/carl-mcp"; exit 1; }

echo "→ Zipping"
(cd "$APPDIR" && zip -qr "$ZIP" . -x "*.DS_Store")
echo "   $(du -h "$ZIP" | cut -f1)"

if [ "${CARL_DRY_RUN:-0}" = "1" ]; then
  echo "Dry run: staged and verified the bundle, not deploying."
  exit 0
fi

echo "→ Deploying to $APP ($GROUP)"
az functionapp deployment source config-zip \
  -g "$GROUP" -n "$APP" --src "$ZIP" --build-remote false >/dev/null

# A 200 proves only that something is running: a stale build answers just as
# happily, and so does the same version number. /health reports the build id,
# so wait for this one.
echo "→ Waiting for build $BUILD_ID to answer at $HEALTH_URL"
for _ in $(seq 1 30); do
  LIVE=$(curl -sS --max-time 20 "$HEALTH_URL" 2>/dev/null \
    | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log(JSON.parse(s).build||"")}catch{console.log("")}})')
  if [ "$LIVE" = "$BUILD_ID" ]; then
    TOOLS=$(curl -sS --max-time 20 -X POST "$PUBLIC_URL" \
      -H 'Content-Type: application/json' \
      -H 'Accept: application/json, text/event-stream' \
      -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' 2>/dev/null \
      | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log((JSON.parse(s).result.tools||[]).length)}catch{console.log(0)}})')
    echo "carl-mcp $VERSION ($BUILD_ID) is live; $PUBLIC_URL serves ${TOOLS:-0} tools"
    [ "${TOOLS:-0}" -gt 0 ] && exit 0
    echo "but $PUBLIC_URL did not list tools. Check the Cloudflare Worker."
    exit 1
  fi
  sleep 8
done

echo "Deployed, but $HEALTH_URL never reported build $BUILD_ID (last: ${LIVE:-none}). Check:"
echo "    az webapp log tail -g $GROUP -n $APP"
exit 1
