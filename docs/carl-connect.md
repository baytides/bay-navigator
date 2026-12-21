# Connect Carl to your AI assistant

Carl is Bay Navigator's assistant for free and low-cost help in the San Francisco Bay
Area. Carl runs as an MCP server, so you can add it to an AI assistant you already
use, such as Claude or ChatGPT. Your assistant then answers Bay Area questions from
Bay Navigator's directory, with phone numbers, addresses, and source links.

| Setting        | Value                          |
| -------------- | ------------------------------ |
| Server URL     | `https://baynavigator.org/mcp` |
| Transport      | Streamable HTTP                |
| Authentication | None                           |

Carl only reads public directory data. It has no accounts and does not keep what you
ask. Your conversation itself is handled by your assistant's provider under that
provider's privacy policy. See the [Bay Navigator privacy policy](https://baynavigator.org/privacy)
for details.

## Connect Carl in Claude

### Claude on the web, desktop, and mobile

A connector you add on claude.ai is available in the Claude desktop and mobile apps
under the same account. The Free plan allows one custom connector.

1. Open the [Connectors directory](https://claude.ai/customize/connectors).
2. Select **Add**, then **Add custom connector**.
3. Enter `Carl` as the name and `https://baynavigator.org/mcp` as the URL, then select
   **Continue** if the dialog shows it.
4. Leave the sign-in setting at **No sign-in**, then select **Add**.
5. In a chat, select the **+** button, open **Connectors**, and turn on **Carl**.

On a Team or Enterprise plan, an Owner adds the connector for the whole organization
under [Organization settings > Connectors](https://claude.ai/admin-settings/connectors)
with **Add**, choosing a custom connector of type **Web**. Members then find Carl in
their connectors, labeled as custom.

### Claude Code

Run this command in a terminal:

```bash
claude mcp add --transport http carl https://baynavigator.org/mcp
```

Add `--scope user` to make Carl available in every project. To share Carl with a team
through a repository, add this to the project's `.mcp.json` file:

```json
{
  "mcpServers": {
    "carl": {
      "type": "http",
      "url": "https://baynavigator.org/mcp"
    }
  }
}
```

## Connect Carl in ChatGPT

Custom MCP servers in ChatGPT need developer mode. If the option in step 2 does not
appear, turn on **Developer mode** in ChatGPT's settings, in the advanced section for
apps and connectors. On a workspace plan, an admin may need to allow it.

1. Open [ChatGPT Plugins](https://chatgpt.com/plugins).
2. Select the **+** button, then **Add custom MCP server**.
3. Enter `Carl` as the name. Under **Connection**, enter `https://baynavigator.org/mcp`
   as the **Server URL**.
4. Set authentication to **No authentication**.
5. Read the warning, select **I understand and want to continue**, and then select
   **Create as a plugin**.
6. Install the plugin from your personal plugins.
7. In a chat, type `@`, choose **Carl**, and ask your question.

Workspace admins can add Carl for everyone from the Admin console under **Plugins** >
**Add** > **Create MCP plugin**.

## Connect Carl in other MCP clients

Any client that supports remote MCP servers over Streamable HTTP can use the server
URL with no authentication.

**Visual Studio Code:**

```bash
code --add-mcp '{"name":"carl","type":"http","url":"https://baynavigator.org/mcp"}'
```

**Cursor**, in `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "carl": { "url": "https://baynavigator.org/mcp" }
  }
}
```

**A client that only runs local servers over stdio** can run Carl from a clone of this
repository. Carl needs Node 22.5 or later.

```bash
git clone https://github.com/baytides/bay-navigator.git
cd bay-navigator/carl-mcp && npm ci
```

Then configure the client to run `node` with the argument
`/path/to/bay-navigator/carl-mcp/src/bin.mjs`. For Claude Desktop, that entry in
`claude_desktop_config.json` reads as follows:

```json
{
  "mcpServers": {
    "carl": {
      "command": "node",
      "args": ["/path/to/bay-navigator/carl-mcp/src/bin.mjs"]
    }
  }
}
```

## Check the connection

Ask your assistant a question such as "Where can I get free groceries in Oakland?"
It should call Carl's `search_resources` tool and answer with the Alameda County
Community Food Bank and its phone number.

To test the server without an assistant, use the MCP Inspector:

```bash
npx @modelcontextprotocol/inspector --cli https://baynavigator.org/mcp --transport http --method tools/list
```

The health check at <https://baynavigator-carl-mcp.azurewebsites.net/health> reports
the server version and how many records it holds.

## What Carl can do

| Tool                   | Answers questions such as                               |
| ---------------------- | ------------------------------------------------------- |
| `search_resources`     | "Is there rental assistance in San Jose?"               |
| `get_resource`         | "How do I apply for that program?"                      |
| `list_all_matching`    | "Which San Mateo County museums take Museums for All?"  |
| `find_local_code`      | "What are Oakland's rules for amplified sound permits?" |
| `get_local_conditions` | "Is the air safe to be outside in Richmond today?"      |
| `transit_directions`   | "How do I get to SFO by public transit?"                |
| `get_emergency_help`   | Crisis lines, when someone may be unsafe                |
| `get_bay_area_sports`  | "When do the Warriors play next?"                       |
| `list_filters`         | "What does Bay Navigator cover?"                        |
| `search` and `fetch`   | ChatGPT deep research and company knowledge             |

## Directory submission checklists

These steps are for the Bay Navigator team. A directory listing lets people add Carl
without entering a URL.

### Before either submission

- [ ] Merge `refresh/dec-2026` to `main` and run the **Deploy Carl MCP** workflow.
      Confirm that `/health` reports the new build id and that `tools/list` returns
      eleven tools.
- [ ] Set the same random value as `CARL_PROXY_SECRET` in the Cloudflare Worker
      (`wrangler secret put CARL_PROXY_SECRET`) and in the Azure Function's app
      settings. Without it, the Function trusts forwarded client addresses, and the rate
      limit can be bypassed.
- [ ] Confirm that the deploy identity (`AZURE_CLIENT_ID`) can deploy to the
      `baynavigator-carl-mcp` Function app and write to `carlmcpstorage`.
- [ ] Confirm that Cloudflare does not challenge or block requests to
      `baynavigator.org/mcp` from datacenter networks. Both Anthropic and OpenAI call
      the server from their own infrastructure, and the zone already challenges
      datacenter traffic to other paths. If a rule must stay, allowlist Anthropic's
      published outbound addresses
      (<https://platform.claude.com/docs/en/api/ip-addresses>) for `/mcp` only.
- [x] The privacy policy section on using Carl inside another assistant has the stable
      anchor `https://baynavigator.org/privacy#carl-mcp`.

### Submit to the Claude Connectors Directory

- [ ] Add Carl as a custom connector, as described above, and call every tool from a
      conversation.
- [ ] Run every tool once through the MCP Inspector.
- [ ] Open the developer portal at <https://claude.ai/directory/manage>, select
      **Submit new**, and choose **MCP connector**. Any paid Claude plan can submit.
- [ ] **Connection:** enter `https://baynavigator.org/mcp`.
- [ ] **Tools:** confirm that no tool is flagged for a missing title or annotation.
- [ ] **Listing:** use the values in [Listing text](#listing-text) below, the
      documentation URL `https://baynavigator.org/chat`, the privacy policy URL
      `https://baynavigator.org/privacy#carl-mcp`, the support contact
      `https://github.com/baytides/bay-navigator/issues`, and the icon at
      `plugins/bay-navigator/assets/icon.png`. The URL slug is permanent once
      published; use `bay-navigator`.
- [ ] **Use cases:** users need nothing before connecting. Carl only reads.
- [ ] **Authentication:** choose no sign-in.
- [ ] **Data handling:** the API is Bay Navigator's own. Carl handles no personal
      health data and no sponsored content.
- [ ] **Compliance:** accept the seven policy acknowledgments, then submit.
- [ ] After approval, select **Publish** on the listing's page in the portal.

### Submit the Claude plugin

The plugin in `plugins/bay-navigator/` bundles the Carl connector with a skill that
tells Claude when to use it. Submit it after the connector, pointing at the same URL.

- [ ] Run `claude plugin validate plugins/bay-navigator` and confirm
      "Validation passed".
- [ ] This repository archives to more than the 50 MiB the directory accepts. Either
      give `plugins/bay-navigator` as the plugin path and confirm that validation
      reads only that folder, or copy the folder into its own small public repository.
- [ ] In the developer portal, select **Submit new**, choose **Plugin bundle**, connect
      GitHub, and pick the repository and plugin path.
- [ ] Answer the data questions: the plugin reads and stores no personal data, sends
      search terms only to `baynavigator.org/mcp`, keeps nothing, and is not aimed at
      people under 18.
- [ ] Enter the contact email, accept the four acknowledgments, and submit.

### Listing text

- **Name:** Bay Navigator
- **One-liner (up to 200 characters):** Find free and low-cost help across the San
  Francisco Bay Area, with phone numbers, addresses, and source links.
- **Categories:** Lifestyle, Reference, Government
- **Description (up to 2,000 characters):**

  > Bay Navigator is a free, open-source directory of more than 800 free and low-cost
  > programs across the nine San Francisco Bay Area counties. Carl, its connector,
  > lets Claude answer questions about food, housing, rent, shelter, health care,
  > mental health, legal aid, utility bills, transit fares, and public benefits such as
  > CalFresh and Medi-Cal. Each answer comes from the directory, with the program's
  > phone number, address, hours, and a link to its source.
  >
  > Carl also finds the text of city ordinances and California law for questions such
  > as "What are Oakland's rules on amplified sound at night?", reports air quality and heat
  > conditions by city, plans transit trips, and returns verified crisis lines.
  >
  > Every tool is read-only. Carl needs no account, stores no personal data, and does
  > not keep what you ask.

- **Test prompts:**
  1. Where can I get free groceries in Oakland?
  2. How do I get a discount on my PG&E bill?
  3. Is there free legal help for tenants in San Francisco?
  4. What are Oakland's rules on amplified sound at night?
  5. Is the air safe to be outside in Concord today?

### Submit to the ChatGPT directory

- [ ] Complete individual or business verification for the OpenAI organization that
      will own the listing.
- [ ] Record a demo of the five positive test cases in
      `carl-mcp/chatgpt-plugin/plugin.json`, and put its URL in `demo_recording_url`.
- [ ] Build the package from `carl-mcp/chatgpt-plugin/`, as its README describes.
- [ ] Open <https://platform.openai.com/plugins> and select **Upload new or existing
      plugin**, then upload the ZIP.
- [ ] Under **MCPs**, connect the server and complete domain verification. OpenAI
      gives a token that must be served as plain text at
      `https://baynavigator.org/.well-known/openai-apps-challenge`.
- [ ] Resolve the automated findings, then select **Submit for review** and accept the
      attestations.
- [ ] After approval, open the approved version and select **Publish plugin**.
