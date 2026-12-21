# ChatGPT plugin package

This folder is the package OpenAI asks for when you submit Carl to the ChatGPT
directory. It declares the remote MCP server at `https://baynavigator.org/mcp`
with no authentication, plus the listing text, logo, and review test cases.

Before you upload it, replace `demo_recording_url` in `plugin.json` with a link
to a screen recording of the five positive test cases. Then build the archive
from inside this folder, so that `plugin.json` sits at the top level:

```bash
cd carl-mcp/chatgpt-plugin
zip -r ../carl-chatgpt-plugin.zip plugin.json mcp.json assets
```

Keep `version` in step with `carl-mcp/package.json`. The submission steps are in
[docs/carl-connect.md](../../docs/carl-connect.md#submit-to-the-chatgpt-directory).
