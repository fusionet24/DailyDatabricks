# Checks before you publish

The posts were checked against the Databricks docs in December 2026. No code was run in a workspace. The following 50 points are what the docs couldn't settle.

## Scheduled posts

### Sat 2 Jan: Rotate a leaked token before Databricks revokes it

-   [ ] Check whether failed PAT sign-ins also appear as tokenLogin rows in your audit log, because the query counts every row as a sign-in.

### Sun 3 Jan: Expect Standard access mode on new jobs compute

-   [ ] In a workspace with the compliance security profile, check whether new jobs compute already defaults to Auto, because no release note confirms the December rollout.

### Mon 4 Jan: Replace the six models that retire by mid-March 2027

-   [ ] Run the query once and confirm that the name patterns match the values in entity_name, endpoint_name, and destination_name.
-   [ ] On the day of publishing, check again whether the Azure docs list Gemini 4 Hydrogen and DeepSeek V4.1 Flash (1214), because the post says that they didn't in late December 2026.
-   [ ] If the post goes out after January 14, 2027, update the callout, the description, and both social texts, because the first retirement will have passed.

### Tue 5 Jan: Recover a dropped schema or catalog with UNDROP

-   [ ] Run SHOW TABLES DROPPED and confirm that managed tables show 'managed' in tableType, because the recovery loop filters on that value.
-   [ ] Drop a pipeline's streaming table and confirm that UNDROP TABLE recovers it, because the docs say streaming tables are covered but the syntax names only TABLE and MATERIALIZED VIEW.

### Wed 6 Jan: Replace all-apis tokens with scoped ones

-   [ ] Check how auto-scoping treats a PAT created with an explicit all-apis scope, because the docs don't say whether it counts as specific scopes.
-   [ ] If the post goes out after January 15, 2027, recheck whether the PAT docs still give 30 days as the observation period.

### Thu 7 Jan: Set a statement timeout per SQL warehouse

-   [ ] Run the edit call with only statement_timeout on a test warehouse and confirm that size, auto-stop, and serverless settings stay the same, because the API reference shows partial request bodies but doesn't say that omitted fields are kept.

### Fri 8 Jan: Query dollar costs without joining list prices

-   [ ] Check whether system.billing.attributed_cost is visible without turning on a preview: its reference page doesn't name a toggle, and the post says so.

### Sun 10 Jan: Find which segments moved a metric with ai_top_drivers

-   [ ] Run the eight-row sample once to confirm that the function returns segments for such a small input, because the docs state no minimum row count.

### Mon 11 Jan: Spread measurements across time bins with BIN BY

-   [ ] Run the four queries once, because the outputs were recomputed from the documented rules and not executed.
-   [ ] Neither the release note nor the docs page names a release stage for BIN BY, so the GA label rests on the absence of a Beta or Preview notice.

### Tue 12 Jan: Make LIKE and substring searches skip files

-   [ ] Check whether CREATE SEARCH INDEX still runs, because the docs and release note say deprecated but the launch blog says the syntax is no longer supported.
-   [ ] Check whether ENABLE SEARCH OPTIMIZATION works from a SQL warehouse, because the docs name only Databricks Runtime 19 and above.

### Wed 13 Jan: Change one VARIANT field without rebuilding the document

-   [ ] Run the code blocks once: the printed JSON was worked out from the documented rules, not executed.
-   [ ] Neither the release note nor the function pages name a release stage, so GA is inferred from the missing Beta or Preview label.

### Thu 14 Jan: Choose the window size when you query a metric view

-   [ ] Run both queries once: the output tables were derived by hand from the documented window rules, and no docs example combines a parameter with the inclusive keyword or writes the offset as 'shift_days day'.
-   [ ] Confirm the GA label: the November 13 release note says GA, but the CREATE VIEW reference page still shows a Public Preview note next to metric view parameters.

### Fri 15 Jan: Turn text into typed decisions with ai_decide

-   [ ] Run the three-ticket example once on a supported warehouse, because the code is checked against the docs only.

### Sun 17 Jan: Connect AI agents without registering an OAuth app

-   [ ] Run the claude mcp add command against a workspace and sign in, because it puts the Genie One URL into a documented command that shows only a placeholder service name.

### Mon 18 Jan: Give one job up to five triggers

-   [ ] Check whether the Multiple Triggers toggle still appears on the Previews page after GA: the docs still tell users to ask an admin to enable it if a second trigger is rejected.

### Tue 19 Jan: Move AI Functions to Databricks Runtime 17.3 by February 1

-   [ ] Check that usage_metadata.cluster_id is filled in for system.billing.usage records where billing_origin_product is AI_FUNCTIONS, because the docs don't confirm it.

### Wed 20 Jan: Repair a failed task while the rest of the run continues

-   [ ] Send the repair request to a run that is still in progress and confirm that it is accepted, because the API reference and the feature page allow it but the CLI reference still says that the run must not be in progress.

### Thu 21 Jan: Deploy bundles without changing the code of a running job

-   [ ] Check that migrating a bundle with Terraform state and switching to sync_mode: immutable works in one deploy, because the docs only say to migrate first.

### Sat 23 Jan: Configure serverless job tasks from pyproject.toml

-   [ ] The docs list Python wheel tasks as supported, but the release note names only notebook and Python script tasks, so try one wheel task.

### Sun 24 Jan: Commit Iceberg and Delta tables in one transaction

-   [ ] Run the CREATE TABLE ... USING ICEBERG statement with 'delta.feature.catalogManaged' = 'supported', because no docs example combines the two and the table properties page says that Iceberg tables use the iceberg. prefix.
-   [ ] The live tip site/tips/Unity Catalog/Transactions.qmd, which this post links to, still says that Iceberg transactions are in Private Preview and needs an update before this post goes live.

### Mon 25 Jan: Preview a liquid clustering conversion before you run it

-   [ ] Run the demo dry run once and confirm that filesRewrite.numFiles is 0, because the docs imply this value but don't show it.
-   [ ] Run the notebook loop once on Databricks Runtime 19 against a schema with partitioned tables, because the code is checked against the docs only.

### Tue 26 Jan: Rotate legacy OpenSharing tokens before February 25, 2027

-   [ ] Run the query and check what expiration_time shows for a token created without an expiration, because the reference lists the column as not nullable.

### Wed 27 Jan: Deduplicate each micro-batch before you MERGE

-   [ ] Test whether the pipeline example runs on the current channel: the feature page still requires the preview channel, but the pipeline release notes list Databricks Runtime 19 on both channels.
-   [ ] Run the first example twice to confirm that the two availableNow runs get batch IDs 0 and 1.

### Thu 28 Jan: Write managed Delta tables from Spark outside Databricks

-   [ ] Run the PySpark script once, because the docs show the catalog uri without https:// while the connector source parses it as a full URI, which is what the script passes.

### Fri 29 Jan: Resize a stateful stream without a new checkpoint

-   [ ] Run the snippet once on a classic cluster with Databricks Runtime 18 LTS or above, and let at least one micro-batch finish before you stop the query.

### Sun 31 Jan: Mask a column that only exists in a view

-   [ ] Replace the tagged view on Databricks Runtime 19 and check whether the attached policy survives, because the ABAC page and the December 2 release notes describe the default differently.
-   [ ] Confirm that the mask applies to the computed email column, because the docs support tags on view columns but show no computed-column example.

No open points: Find the tables that grew most this month; Serve sub-second reads from a Real-Time SQL warehouse; Pass yesterday's date to a job without date code; Backfill a new column without rewriting the others.

## Bench

### Plan your move off Knowledge Assistant

-   [ ] Check how the migration treats an assistant built on an external volume: Genie Agents support only managed volumes, but the migration page doesn't list external volumes as a blocker.
-   [ ] Run the script once in a notebook: the method and field names match the SDK source, but it hasn't been run.

### Replace serverless_gpu before GPU environment version 7

-   [ ] Import serverless_gpu in the version 6 Databricks AI environment to confirm that it fails, because the release note and the migration page say that version 6 includes both packages.

### Redeploy a Databricks app without taking it offline

-   [ ] Turn on the setting for a test app that doesn't declare its dependencies and confirm that the redeploy moves it to the updated libraries, because the post combines two docs pages for this.

### Find out who breaks before you change a table

-   [ ] Run the lineage query on a real table and compare it with the impact list, because it is the site's own recipe and not a documented one.

### Publish a metric view to Power BI without losing measures

-   [ ] Check where "Publish to Power BI workspace" appears on a metric view's page in Catalog Explorer, because the docs describe the menu only for tables and schemas.

### Point one pipeline at dev and prod with parameters

-   [ ] Run one pipeline with two different target_catalog values and check that the first catalog's view stays queryable, because the docs say a view that leaves the pipeline definition becomes inactive.

### Run a Lakeflow pipeline flow in real-time mode

-   [ ] Run the flow once against a test Kafka topic, because the JSON amount filter is the site's addition to the documented Kafka-to-Kafka example.

### Register an Iceberg table without copying its data

-   [ ] Check that the two previews appear on the Previews page of a normal workspace, because the Beta is open only to a limited set of customers.

### Cache DataFrames on serverless compute

-   [ ] Decide whether INSERT still fits: the Databricks Connect notes list client support for df.cache() on serverless on July 31, 2026 (18.1.8 for Python, 18.1.5 for Scala), although the first announced release stage is the October 23 Public Preview.

### Point to the exact word with ai_parse_document

-   [ ] Run the query on a few real documents, because the docs don't say when a word has more than one bounding box and the query reads only the first.

### Send Kafka producer traffic straight to a Delta table

-   [ ] Check whether the Previews page still shows a Zerobus Ingest Kafka Endpoint toggle, because the docs' error table still names it although the API is listed as GA.

No open points: Find the latest error of every pipeline with one query; Replace every row for a key from partial snapshots; Keep system table history past 13 months; Start a job when its upstream jobs finish, across workspaces.
