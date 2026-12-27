# Redeploy a Databricks app without taking it offline

`WHEN MATCHED THEN UPDATE` | GA | December 2026

## LinkedIn

A failed deployment no longer takes a new Databricks app offline.

Since December 18, 2026, new apps use zero-downtime deployments. The current version serves traffic until the next one starts. If the next one fails, the current one stays up.

Two things to change in your project:
- Declare every Python dependency. New apps don't include pre-installed libraries, so an app that relied on the built-in Streamlit or Gradio stops with a ModuleNotFoundError.
- Add a health check. Without one, a new version counts as ready when its process has survived 2 seconds, even if it can't answer requests yet.

Existing apps keep the old behavior until you turn on the setting. They keep the pre-installed libraries when you do, but in newer versions: an unpinned Gradio goes from 4 to 6.

WHEN MATCHED THEN UPDATE SET zero_downtime_deployments = 'default'

dailydatabricks.tips/s/apps-zero-downtime

#MergeInto2027 #Databricks #DatabricksApps

## X and Bluesky

New Databricks apps keep the old version up until the new one starts. They also dropped the pre-installed Python libraries, so declare Streamlit, Gradio, and every other import. #MergeInto2027

dailydatabricks.tips/s/apps-zero-downtime
