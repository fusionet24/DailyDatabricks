# Replace the six models that retire by mid-March 2027

`WHEN MATCHED THEN DELETE` | Ends January 14, 2027 | November 2026

## LinkedIn

Six models on Databricks Foundation Model APIs retire by March 15, 2027. The first one goes on January 14.

- January: Gemini 3.7 Flash (14), DeepSeek V4.1 Flash 1017 Fast (22), Llama 3.3 70B in Europe and Asia Pacific (31)
- February: GLM 5.2 (4), DeepSeek V4.1 Flash 1017 (19)
- March: Claude Sonnet 4.5 (15)

After its date, a model is gone and calls to it fail. The notices don't mention a redirect to the replacement.

Check the replacement as well. In late December, the Azure docs didn't list Gemini 4 Hydrogen, the recommended successor to Gemini 3.7 Flash.

The post has a system table query that shows who still calls these models.

WHEN MATCHED THEN DELETE  -- six models, January 14 to March 15

dailydatabricks.tips/s/model-retirements

#MergeInto2027 #Databricks #LLM

## X and Bluesky

Gemini 3.7 Flash retires on Databricks on January 14, 2027. Five more models follow by March 15, including Claude Sonnet 4.5. Find out who still calls them with one system table query. #MergeInto2027

dailydatabricks.tips/s/model-retirements
