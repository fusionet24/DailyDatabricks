# Write managed Delta tables from Spark outside Databricks

`WHEN MATCHED THEN UPDATE` | GA | October 2026

## LinkedIn

Your own Spark cluster can now write to Unity Catalog managed Delta tables, and it is GA.

External clients got this in Beta in April. Since October 13, 2026, it is generally available for Apache Spark. You need Spark 4.0 or 4.1, Delta Spark 4.3.0, and the Unity Catalog Spark client 0.5.0, or later versions of the last two.

Where the first attempt usually stops:
- External data access is off by default. A metastore admin has to enable it
- EXTERNAL USE SCHEMA is a separate grant. ALL PRIVILEGES doesn't include it, and only the catalog owner can give it
- The table needs catalog commits. On an existing table, you turn them on from Databricks, because external clients can't
- Tables on default storage don't work

The post has a complete PySpark session with OAuth.

WHEN MATCHED THEN UPDATE SET external_delta_writes = 'GA'

dailydatabricks.tips/s/external-delta-writes

#MergeInto2027 #Databricks #DeltaLake #ApacheSpark

## X and Bluesky

Spark outside Databricks can now create and write Unity Catalog managed Delta tables (GA).

Two blockers to clear first: catalog commits on the table, and EXTERNAL USE SCHEMA, which ALL PRIVILEGES doesn't include.

#MergeInto2027

dailydatabricks.tips/s/external-delta-writes
