# Pass yesterday's date to a job without date code

`WHEN NOT MATCHED THEN INSERT` | Beta | November 2026

## LinkedIn

Your nightly job loads yesterday's data. The date subtraction no longer has to live in the notebook.

Lakeflow Jobs can now shift a date inside a dynamic value reference:

{{(job.trigger.time - 1.day).iso_date}}

Set that as the default of a job parameter and your notebook and SQL tasks get the previous day as a string. Units run from minutes to years.

Two things to know before you use it:
- Every value is UTC. 06:00 in Singapore on January 5 is still January 4 in UTC, so minus one day gives you January 3.
- Syntax errors are silent. The task receives the literal text, braces included.

The feature is in Beta. A workspace admin has to turn it on from the Previews page.

WHEN NOT MATCHED THEN INSERT VALUES ('job date arithmetic')

dailydatabricks.tips/s/job-date-arithmetic

#MergeInto2027 #Databricks #DataEngineering

## X and Bluesky

Lakeflow Jobs can do date math in parameters (Beta, turned on by a workspace admin):

{{(job.trigger.time - 1.day).iso_date}}

The result is always a UTC date, which can differ from your local date.

#MergeInto2027

dailydatabricks.tips/s/job-date-arithmetic
