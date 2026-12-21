# Bay Navigator for Claude

Bay Navigator is a free, open-source directory of more than 800 free and low-cost programs across the nine San Francisco Bay Area counties. This plugin connects Claude to Carl, Bay Navigator's MCP server, so Claude can answer questions such as "Where can I get free groceries in Oakland?" with real programs, phone numbers, addresses, and links to each source.

## What it includes

- **Carl connector** (`.mcp.json`): the remote MCP server at `https://baynavigator.org/mcp`, over Streamable HTTP with no sign-in.
- **`bay-area-help` skill**: tells Claude when to use Carl and how to answer, leading with the next step and pointing to 911 or 988 in a crisis.

## What it reads and sends

Every Carl tool is read-only. When you ask a question, Claude sends the search terms, and any city you name, to `https://baynavigator.org/mcp`. Carl then reads only Bay Navigator's own published data: the program directory from `baynavigator.org` (with a fallback copy on Azure Static Web Apps), and copies of public air quality, weather, sports, and city ordinance data that Bay Tides syncs to `baytidesstorage.blob.core.windows.net`. Answers can include links to AirNow, 511.org, and Apple or Google Maps, but Carl does not contact those services. Carl has no accounts, stores no personal data, and does not keep what you ask. The plugin runs no local code and writes no files.

## Install

In Claude Code:

```bash
/plugin marketplace add baytides/bay-navigator
/plugin install bay-navigator@bay-navigator
```

In Claude on the web, desktop, or mobile, add the connector from the directory, or follow the steps at https://baynavigator.org/chat.

## Privacy and support

- Privacy policy: https://baynavigator.org/privacy#carl-mcp
- Setup help: https://baynavigator.org/chat
- Support: https://github.com/baytides/bay-navigator/issues

## License

MIT. Program data is licensed separately; see `LICENSE-DATA` in the main repository.
