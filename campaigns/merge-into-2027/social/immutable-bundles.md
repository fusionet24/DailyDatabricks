# Deploy bundles without changing the code of a running job

`WHEN MATCHED THEN UPDATE` | Public Preview | December 2026

## LinkedIn

You deploy at 14:00. A job that started at 13:50 can run its last task on the new code.

Declarative Automation Bundles have a setting for this. Set workspace.sync_mode to immutable, and the files deploy to a read-only snapshot folder. Runs that are in progress keep the files they started with.

Immutable deployments entered Public Preview on December 16, 2026. The older experimental.immutable_folder setting is deprecated.

Check these first:
- A deployment can include up to 10 MB and 1,000 files.
- You need Databricks CLI 1.23.0 or above and the direct deployment engine.
- Workspace admins can still edit the snapshot. If someone does, the next deployment fails until you run it with --force.

WHEN MATCHED THEN UPDATE SET immutable_deployments = 'Public Preview'

dailydatabricks.tips/s/immutable-bundles

#MergeInto2027 #Databricks #CICD

## X and Bluesky

Set sync_mode: immutable in your Databricks bundle and a deployment can't change the files of a running job.

Public Preview. Limit: 10 MB and 1,000 files per deployment.

#MergeInto2027

dailydatabricks.tips/s/immutable-bundles
