# Connect AI agents without registering an OAuth app

`WHEN MATCHED THEN UPDATE` | GA | October 2026

## LinkedIn

Connecting Claude or ChatGPT to Databricks no longer starts with a request to your account admin.

Default OAuth client IDs went GA on October 27, 2026. ChatGPT, Codex, Claude, Claude Code, and Cursor can sign in to Databricks MCP servers, including Genie One, without a custom OAuth app or a client secret.

Three things to check first:
- Each agent has its own client ID. Claude Code and Claude on the web use different ones.
- Signing in doesn't grant access. You still need EXECUTE on the MCP server, such as system.ai.genie_one_mcp.
- The apps are on by default. An account admin can turn them off for the whole account, which breaks existing connections.

WHEN MATCHED THEN UPDATE SET default_oauth_apps = 'GA'

dailydatabricks.tips/s/external-agents

#MergeInto2027 #Databricks #MCP

## X and Bluesky

Claude, Claude Code, ChatGPT, Codex, and Cursor can sign in to Databricks MCP servers with default OAuth client IDs, no custom OAuth app needed. You still need EXECUTE on the MCP server you call. #MergeInto2027

dailydatabricks.tips/s/external-agents
