# Register an Iceberg table without copying its data

`WHEN NOT MATCHED THEN INSERT` | Beta | December 2026

## LinkedIn

You can now move an Iceberg table into Unity Catalog without rewriting a single data file.

CREATE TABLE ... USING ICEBERG WITH METADATA_PATH points Unity Catalog at the table's current metadata.json. The files stay in place, and the result is a managed table. It needs Databricks Runtime 19 or above.

It shipped in Beta on December 18, 2026, for a limited set of customers, and a workspace admin has to turn it on. Check these before you drop the table from the old catalog:
- Tables that set Parquet compression to snappy are rejected. Only zstd passes
- Version 2 tables with delete files are rejected
- The old catalog's orphan file cleanup must stay off, or it deletes the files that Unity Catalog writes
- DROP TABLE in Unity Catalog deletes the original data files too, after the recovery period

WHEN NOT MATCHED THEN INSERT VALUES ('register Iceberg tables')

dailydatabricks.tips/s/register-iceberg

#MergeInto2027 #Databricks #ApacheIceberg

## X and Bluesky

Limited Beta, admin opt-in: CREATE TABLE ... WITH METADATA_PATH registers an existing Iceberg table in Unity Catalog, no data copied.

Keep the old catalog's orphan cleanup off, or it deletes your new files.

#MergeInto2027

dailydatabricks.tips/s/register-iceberg
