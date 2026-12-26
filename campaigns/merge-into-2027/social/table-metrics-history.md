# Find the tables that grew most this month

`WHEN NOT MATCHED THEN INSERT` | GA | November 2026

## LinkedIn

One system table now shows which of your tables grew most this month, with no collection job to maintain.

system.storage.table_metrics_history is generally available. It adds one row per Unity Catalog managed table per day, with active bytes and file count, and keeps rows for 13 months. Databricks covers the cost of collecting them.

The part to know before you build a dashboard on it: GA covers active size only. The total, vacuumable, and time travel columns return NULL unless your account is in a separate Private Preview. For those numbers, run ANALYZE TABLE ... COMPUTE STORAGE METRICS on the table.

If you aren't an account admin, query the same table name in system.storage_by_principal on Databricks Runtime 19 or above. You see the tables you can select from.

WHEN NOT MATCHED THEN INSERT VALUES ('TABLE_METRICS_HISTORY')

dailydatabricks.tips/s/table-metrics-history

#MergeInto2027 #Databricks #FinOps

## X and Bluesky

system.storage.table_metrics_history is GA: daily size and file count for every Unity Catalog managed table, kept 13 months. The vacuumable and time travel columns stay NULL outside a Private Preview. #MergeInto2027

dailydatabricks.tips/s/table-metrics-history
