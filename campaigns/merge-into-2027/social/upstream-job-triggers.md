# Start a job when its upstream jobs finish, across workspaces

`WHEN NOT MATCHED THEN INSERT` | Beta | November 2026

## LinkedIn

Your report depends on a job in another team's workspace. You schedule it an hour later and hope.

Job completion triggers in Lakeflow Jobs replace the guess. You name the upstream jobs on the downstream job, and it starts when they finish. The upstream jobs don't change.

One trigger monitors up to 10 jobs, in any workspace attached to the same Unity Catalog metastore.

Read this before you rely on it:
- The trigger waits for all monitored jobs, and it doesn't match completions by business date.
- The downstream job's Run as identity needs CAN VIEW on every upstream job.
- SUCCESS also matches runs that end as SUCCESS_WITH_FAILURES.

The feature is in Beta, and an admin has to enable it in every participating workspace.

WHEN NOT MATCHED THEN INSERT VALUES ('job completion triggers')

dailydatabricks.tips/s/upstream-job-triggers

#MergeInto2027 #Databricks #DataEngineering

## X and Bluesky

Lakeflow Jobs can start when upstream jobs finish, even in another workspace on the same metastore.

It waits for all of them and doesn't match them by date. Beta: an admin enables it in each workspace.

#MergeInto2027

dailydatabricks.tips/s/upstream-job-triggers
