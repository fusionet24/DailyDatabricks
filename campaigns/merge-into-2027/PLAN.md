# #MergeInto2027 content plan

One Databricks release a day through January 2027. This folder holds 45 candidate posts:
30 are scheduled and 15 are on the bench.

## The idea

A new year is a merge. The source table is everything that Databricks released between October and
December 2026. The target is what you already know.

``` sql
MERGE INTO your_2027 AS t
USING databricks_q4_2026 AS s
ON t.feature = s.feature
WHEN MATCHED AND s.retired THEN DELETE  -- going away: stop using it
WHEN MATCHED THEN UPDATE SET *          -- changed: relearn it
WHEN NOT MATCHED THEN INSERT *;         -- new: add it to your toolkit
```

Every post carries one clause, so a reader knows what to do before they read the details:

| Clause | Use it when | Scheduled | With the bench |
|---|---|---|---|
| INSERT | The feature first shipped, at any release stage, between October and December 2026 | 11 | 16 |
| UPDATE | The feature existed before and changed | 15 | 23 |
| DELETE | The feature is retired, deprecated, or has an end date | 4 | 6 |

## Use the hashtag

-   Write it as **#MergeInto2027**. The capitals keep it readable, and screen readers can split the words.
-   Put it first in the hashtag line, and add at most two others.
-   End each LinkedIn post with its clause as a line of SQL. The drafts already do.
-   Use it for Q4 2026 releases only, so that the tag stays a usable list.

Two web searches in December 2026 found no other use of the tag. Search LinkedIn, X, and Bluesky
for it before January 1, because those searches don't cover the platforms themselves. The closest name
is an unrelated conference, Merge 2027.

On Fridays, add one question as the first comment, so that readers can use the tag too:

| Day | Question |
|---|---|
| Fri 8 Jan | What is the first thing you will DELETE from your workspace this year? |
| Fri 15 Jan | Which Q4 release was an INSERT for you? |
| Fri 22 Jan | Which job would you UPDATE first, and why? |
| Fri 29 Jan | Write your own MERGE for 2027. What are your three clauses? |

## Calendar

On **Fri 1 Jan**, post the [kickoff](social/_kickoff.md). It links to the landing page.

### Opening weekend

| Day | Clause | Post | Format |
|---|---|---|---|
| Sat 2 Jan | INSERT | [Rotate a leaked token before Databricks revokes it](social/leaked-tokens.md) | Short tip, carousel |
| Sun 3 Jan | UPDATE | [Expect Standard access mode on new jobs compute](social/jobs-auto-access-mode.md) | Short tip, carousel |

### Week 1: housekeeping

Retirements, tokens, timeouts, and costs. People are back at work and clearing up.

| Day | Clause | Post | Format |
|---|---|---|---|
| Mon 4 Jan | DELETE | [Replace the six models that retire by mid-March 2027](social/model-retirements.md) | Short tip, carousel |
| Tue 5 Jan | UPDATE | [Recover a dropped schema or catalog with UNDROP](social/undrop.md) | Full tip, video |
| Wed 6 Jan | DELETE | [Replace all-apis tokens with scoped ones](social/scoped-tokens.md) | Full tip, video |
| Thu 7 Jan | UPDATE | [Set a statement timeout per SQL warehouse](social/warehouse-timeouts.md) | Short tip, carousel |
| Fri 8 Jan | INSERT | [Query dollar costs without joining list prices](social/cost-table.md) | Full tip, carousel |
| Sat 9 Jan | INSERT | [Find the tables that grew most this month](social/table-metrics-history.md) | Short tip, carousel |
| Sun 10 Jan | INSERT | [Find which segments moved a metric with ai_top_drivers](social/ai-top-drivers.md) | Short tip, carousel |

### Week 2: SQL and metrics

New SQL clauses and functions that a reader can try in one query.

| Day | Clause | Post | Format |
|---|---|---|---|
| Mon 11 Jan | INSERT | [Spread measurements across time bins with BIN BY](social/bin-by.md) | Full tip, video |
| Tue 12 Jan | UPDATE | [Make LIKE and substring searches skip files](social/search-optimization.md) | Full tip, carousel |
| Wed 13 Jan | INSERT | [Change one VARIANT field without rebuilding the document](social/variant-functions.md) | Full tip, video |
| Thu 14 Jan | UPDATE | [Choose the window size when you query a metric view](social/metric-view-parameters.md) | Full tip, carousel |
| Fri 15 Jan | UPDATE | [Turn text into typed decisions with ai_decide](social/ai-decide.md) | Full tip, carousel |
| Sat 16 Jan | UPDATE | [Serve sub-second reads from a Real-Time SQL warehouse](social/lakehouse-rt.md) | Short tip, carousel |
| Sun 17 Jan | UPDATE | [Connect AI agents without registering an OAuth app](social/external-agents.md) | Short tip, carousel |

### Week 3: jobs and deployments

Triggers, repairs, bundles, and dependencies.

| Day | Clause | Post | Format |
|---|---|---|---|
| Mon 18 Jan | INSERT | [Give one job up to five triggers](social/multiple-triggers.md) | Short tip, video |
| Tue 19 Jan | DELETE | [Move AI Functions to Databricks Runtime 17.3 by February 1](social/ai-functions-runtime.md) | Short tip, carousel |
| Wed 20 Jan | UPDATE | [Repair a failed task while the rest of the run continues](social/repair-running-jobs.md) | Short tip, video |
| Thu 21 Jan | UPDATE | [Deploy bundles without changing the code of a running job](social/immutable-bundles.md) | Short tip, carousel |
| Fri 22 Jan | INSERT | [Pass yesterday's date to a job without date code](social/job-date-arithmetic.md) | Short tip, video |
| Sat 23 Jan | INSERT | [Configure serverless job tasks from pyproject.toml](social/pyproject-serverless.md) | Short tip, carousel |
| Sun 24 Jan | UPDATE | [Commit Iceberg and Delta tables in one transaction](social/iceberg-transactions.md) | Short tip, carousel |

### Week 4: streaming and storage

Table layout, streaming state, and writes from outside Databricks.

| Day | Clause | Post | Format |
|---|---|---|---|
| Mon 25 Jan | UPDATE | [Preview a liquid clustering conversion before you run it](social/clustering-dry-run.md) | Full tip, video |
| Tue 26 Jan | DELETE | [Rotate legacy OpenSharing tokens before February 25, 2027](social/opensharing-tokens.md) | Short tip, carousel |
| Wed 27 Jan | INSERT | [Deduplicate each micro-batch before you MERGE](social/streaming-batch-id.md) | Full tip, video |
| Thu 28 Jan | UPDATE | [Write managed Delta tables from Spark outside Databricks](social/external-delta-writes.md) | Short tip, carousel |
| Fri 29 Jan | UPDATE | [Resize a stateful stream without a new checkpoint](social/state-repartitioning.md) | Short tip, video |
| Sat 30 Jan | INSERT | [Backfill a new column without rewriting the others](social/column-updates.md) | Short tip, carousel |
| Sun 31 Jan | UPDATE | [Mask a column that only exists in a view](social/abac-views.md) | Short tip, carousel |

On **Mon 1 Feb**, post the [wrap-up](social/_wrap-up.md). Most AI Functions start to need
Databricks Runtime 17.3 LTS on the same day, so the post doubles as the last reminder.

## Dates that can't move

| Date | What happens | Post |
|---|---|---|
| January 14 | Gemini 3.7 Flash retires, the first of six models | Mon 4 Jan |
| January 15 | The auto-scoping observation period starts to drop from 30 days to 14 | Wed 6 Jan |
| February 1 | Most AI Functions require Databricks Runtime 17.3 LTS | Tue 19 Jan |
| February 25 | Legacy OpenSharing tokens expire | Tue 26 Jan |

You can swap any other post without rewriting it.

## Publish a week

The drafts are in `drafts/`, outside the site, because Quarto adds draft pages to the previous and next
links of the pages around them. The publish script moves the due drafts into `site/` and sets them live.

1.  Do the checks for the week in [CHECKS.md](CHECKS.md).
2.  Publish everything through the end of the week. To preview the list, add `--dry-run`:

    ``` bash
    python3 scripts/publish_campaign.py campaigns/merge-into-2027 --through 2027-01-10
    ```

3.  Commit, and merge to `main`. The merge deploys the site.
4.  Open the short link of the next post, for example `dailydatabricks.tips/s/undrop`.
5.  Schedule the social posts from `social/`.

| Merge by | Run with | Goes live |
|---|---|---|
| Thu 31 Dec | `--through 2027-01-03` | The landing page and the opening weekend |
| Sun 3 Jan | `--through 2027-01-10` | Week 1 |
| Sun 10 Jan | `--through 2027-01-17` | Week 2 |
| Sun 17 Jan | `--through 2027-01-24` | Week 3 |
| Sun 24 Jan | `--through 2027-01-31` | Week 4 |

With weekly batches, a page is on the site up to a week before its social post, and its date is in the
future until then. If you want each page to appear on its own day, run the script with that day's date and
merge once a day.

## Post to each platform

| Platform | Carousel days | Video days |
|---|---|---|
| LinkedIn | Upload `carousels/<slug>.pdf` as a document, with the LinkedIn text | Upload `videos/<slug>.mp4`, with the LinkedIn text |
| X and Bluesky | The short text and link | The short text and link, with the MP4 |

The videos are silent, like the earlier ones, and everything they say is on screen.

## Bench

These posts are written and fact-checked but have no date, carousel, or video. Use one when a scheduled
post falls through, or carry on with them in February.

| Clause | Post | Status |
|---|---|---|
| DELETE | [Plan your move off Knowledge Assistant](social/agent-bricks-legacy.md) | Legacy |
| DELETE | [Replace serverless_gpu before GPU environment version 7](social/air-sdk.md) | Deprecated |
| UPDATE | [Redeploy a Databricks app without taking it offline](social/apps-zero-downtime.md) | GA |
| INSERT | [Find out who breaks before you change a table](social/impact-analysis.md) | Beta |
| INSERT | [Publish a metric view to Power BI without losing measures](social/metric-views-power-bi.md) | GA |
| UPDATE | [Find the latest error of every pipeline with one query](social/pipeline-events.md) | GA |
| UPDATE | [Point one pipeline at dev and prod with parameters](social/pipeline-parameters.md) | GA |
| UPDATE | [Run a Lakeflow pipeline flow in real-time mode](social/real-time-pipelines.md) | GA |
| INSERT | [Register an Iceberg table without copying its data](social/register-iceberg.md) | Beta |
| UPDATE | [Replace every row for a key from partial snapshots](social/replace-using-flows.md) | GA |
| INSERT | [Cache DataFrames on serverless compute](social/serverless-caching.md) | Public Preview |
| UPDATE | [Keep system table history past 13 months](social/system-table-retention.md) | GA |
| INSERT | [Start a job when its upstream jobs finish, across workspaces](social/upstream-job-triggers.md) | Beta |
| UPDATE | [Point to the exact word with ai_parse_document](social/word-bounding-boxes.md) | GA |
| UPDATE | [Send Kafka producer traffic straight to a Delta table](social/zerobus-kafka.md) | GA |

To publish one, give it a date:

``` bash
python3 scripts/publish_campaign.py campaigns/merge-into-2027 --slug zerobus-kafka --date 2027-01-12
```

If you swap posts, change both dates in `posts.json`, and update the counts in the wrap-up. If Databricks
ships something big in January, post it on its own day without the hashtag. It belongs to the next quarter.

## Change a carousel or video

Each one is a JSON file in `specs/`. Edit it, then render it again:

``` bash
cd video && npm ci && npm run render:campaign -- ../campaigns/merge-into-2027 undrop
```

Leave out the slug to render all 30.

## Review on January 17

At the halfway point, compare saves and link clicks for carousels and videos, and for the three clauses. If
one clause does much better, move a bench post with that clause into week 3 or 4.
