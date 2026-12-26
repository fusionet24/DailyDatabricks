# Give one job up to five triggers

`WHEN NOT MATCHED THEN INSERT` | GA | December 2026

## LinkedIn

Run the job when the table updates, and at 06:00 in case it doesn't. That used to take two jobs.

Lakeflow Jobs now accept up to five triggers on one job. Mix a schedule, table updates, and file arrivals, or add several of the same type. Each one pauses on its own.

Multiple triggers went to Beta on October 5 and to GA on December 7, 2026.

What to plan for:
- Every trigger starts its own run. The backup schedule also fires on days when the table update already did.
- By default, a job allows one concurrent run. With queueing off, a schedule or table update that fires during a run is skipped.
- An API update to the triggers array replaces the whole array. Send the ones you want to keep.

WHEN NOT MATCHED THEN INSERT VALUES ('multiple job triggers')

dailydatabricks.tips/s/multiple-triggers

#MergeInto2027 #Databricks #DataEngineering

## X and Bluesky

A Lakeflow job can now have up to five triggers (GA). Run on a table update, with a schedule as the backup.

The backup doesn't check whether the first run happened. Make the job safe to run twice.

#MergeInto2027

dailydatabricks.tips/s/multiple-triggers
