# Replace every row for a key from partial snapshots

`WHEN MATCHED THEN UPDATE` | GA | December 2026

## LinkedIn

Your source resends all rows for one region. The target must swap those rows and keep the others.

AUTO CDC wants a primary key and explicit inserts, updates, and deletes. A partial snapshot often has neither.

REPLACE USING flows went GA on December 1, 2026, in Lakeflow pipelines and standalone streaming tables:

FLOW REPLACE USING (region_id) SEQUENCE BY seq BY NAME

The highest sequence for a key wins, so a late snapshot can't overwrite a newer one. Two details decide whether the result is right:

- Give all rows of a snapshot the same sequence value. Lower ones are dropped
- Never reuse that value for the next snapshot. Ties are appended, not replaced

You need Databricks Runtime 18.2 or above.

WHEN MATCHED THEN UPDATE SET replace_using_flows = 'GA'

dailydatabricks.tips/s/replace-using-flows

#MergeInto2027 #Databricks #Lakeflow

## X and Bluesky

REPLACE USING flows are GA in Lakeflow pipelines. A new snapshot for a key replaces that key's rows and leaves the rest alone. Watch the sequence column: rows that tie are appended, not replaced. #MergeInto2027

dailydatabricks.tips/s/replace-using-flows
