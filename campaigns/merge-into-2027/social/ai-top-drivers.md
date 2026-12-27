# Find which segments moved a metric with ai_top_drivers

`WHEN NOT MATCHED THEN INSERT` | GA | December 2026

## LinkedIn

Revenue dropped last week. Now you write one GROUP BY per dimension until something stands out.

ai_top_drivers does that search in one SQL statement, and it has been generally available since December 11, 2026. You label each row as control or test, name the metric, and get back the segments that contributed most to the change, including pairs such as store and channel.

Check three things before you trust the ranking:

- Cast numeric IDs to STRING. Otherwise ZIP codes and store IDs can be grouped into low, medium, and high ranges.
- Segments under 5% of the rows are hidden by default. Lower min_support to see them.
- Rows with a NULL metric are dropped before the analysis.

It runs on the compute you call it from, with no separate inference charge. That compute needs Photon. In some workspaces, an admin must turn the function on first.

WHEN NOT MATCHED THEN INSERT VALUES ('AI_TOP_DRIVERS')

dailydatabricks.tips/s/ai-top-drivers

#MergeInto2027 #Databricks #SQL

## X and Bluesky

ai_top_drivers is GA in Databricks. One SQL call ranks the segments behind a metric change. Cast numeric IDs to STRING first, or your store IDs can end up in low, medium, and high ranges. #MergeInto2027

dailydatabricks.tips/s/ai-top-drivers
