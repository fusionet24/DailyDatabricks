# Backfill a new column without rewriting the others

`WHEN NOT MATCHED THEN INSERT` | Beta | November 2026

## LinkedIn

Backfilling one integer column can rewrite every embedding in the table. Efficient Column Updates avoids that.

The feature is in Beta on Databricks for Unity Catalog managed Delta tables. An UPDATE writes the new column values to separate Parquet files, and the original data files stay where they are. Queries still see one table.

Read the exit terms before you enable it:

- DROP FEATURE is not supported. After you enable it, every reader and writer needs Databricks Runtime 19 or above, even if you turn it off again.
- MERGE doesn't use it. Write the backfill as an UPDATE, and expect some updates to fall back to a standard rewrite.
- Tables with legacy change data feed or UniForm don't qualify.

Databricks recommends that you avoid enabling it on critical tables. A workspace admin turns on the preview.

WHEN NOT MATCHED THEN INSERT VALUES ('EFFICIENT COLUMN UPDATES')

dailydatabricks.tips/s/column-updates

#MergeInto2027 #Databricks #DeltaLake

## X and Bluesky

New in Beta on Databricks, once an admin turns it on: backfill a Delta column with UPDATE without rewriting the others. MERGE doesn't use it, and once enabled, the table needs DBR 19 for good. #MergeInto2027

dailydatabricks.tips/s/column-updates
