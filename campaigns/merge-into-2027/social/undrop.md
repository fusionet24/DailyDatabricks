# Recover a dropped schema or catalog with UNDROP

`WHEN MATCHED THEN UPDATE` | GA | December 2026

## LinkedIn

Someone ran DROP SCHEMA ... CASCADE on the wrong schema. By default, you now have 7 days to fix it in SQL.

UNDROP used to stop at tables, and it needed the parent schema to exist. UNDROP SCHEMA and UNDROP CATALOG are now generally available on SQL warehouses and Databricks Runtime 19 and above.

Three things to know before you need it:
- The schema comes back empty, with its grants and tags. Recover tables and volumes after it, one by one.
- If a job has already recreated the schema, recover the original by ID. By name, you get the most recent drop.
- Views, functions, and models never come back. Keep their definitions in Git.

The window can be raised to 30 days per catalog (Public Preview), but only for drops that happen after you set it.

WHEN MATCHED THEN UPDATE SET undrop = 'catalogs, schemas, volumes'

dailydatabricks.tips/s/undrop

#MergeInto2027 #Databricks #UnityCatalog

## X and Bluesky

UNDROP SCHEMA and UNDROP CATALOG are GA in Databricks.

The schema comes back empty. Recover its tables and volumes next, within 7 days by default. Views and functions don't come back at all.

#MergeInto2027

dailydatabricks.tips/s/undrop
