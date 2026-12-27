# Move AI Functions to Databricks Runtime 17.3 by February 1

`WHEN MATCHED THEN DELETE` | Ends February 1, 2027 | November 2026

## LinkedIn

If a job calls ai_query on Databricks Runtime 15.4 or 16.4, it starts failing on February 1, 2027.

From that date, most AI Functions need Databricks Runtime 17.3 LTS or above. That includes ai_query, ai_classify, ai_extract, ai_gen, and ai_summarize. Calls on older runtimes return an error.

Not affected: ai_forecast, ai_top_drivers, ai_detect_anomalies, ai_predict_class, ai_predict_value, vector_search, and the AI Functions REST API.

Joining system.billing.usage with system.compute.clusters surfaces clusters to upgrade. The post has the query. It can miss some usage, so search your code for ai_ calls as well.

17.3 is the minimum. Databricks recommends 18.2 or above for AI Functions.

WHEN MATCHED THEN DELETE  -- AI Functions below Databricks Runtime 17.3

dailydatabricks.tips/s/ai-functions-runtime

#MergeInto2027 #Databricks

## X and Bluesky

On February 1, 2027, ai_query, ai_classify, and most other Databricks AI Functions start returning an error on runtimes below 17.3 LTS. Here is a query that helps you find the clusters to upgrade. #MergeInto2027

dailydatabricks.tips/s/ai-functions-runtime
