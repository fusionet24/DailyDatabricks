# Kickoff: Friday, January 1, 2027

## LinkedIn

Databricks published more than 400 release notes between October and December. You don't need all of them.

So January is one MERGE statement:

MERGE INTO your_2027 AS t
USING databricks_q4_2026 AS s
ON t.feature = s.feature
WHEN MATCHED AND s.retired THEN DELETE
WHEN MATCHED THEN UPDATE SET *
WHEN NOT MATCHED THEN INSERT *;

One release a day, January 2 to 31. Every post names its clause, so you know what to do with it:
- INSERT: it's new. Add it to your toolkit.
- UPDATE: it changed. Relearn it.
- DELETE: it's going away. Stop using it.

The DELETEs come with dates. The first is January 14, when Gemini 3.7 Flash retires.

Which Q4 release would you INSERT? Reply with your clause, and use the tag for your own.

dailydatabricks.tips/s/merge-into-2027

#MergeInto2027 #Databricks #DataEngineering

## X and Bluesky

Databricks shipped 400+ release notes last quarter. In January, we merge 30 of them, one a day. INSERT what's new, UPDATE what changed, DELETE what's going away. #MergeInto2027

dailydatabricks.tips/s/merge-into-2027
