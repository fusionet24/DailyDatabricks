# Cache DataFrames on serverless compute

`WHEN NOT MATCHED THEN INSERT` | Public Preview | October 2026

## LinkedIn

df.cache() now works on serverless compute. It doesn't behave like the one on your cluster.

DataFrame caching on serverless has been in Public Preview since October 23, 2026. It is on by default in most workspaces and needs environment version 5 or above.

What differs from classic compute:
- cache() runs the query right away. It doesn't wait for the first action
- Only DataFrames derived from the cached one read the snapshot. Building the same query again goes back to the source tables
- The snapshot never picks up new data, and it lasts seven days at most
- unpersist() destroys the DataFrame. Any later query on it raises an error

Also give your aggregates an alias. A DataFrame with a column named sum(amount) can't be cached.

WHEN NOT MATCHED THEN INSERT VALUES ('serverless DataFrame caching')

dailydatabricks.tips/s/serverless-caching

#MergeInto2027 #Databricks #ApacheSpark

## X and Bluesky

df.cache() now works on Databricks serverless compute (Public Preview).

It runs right away, keeps a fixed snapshot, and serves only DataFrames derived from the cached one. unpersist() destroys the DataFrame.

#MergeInto2027

dailydatabricks.tips/s/serverless-caching
