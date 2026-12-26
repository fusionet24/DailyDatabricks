# Change one VARIANT field without rebuilding the document

`WHEN NOT MATCHED THEN INSERT` | GA | November 2026

## LinkedIn

One SQL NULL in the wrong argument, and your UPDATE erases the whole VARIANT document.

Databricks SQL now has functions that edit a VARIANT value by path: variant_set, variant_insert, variant_delete, variant_array_append, variant_pick, and variant_strip_nulls. You no longer convert a document to a string to change one field.

The catch is what they return:
- A SQL NULL value returns NULL for the whole document. Pass parse_json('null') to store a null.
- try_variant_set returns NULL when the path doesn't fit. Filter those rows out of the UPDATE.
- Paths are case-sensitive, so $.Status adds a second field next to status.

They need a SQL warehouse or Databricks Runtime 19 or above.

WHEN NOT MATCHED THEN INSERT VALUES ('VARIANT functions')

dailydatabricks.tips/s/variant-functions

#MergeInto2027 #Databricks #SQL

## X and Bluesky

Databricks SQL can now edit a VARIANT by path: variant_set, variant_insert, variant_delete, and more. Watch the NULLs. A SQL NULL value returns NULL for the whole document, and an UPDATE then erases it. #MergeInto2027

dailydatabricks.tips/s/variant-functions
