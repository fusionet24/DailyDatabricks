# Run a Lakeflow pipeline flow in real-time mode

`WHEN MATCHED THEN UPDATE` | GA | October 2026

## LinkedIn

Real-time mode in Lakeflow pipelines is GA. Don't start that pipeline from a scheduled job.

It targets sub-second latency, as low as five milliseconds, and went GA on October 29, 2026, for classic and serverless compute. You turn it on in the pipeline configuration, and then on each flow with @dp.update_flow, which writes to a sink such as Kafka.

Three things to know first:

- It needs a continuous pipeline. A triggered or scheduled job runs a single update, even if the pipeline mode is continuous
- Delta tables aren't supported as a source or a sink
- On classic compute, every stage runs at once. 8 Kafka partitions plus a shuffle of 20 needs 28 task slots

WHEN MATCHED THEN UPDATE SET real_time_pipelines = 'GA'

dailydatabricks.tips/s/real-time-pipelines

#MergeInto2027 #Databricks #Lakeflow

## X and Bluesky

Real-time mode in Lakeflow pipelines is GA: latency as low as 5 ms, Kafka to Kafka, on classic or serverless. It needs a continuous pipeline, and Delta isn't supported as source or sink. #MergeInto2027

dailydatabricks.tips/s/real-time-pipelines
