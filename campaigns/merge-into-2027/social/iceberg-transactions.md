# Commit Iceberg and Delta tables in one transaction

`WHEN MATCHED THEN UPDATE` | GA | October 2026

## LinkedIn

One transaction can now write to an Iceberg table and a Delta table, and roll both back together.

Transactions on Unity Catalog managed Delta tables went GA in July. Managed Iceberg tables followed on October 14, 2026. The syntax is the same: BEGIN ATOMIC ... END.

Three things to know before you move a pipeline over:
- Every table you write to needs catalog commits, whatever its format
- Iceberg tables have no CHECK constraints, so put the rule in the transaction with IF and SIGNAL
- Outside Lakeflow pipelines, Iceberg tables default to format version 2, which has no deletion vectors. Row-level conflict detection needs them, so consider version 3 for tables with concurrent updates

The post has a complete example with one Iceberg table and one Delta table.

WHEN MATCHED THEN UPDATE SET iceberg_transactions = 'GA'

dailydatabricks.tips/s/iceberg-transactions

#MergeInto2027 #Databricks #ApacheIceberg

## X and Bluesky

Databricks transactions are GA on managed Iceberg tables. One BEGIN ATOMIC block can write to Iceberg and Delta.

Iceberg has no CHECK constraints there, so guard the data with IF and SIGNAL.

#MergeInto2027

dailydatabricks.tips/s/iceberg-transactions
