# Set a statement timeout per SQL warehouse

`WHEN MATCHED THEN UPDATE` | GA | November 2026

## LinkedIn

By default, a statement on a Databricks SQL warehouse can run for two days.

A workspace admin can lower that limit, but one number then has to suit dashboards and nightly loads. You can also set the timeout on a single warehouse. That option left Beta and became generally available on November 20, 2026.

Set statement_timeout, in seconds, through the REST API, an SDK, Terraform, or a bundle.

What to plan for:
- Changing the value restarts a running warehouse.
- A session can still override it with SET STATEMENT_TIMEOUT.
- 0 removes the warehouse setting and falls back to the workspace value.
- The setting isn't in the UI, so keep it in code.

WHEN MATCHED THEN UPDATE SET statement_timeout = 'GA per warehouse'

dailydatabricks.tips/s/warehouse-timeouts

#MergeInto2027 #Databricks #DatabricksSQL

## X and Bluesky

A statement on a Databricks SQL warehouse can run for two days by default. You can now set statement_timeout on a single warehouse. It's GA, API-driven, and changing it restarts a running warehouse. #MergeInto2027

dailydatabricks.tips/s/warehouse-timeouts
