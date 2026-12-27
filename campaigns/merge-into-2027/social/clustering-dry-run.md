# Preview a liquid clustering conversion before you run it

`WHEN MATCHED THEN UPDATE` | GA | December 2026

## LinkedIn

Converting a partitioned table to liquid clustering can rewrite no data files, or all of them. Now you can check first.

Add DRY RUN to the end of ALTER TABLE ... REPLACE PARTITIONED BY WITH CLUSTER BY. You get the number of files and bytes the conversion would rewrite, and the table stays as it is. It needs a SQL warehouse or Databricks Runtime 19 or above.

Two things to know when you read the number:

- Files written before Databricks Runtime 18.0 usually don't contain the partition columns. Those are the files that get rewritten.
- The report stops at the conversion. If your new keys differ a lot from the old partitions, the first OPTIMIZE is a separate, larger bill.

The post includes a notebook cell that dry-runs every partitioned table in a schema and sorts them by bytes.

WHEN MATCHED THEN UPDATE SET liquid_clustering_conversion = 'DRY RUN'

dailydatabricks.tips/s/clustering-dry-run

#MergeInto2027 #Databricks #DeltaLake

## X and Bluesky

Before you convert a partitioned Delta table to liquid clustering, end the ALTER TABLE with DRY RUN. It reports how many files get rewritten and changes nothing. OPTIMIZE is extra. SQL warehouse or DBR 19+. #MergeInto2027

dailydatabricks.tips/s/clustering-dry-run
