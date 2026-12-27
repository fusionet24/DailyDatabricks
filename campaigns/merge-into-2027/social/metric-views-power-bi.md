# Publish a metric view to Power BI without losing measures

`WHEN NOT MATCHED THEN INSERT` | GA | December 2026

## LinkedIn

You publish a metric view to Power BI and one of the measures isn't there.

Publishing Unity Catalog metric views as Power BI semantic models is now generally available. Eligible measures are converted to DAX, and Power BI queries the metric view itself.

The catch is in the YAML. Power BI works only with the columns of the model, so a measure is dropped if it reads a column that you didn't declare under fields. SUM(unit_price * quantity) needs both columns declared.

- Catalog Explorer offers Fix and publish, which adds the missing fields if you can edit the metric view
- A scheduled Power BI task doesn't. It drops the measure
- In Import mode, Unity Catalog access controls no longer apply to the data

WHEN NOT MATCHED THEN INSERT VALUES ('metric views in Power BI')

dailydatabricks.tips/s/metric-views-power-bi

#MergeInto2027 #Databricks #PowerBI

## X and Bluesky

Databricks metric views now publish to Power BI as semantic models (GA). Eligible measures become DAX.

Declare every column a measure reads under "fields", or the measure is dropped from the model.

#MergeInto2027

dailydatabricks.tips/s/metric-views-power-bi
