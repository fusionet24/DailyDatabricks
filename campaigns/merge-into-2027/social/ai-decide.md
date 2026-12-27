# Turn text into typed decisions with ai_decide

`WHEN MATCHED THEN UPDATE` | GA | November 2026

## LinkedIn

Your LLM classifier returns a label. It doesn't tell you when that label was close to a coin toss.

ai_decide is now generally available in Databricks SQL. You pass one input and several questions, and each answer comes back typed:

- noul (the real spelling): a probability from 0 to 1
- choice: one of up to 255 labels, with a probability for each
- score: a position on a scale of 2 to 10 steps that you describe

That lets you send unclear tickets to a person and route the rest in SQL.

Two things to know first. Failed rows don't stop the query. They return a null response and an error_message. And if you used the Beta, the version 1.0 syntax loses support on February 1, 2027, so set version 2.0 in every call.

WHEN MATCHED THEN UPDATE SET ai_decide = 'GA'

dailydatabricks.tips/s/ai-decide

#MergeInto2027 #Databricks #SQL

## X and Bluesky

ai_decide is GA in Databricks SQL. Ask several questions about one text and get probabilities, labels, or scores back. The version 1.0 syntax from the Beta loses support on February 1, 2027. #MergeInto2027

dailydatabricks.tips/s/ai-decide
