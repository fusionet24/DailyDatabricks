# Serve sub-second reads from a Real-Time SQL warehouse

`WHEN MATCHED THEN UPDATE` | Public Preview | December 2026

## LinkedIn

On a Lakehouse Real-Time warehouse, no query runs longer than 2 minutes. It fails with an error.

The default timeout is 1 minute. These limits protect latency for the other queries. Lakehouse Real-Time is a serverless SQL warehouse type for selective reads at high concurrency. It moved from Beta to Public Preview on December 16, 2026.

It queries Unity Catalog managed tables in place, so you don't copy data into a serving database.

Check these before you move a workload:
- External tables, writes, job tasks, and Genie aren't supported.
- Drivers that connect over Thrift fail with SQLSTATE KP001.
- You can't convert an existing warehouse. Create a new one and compare p50 and p90 latency.

WHEN MATCHED THEN UPDATE SET lakehouse_real_time = 'Public Preview'

dailydatabricks.tips/s/lakehouse-rt

#MergeInto2027 #Databricks #DatabricksSQL

## X and Bluesky

Lakehouse Real-Time is in Public Preview on Databricks: a SQL warehouse type for sub-second reads at high concurrency. It can't read external tables, and queries time out after 1 minute by default, 2 at most. #MergeInto2027

dailydatabricks.tips/s/lakehouse-rt
