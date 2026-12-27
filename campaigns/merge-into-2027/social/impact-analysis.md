# Find out who breaks before you change a table

`WHEN NOT MATCHED THEN INSERT` | Beta | November 2026

## LinkedIn

You want to rename a column. Which dashboards break, and who owns them?

Impact analysis in Unity Catalog answers that from the Lineage tab of a table. It lists every downstream asset it knows about, with an impact level from Low to Critical and an owner.

Know its blind spot before you trust it. Direct dependents come from the last year of lineage. Anything deeper comes from the last 35 days, so a quarterly job two steps down can be missing. The post has a query on system.access.table_lineage that lists second-level dependents last seen before those 35 days.

- It covers tables and columns only
- Results stop at 1,000 assets
- An empty list is not proof that a change is safe

It is in Beta. An account admin has to turn it on.

WHEN NOT MATCHED THEN INSERT VALUES ('impact analysis')

dailydatabricks.tips/s/impact-analysis

#MergeInto2027 #Databricks #DataGovernance

## X and Bluesky

Unity Catalog can now rank what breaks when you change a table, with owners (Beta).

Blind spot: past direct dependents, it reads only 35 days of lineage. Your quarterly job may not be on the list.

#MergeInto2027

dailydatabricks.tips/s/impact-analysis
