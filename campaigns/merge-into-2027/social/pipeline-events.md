# Find the latest error of every pipeline with one query

`WHEN MATCHED THEN UPDATE` | GA | December 2026

## LinkedIn

40 Lakeflow pipelines used to mean 40 event logs, each readable only by its run-as user by default.

system.lakeflow.pipeline_events puts them in one table, for every workspace in a region. It went GA on December 14, 2026. Events stay after a pipeline is deleted, with 395 days of free retention, and records typically arrive within 5 minutes.

If you used the Beta, change the path. The old one was system.lakeflow_pipeline_events_preview.pipeline_events.

If you port queries from event_log():
- timestamp is now event_time.
- details is a VARIANT, so cast what you read.
- For throughput, sum num_output_rows on RUNNING events only. Materialized views report their total row count on COMPLETED.

WHEN MATCHED THEN UPDATE SET pipeline_events = 'GA'

dailydatabricks.tips/s/pipeline-events

#MergeInto2027 #Databricks #Lakeflow

## X and Bluesky

system.lakeflow.pipeline_events is GA on Databricks: events of every Lakeflow pipeline in a region, kept after the pipeline is deleted. If you used the Beta, move your queries off the preview path. #MergeInto2027

dailydatabricks.tips/s/pipeline-events
