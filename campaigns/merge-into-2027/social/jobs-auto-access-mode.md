# Expect Standard access mode on new jobs compute

`WHEN MATCHED THEN UPDATE` | GA | November 2026

## LinkedIn

You recreate a working job in the Databricks UI, and the new one fails. Check the access mode.

Since November 9, 2026, new jobs compute created in the UI defaults to Auto instead of Dedicated. Auto resolves to Standard unless you pick an ML runtime, a GPU instance type, or a Databricks Runtime lower than 14.3. Workspaces with the compliance security profile were scheduled to follow in December.

Auto doesn't look at your code. Standard doesn't support these:
- R
- RDD APIs and Hive UDFs
- spark-submit tasks
- Multi-threaded Python foreachBatch, which might corrupt data without raising an error

Existing jobs keep their setting, and a cluster policy that enforces another mode still wins. For the workloads in that list, set the job's cluster to Dedicated.

WHEN MATCHED THEN UPDATE SET jobs_access_mode = 'Auto'

dailydatabricks.tips/s/jobs-auto-access-mode

#MergeInto2027 #Databricks #DataEngineering

## X and Bluesky

New Databricks jobs compute created in the UI now defaults to Auto access mode, which usually means Standard. R, RDD APIs, and spark-submit tasks don't run there. Set those jobs to Dedicated. #MergeInto2027

dailydatabricks.tips/s/jobs-auto-access-mode
