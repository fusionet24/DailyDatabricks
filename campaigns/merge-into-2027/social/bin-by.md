# Spread measurements across time bins with BIN BY

`WHEN NOT MATCHED THEN INSERT` | GA | December 2026

## LinkedIn

A meter reading from 09:15 to 10:15 belongs in three half-hour windows. time_bucket puts it in one.

BIN BY is a new clause in Databricks SQL. Give it a start column, an end column, and a bin width. It returns one row for each bin that the range overlaps, and scales the value by the share of the range in that bin.

Three things to know before you use it:
- Distributed columns must be FLOAT or DOUBLE. Integers and decimals raise an error.
- A running total has to become a change first. counter_diff does that.
- A column you don't list keeps its full value in every bin, so summing it counts it several times.

It needs a SQL warehouse or Databricks Runtime 19 or above.

WHEN NOT MATCHED THEN INSERT VALUES ('BIN BY')

dailydatabricks.tips/s/bin-by

#MergeInto2027 #Databricks #SQL

## X and Bluesky

Databricks SQL has a BIN BY clause. It splits rows with a start and an end into fixed-width time bins and shares the value across them. Distributed columns must be FLOAT or DOUBLE, so cast your decimals. #MergeInto2027

dailydatabricks.tips/s/bin-by
