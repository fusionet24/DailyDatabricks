# Repair a failed task while the rest of the run continues

`WHEN MATCHED THEN UPDATE` | GA | December 2026

## LinkedIn

One task failed after 10 minutes. The other branch runs for four more hours. You no longer wait to repair it.

Since December 7, 2026, Lakeflow Jobs can repair finished tasks while other tasks in the same run are still running. Fix the notebook or the cluster setting, click Repair run, and the task starts again with the current settings.

The rules:
- The task must have finished. Failed, canceled, skipped, and succeeded all count.
- If the request includes one task that is still running, the whole request is rejected. Dependent tasks count too.
- A repair starts the task from the beginning. If it appended rows before it failed, you can get them twice.

WHEN MATCHED THEN UPDATE SET repair_run = 'works on running job runs'

dailydatabricks.tips/s/repair-running-jobs

#MergeInto2027 #Databricks #DataEngineering

## X and Bluesky

You can now repair a failed Lakeflow Jobs task while the rest of the run is still going.

The repair starts the task from the beginning, so use merge or overwrite instead of append.

#MergeInto2027

dailydatabricks.tips/s/repair-running-jobs
