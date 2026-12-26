# Deduplicate each micro-batch before you MERGE

`WHEN NOT MATCHED THEN INSERT` | GA | December 2026

## LinkedIn

Two events for the same key in one micro-batch are enough to break a streaming MERGE.

If the key exists in the target, the statement fails because two source rows match one target row. If the key is new, both rows are inserted.

As of December 2026, streaming_batch_id() is GA. Use it as a key, and Spark runs the operation on one micro-batch at a time, with no cross-batch state:

- GROUP BY for counts per batch
- PARTITION BY for the latest row per key
- ORDER BY for sorting, as the first ascending key

The scope is the micro-batch. The same key can come out again in the next one, so treat the result as upserts.

It needs Databricks Runtime 19 or above. Serverless pipelines don't support it.

WHEN NOT MATCHED THEN INSERT VALUES ('streaming_batch_id')

dailydatabricks.tips/s/streaming-batch-id

#MergeInto2027 #Databricks #StructuredStreaming

## X and Bluesky

streaming_batch_id() is GA on Databricks. Put it in PARTITION BY and row_number() keeps one row per key in each micro-batch, before your MERGE sees two. No state. Needs Runtime 19+. #MergeInto2027

dailydatabricks.tips/s/streaming-batch-id
