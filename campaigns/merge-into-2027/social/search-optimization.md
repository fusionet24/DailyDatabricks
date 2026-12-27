# Make LIKE and substring searches skip files

`WHEN MATCHED THEN UPDATE` | GA | December 2026

## LinkedIn

Searching a large log table for one error string no longer has to scan every file.

Search optimization is generally available for Unity Catalog managed tables on Databricks Runtime 19 and above. You enable it per column with ALTER TABLE ... ALTER COLUMN ... ENABLE SEARCH OPTIMIZATION. Existing LIKE, ILIKE, and contains filters can then skip files without a query change.

What to check first:

- Substring patterns need at least 5 characters. LIKE '%404%' isn't accelerated.
- Turning off predictive optimization stops maintenance without a warning.
- Tables with row filters or column masks don't qualify.
- CREATE SEARCH INDEX, search, and isearch are deprecated. Plan the replacement.

The post covers substring versus word mode, and how to replace an old index.

WHEN MATCHED THEN UPDATE SET search_optimization = 'GA'

dailydatabricks.tips/s/search-optimization

#MergeInto2027 #Databricks #UnityCatalog

## X and Bluesky

Search optimization is GA on Databricks. Enable it on a column and LIKE '%connection refused%' can skip files. LIKE '%404%' can't: substrings need at least 5 characters. Needs DBR 19. #MergeInto2027

dailydatabricks.tips/s/search-optimization
