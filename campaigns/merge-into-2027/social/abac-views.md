# Mask a column that only exists in a view

`WHEN MATCHED THEN UPDATE` | GA | December 2026

## LinkedIn

A view computes a sensitive column. The base table has nothing to tag, so your masking policy never matches it.

ABAC row filters and column masks on views are now generally available in Unity Catalog. Tag the column on the view, attach the policy to the view, and the mask applies there.

What to know first:
- It needs Databricks Runtime 19 or above
- There is no ON VIEW clause. You write ON TABLE with the name of the view
- A query fails if more than 5 policies stack up through a chain of views

Check your deployment scripts too. If the matching workspace preview is off, CREATE OR REPLACE VIEW clears the view's governed tags and the policies attached to it. On Databricks Runtime 18 LTS, it drops tags unless you add COPY *. The mask goes with them.

WHEN MATCHED THEN UPDATE SET abac_on_views = 'GA'

dailydatabricks.tips/s/abac-views

#MergeInto2027 #Databricks #UnityCatalog

## X and Bluesky

ABAC masks and row filters on views are GA in Databricks (Runtime 19+).

The syntax is ON TABLE my_view. And check your deploys: on Runtime 18 LTS, CREATE OR REPLACE VIEW drops the tags unless you add COPY *.

#MergeInto2027

dailydatabricks.tips/s/abac-views
