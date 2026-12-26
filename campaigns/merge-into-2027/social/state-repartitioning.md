# Resize a stateful stream without a new checkpoint

`WHEN MATCHED THEN UPDATE` | GA | October 2026

## LinkedIn

You set spark.sql.shuffle.partitions on a stateful stream, restarted it, and nothing changed.

A stateful query takes its partition count from the checkpoint. A new number used to mean a new checkpoint and lost state.

On-demand state repartitioning went GA on October 13, 2026. Stop the query, set spark.sql.streaming.stateStore.partitions, and restart it on the same checkpoint. It works in Structured Streaming and in Lakeflow pipelines.

- You need Databricks Runtime 18 LTS or above and the RocksDB state store
- Processing pauses while the state moves, and large state takes longer
- controlBatch.REPARTITION in the query progress shows the duration

WHEN MATCHED THEN UPDATE SET state_repartitioning = 'GA'

dailydatabricks.tips/s/state-repartitioning

#MergeInto2027 #Databricks #StructuredStreaming

## X and Bluesky

Changing spark.sql.shuffle.partitions does nothing to a stateful stream with a checkpoint. Set spark.sql.streaming.stateStore.partitions and restart instead. State is kept. GA, Databricks Runtime 18 LTS+. #MergeInto2027

dailydatabricks.tips/s/state-repartitioning
