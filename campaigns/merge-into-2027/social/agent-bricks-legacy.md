# Plan your move off Knowledge Assistant

`WHEN MATCHED THEN DELETE` | Legacy | October 2026

## LinkedIn

Knowledge Assistant and Supervisor Agent are now legacy on Databricks. Don't start new agents on them.

Both still run with full support, and the docs give no retirement date. The replacements are Genie Agents if you don't want code, and the Agent Bricks CLI (Beta) if you do.

Knowledge Assistant has a built-in migration to Genie Agents. Before you click it:
- It works only if every source is a Unity Catalog volume. AI Search indexes and file tables block it
- If your source is one folder, the Genie Agent gets the whole volume
- Permissions aren't copied, and each user needs READ VOLUME
- Clients of the old endpoint have to move to a different API

The post has a short script that lists your assistants and shows which ones use volumes only.

WHEN MATCHED THEN DELETE  -- Knowledge Assistant and Supervisor Agent

dailydatabricks.tips/s/agent-bricks-legacy

#MergeInto2027 #Databricks #AIAgents

## X and Bluesky

Databricks moved Knowledge Assistant and Supervisor Agent to legacy. They still run.

The built-in migration to Genie Agents covers only volume-based assistants, and a folder source becomes the whole volume.

#MergeInto2027

dailydatabricks.tips/s/agent-bricks-legacy
