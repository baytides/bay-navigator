# Carl, the Bay Navigator MCP server

Carl is Bay Navigator's Bay Area community-resource assistant, packaged as a
[Model Context Protocol](https://modelcontextprotocol.io) server. Any AI assistant
that speaks MCP, including Claude and ChatGPT, can use Carl to answer Bay Area
questions from current, published data instead of from memory.

Carl brings the knowledge and the host assistant brings the language model. There is
no model to run and no GPU to pay for.

The public endpoint is `https://baynavigator.org/mcp`. It uses the Streamable HTTP
transport and needs no account or key. Setup steps for each assistant, and the
directory submission checklists, are in [docs/carl-connect.md](../docs/carl-connect.md).

## What Carl knows

| Source                 | Covers                                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------- |
| Bay Navigator programs | More than 800 programs: food, housing, health care, legal aid, transit, utilities, childcare, and immigration |
| Municipal ordinances   | Section text for the Bay Area cities that the weekly scrape covers                                            |
| California state code  | Sections on commonly asked topics, when the state-code sync has published them                                |
| Museum free admission  | Free days, resident programs, and library passes                                                              |
| Live conditions        | Air quality and weather for about 100 cities, and Bay Area team schedules                                     |
| Crisis lines           | 988, 2-1-1, domestic violence lines, LGBTQ+ youth lines, and county crisis teams                              |

Everything comes from public Bay Navigator data. The server rebuilds its index from
that data every six hours, so Carl is never staler than the website. `list_filters`
reports the current categories, areas, and covered cities, and `/health` reports
record counts by type.

## Tools

Every tool is read-only, returns Markdown text and matching `structuredContent`, and
declares an `outputSchema`.

| Tool                   | Purpose                                                                           |
| ---------------------- | --------------------------------------------------------------------------------- |
| `search_resources`     | Ranked search across programs, ordinances, and museum rules. The main entry point |
| `get_resource`         | The full record for one id: eligibility, how to apply, and contact details        |
| `list_all_matching`    | Every entry that matches a filter, for "which" and "list all" questions           |
| `find_local_code`      | City ordinance text, or state law when no city is given                           |
| `list_filters`         | Valid category, area, and city values, with counts                                |
| `transit_directions`   | Apple Maps, Google Maps, and 511 links, plus discounted-fare programs             |
| `get_local_conditions` | Air quality, weather, and heat or cold alerts for one city                        |
| `get_bay_area_sports`  | Records and schedules for Bay Area professional teams                             |
| `get_emergency_help`   | Verified crisis and emergency contacts                                            |
| `search` and `fetch`   | The id-and-link search pair that ChatGPT deep research and company knowledge use  |

Try prompts such as these:

> My hours got cut and I am short on groceries in Oakland this week.

> What are Oakland's rules for amplified sound permits?

> Which San Mateo County museums take Museums for All?

## Privacy

Carl has no accounts, stores nothing about the people who use it, and never logs tool
arguments or request bodies. Failures are logged by error class and code location
only, because an error message can quote the query. The rate limiter holds a salted
hash of the client address in memory for one minute. The Bay Navigator privacy policy
is at <https://baynavigator.org/privacy>.

## Design notes

**Grounded by construction.** Every result carries its source URL, its Bay Navigator
page, and a corpus `id`, so the host model can cite and drill down rather than
paraphrase.

**A no-match is never silent.** An empty result invites the host model to invent an
answer, and an invented food bank address sends someone to a locked door. The
no-match response states that nothing was found and offers 2-1-1, 988, and 911. See
`src/guidance.mjs`.

**A partial page says so.** Search results state how many entries matched in total,
so the host model does not present eight results as the whole set. `list_all_matching`
returns the complete set and says when it hits its cap.

**Descriptions describe.** Tool descriptions state what each tool does. Guidance on
when to use which tool lives in the server instructions, with the routing rules in
the first 512 characters. Both connector directories reject descriptions that try to
steer the model.

**One retrieval contract, three implementations.**
`scripts/generate/lib/knowledge-pack.cjs` defines `searchCorpus()` as the retrieval
contract. `LocalRetrievalService.swift` mirrors it on Apple devices, and this package
imports a vendored copy of the builder, so candidate selection is the same on the web,
on Apple devices, and over MCP. `npm test` fails if the vendored copy drifts; run
`npm run sync:contract` after changing the builder.

**One deliberate divergence.** The shared contract matches any query token with a
prefix query, which suits clients that correct spelling with a language model before
searching. An MCP host forwards raw words, so `src/corpus.mjs` adds a precision floor
and a light re-rank after the contract runs:

- Generic words such as "assistance", "eligibility", and "ordinance" do not count as
  evidence of relevance.
- Tokens match at word starts, so "rental" does not match "parental".
- A match in the title or body outranks a match found only in keywords.
- Entries for the requested area rank above Bay-Area-wide and statewide entries.

`CARL_RELEVANCE_RATIO` sets the floor. `0` restores the contract's order.

## Run it yourself

Requires Node 22.5 or later, for the built-in `node:sqlite` module.

```bash
cd carl-mcp
npm ci
npm start                 # stdio server, for desktop clients
PORT=8080 npm run start:http   # Streamable HTTP at /mcp, health at /health
```

The first run builds the index from live data in about six seconds and caches it.
The HTTP server is stateless, so it scales horizontally without session affinity.

## Deployment

The hosted server is the `baynavigator-carl-mcp` Azure Function App (Linux
Consumption, Node 22), built from `http/`. A Cloudflare Worker in
`infrastructure/cloudflare/mcp-proxy/` serves it at `baynavigator.org/mcp`.

`.github/workflows/deploy-carl-mcp.yml` tests every pull request that touches
`carl-mcp/` and deploys `main` over OIDC with `scripts/deploy-azure.sh`. The script
waits until `/health` reports the new package version, so a stale build cannot pass.
To deploy by hand, sign in with `az login` and run the script.
`CARL_DRY_RUN=1` stages and checks the bundle without deploying.

## Configuration

| Variable                | Default                               | Purpose                                                                                                                                  |
| ----------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `CARL_DATA_BASE`        | `https://baynavigator.org/data`       | Primary site data root. Program page links derive from its origin.                                                                       |
| `CARL_DATA_FALLBACK`    | the Static Web App origin             | Tried when the primary refuses the request.                                                                                              |
| `CARL_MUNI_BASE`        | Azure Blob municipal-codes container  | Ordinance text.                                                                                                                          |
| `CARL_CACHE_TTL_MS`     | `21600000` (six hours)                | How long a built index stays fresh.                                                                                                      |
| `CARL_CACHE_DIR`        | `$XDG_CACHE_HOME`/`~/.cache/carl-mcp` | Index cache. Created with mode `0700`, and refused in favor of an in-memory build if it is a symlink or owned by another user.           |
| `CARL_RELEVANCE_RATIO`  | `0.5`                                 | Precision floor. `0` disables the floor and the re-rank.                                                                                 |
| `CARL_FETCH_TIMEOUT_MS` | `20000`                               | Per-request network timeout.                                                                                                             |
| `CARL_RATE_LIMIT`       | `600`                                 | Requests per client address per minute, per instance. Hosts share egress addresses across many users, so keep it high. `0` turns it off. |
| `CARL_ALLOWED_HOSTS`    | unset                                 | Azure only. A comma-separated Host header allowlist that turns on DNS-rebinding protection.                                              |
| `CARL_VERBOSE`          | unset                                 | `1` prints stdio diagnostics to stderr.                                                                                                  |

**Why the fallback exists.** `baynavigator.org` is behind Cloudflare, which challenges
traffic from datacenter networks. A laptop gets `200`, and the identical request from
an Azure Function gets `403`. The Static Web App's own hostname serves the same files
without Cloudflare in front.

**Why `/data` and not `/api`.** Azure Static Web Apps reserves `/api/*` for its
Functions backend, so the site build moves the JSON to `/data/*`. The site's
`metadata.json` still lists `/api/...` paths, and those return 500.

## Development

```bash
npm test                  # unit, protocol, and HTTP tests
npm run inspect           # MCP Inspector against the stdio server
npm run sync:contract     # re-vendor the retrieval contract
CARL_VERBOSE=1 npm start  # stdio server with diagnostics
```

The tests build the index from live public data, so they also catch an upstream feed
that has gone empty. `test/server.test.mjs` checks every tool's title, annotations,
output schema, and description through a real MCP client.

## Caveats

- Ordinance coverage depends on the weekly scrape (`scripts/deep-scrape-municipal-codes.cjs`).
  For a city without coverage, `find_local_code` says so and lists the covered cities.
- Carl is not a caseworker. Programs close and rules change, so every answer links to
  its source, and 2-1-1 is the human fallback throughout.
- Carl has no memory and no personalization. It receives only the tool arguments the
  host sends.

## License

MIT. Data remains subject to [LICENSE-DATA](../LICENSE-DATA) in the main repository.
