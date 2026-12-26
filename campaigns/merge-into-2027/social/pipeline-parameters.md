# Point one pipeline at dev and prod with parameters

`WHEN MATCHED THEN UPDATE` | GA | October 2026

## LinkedIn

Two copies of the same pipeline SQL, one for dev and one for prod. One copy with parameters is enough.

Pipeline parameters went GA on October 12, 2026. Set defaults in the pipeline settings, override them per run, and read them in SQL as :name. For a table name, use IDENTIFIER(:name).

Before you parameterize everything:

- They work in SQL source code only. Python still reads the Configuration field
- Overriding the source table doesn't move the output. It still goes to the pipeline's default catalog and schema
- A date filter with both a lower and an upper bound triggers a full refresh of a materialized view on each update. Use one side
- A pipeline runs one update at a time, so a for-each task over ten regions runs them one by one

WHEN MATCHED THEN UPDATE SET pipeline_parameters = 'GA'

dailydatabricks.tips/s/pipeline-parameters

#MergeInto2027 #Databricks #Lakeflow

## X and Bluesky

Lakeflow pipeline parameters are GA. Read them in SQL as :name, or IDENTIFIER(:name) for tables. Careful with dates: filtering on both :start and :end forces a full refresh of a materialized view. #MergeInto2027

dailydatabricks.tips/s/pipeline-parameters
