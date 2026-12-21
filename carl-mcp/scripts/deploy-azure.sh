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

echo "→ Staging carl-mcp $VERSION"
cp -R "$CARL/http/host.json" "$CARL/http/package.json" "$CARL/http/src" "$STAGE/"
mkdir -p "$STAGE/carl-mcp"
cp -R "$CARL/package.json" "$CARL/src" "$STAGE/carl-mcp/"

# Repoint the file: dependency at the copy we just staged.
node -e '
  const fs = require("fs");
  const p = process.argv[1] + "/package.json";
  const d = JSON.parse(fs.readFileSync(p, "utf8"));
  d.dependencies["@baytides/carl-mcp"] = "file:./carl-mcp";
  fs.writeFileSync(p, JSON.stringify(d, null, 2));
' "$STAGE"

echo "→ Installing production dependencies"
(cd "$STAGE" && npm install --omit=dev --no-audit --no-fund >/dev/null)

# npm symlinks file: deps even with --install-links; replace with a real copy or
# the zip carries a broken link and the function app fails to start.
rm -f "$STAGE/node_modules/@baytides/carl-mcp"
cp -R "$STAGE/carl-mcp" "$STAGE/node_modules/@baytides/carl-mcp"
rm -rf "$STAGE/carl-mcp"
if [ -L "$STAGE/node_modules/@baytides/carl-mcp" ]; then
  echo "@baytides/carl-mcp is still a symlink, so the deploy would boot broken."
  exit 1
fi

# Fail here, not in production, if the bundle cannot load its entry point.
(cd "$STAGE" && node -e "import('@baytides/carl-mcp').then(m => { if (!m.createCarlServer) process.exit(1) })") \
  || { echo "the staged bundle cannot import @baytides/carl-mcp"; exit 1; }

echo "→ Zipping"
(cd "$STAGE" && zip -qr "$ZIP" . -x "*.DS_Store")
echo "   $(du -h "$ZIP" | cut -f1)"

if [ "${CARL_DRY_RUN:-0}" = "1" ]; then
  echo "Dry run: staged and verified the bundle, not deploying."
  exit 0
fi

echo "→ Deploying to $APP ($GROUP)"
az functionapp deployment source config-zip \
  -g "$GROUP" -n "$APP" --src "$ZIP" --build-remote false >/dev/null

# A 200 proves only that something is running: a stale build answers just as
# happily. /health reports the package version, so wait for this one.
echo "→ Waiting for $VERSION to answer at $HEALTH_URL"
for _ in $(seq 1 30); do
  LIVE=$(curl -sS --max-time 20 "$HEALTH_URL" 2>/dev/null \
    | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log(JSON.parse(s).version||"")}catch{console.log("")}})')
  if [ "$LIVE" = "$VERSION" ]; then
    TOOLS=$(curl -sS --max-time 20 -X POST "$PUBLIC_URL" \
      -H 'Content-Type: application/json' \
      -H 'Accept: application/json, text/event-stream' \
      -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' 2>/dev/null \
      | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log((JSON.parse(s).result.tools||[]).length)}catch{console.log(0)}})')
    echo "carl-mcp $VERSION is live; $PUBLIC_URL serves ${TOOLS:-0} tools"
    [ "${TOOLS:-0}" -gt 0 ] && exit 0
    echo "but $PUBLIC_URL did not list tools. Check the Cloudflare Worker."
    exit 1
  fi
  sleep 8
done

echo "Deployed, but $HEALTH_URL never reported $VERSION (last: ${LIVE:-none}). Check:"
echo "    az webapp log tail -g $GROUP -n $APP"
exit 1
