# Choose the window size when you query a metric view

`WHEN MATCHED THEN UPDATE` | GA | November 2026

## LinkedIn

A 7-day and a 28-day rolling total differ by one number. That number no longer needs its own metric view.

Metric view parameters have been generally available since November 13, 2026. You define a parameter once in the YAML, give it a default, and each caller overrides it:

sales_metrics(window_size => 28)

An integer parameter can set the size of a trailing or leading window, or the offset of a comparison period. Others work in filters, joins, and measures. You need a SQL warehouse or Databricks Runtime 18.2 or above.

What to know before you add one:
- A metric view with parameters can't be materialized.
- Only the number is a parameter. The unit (day, month, year) stays in the YAML.
- For a negative offset, pass -1. A minus sign in front of the parameter name is not valid.

WHEN MATCHED THEN UPDATE SET metric_view_parameters = 'GA'

dailydatabricks.tips/s/metric-view-parameters

#MergeInto2027 #Databricks #UnityCatalog

## X and Bluesky

Metric view parameters are GA on Databricks. Pass the rolling window size at query time: sales_metrics(window_size => 28). The catch: a metric view with parameters can't be materialized. #MergeInto2027

dailydatabricks.tips/s/metric-view-parameters
