# Keep system table history past 13 months

`WHEN MATCHED THEN UPDATE` | GA | November 2026

## LinkedIn

Your Databricks audit log forgets everything older than 395 days, unless an account admin changes one number.

Configurable retention for system tables went GA on November 18, 2026. One account-wide setting, from 30 to 3,650 days, covers the supported system tables. The first 395 days are free. Beyond that, you pay Databricks storage charges.

Decide early, because an increase doesn't bring back data that has already expired.

Three more details:
- A lower value permanently deletes older records after a seven-day grace period.
- Going below 395 days saves nothing.
- system.billing.usage is not affected. It already has indefinite retention.

WHEN MATCHED THEN UPDATE SET system_table_retention = '30 to 3,650 days'

dailydatabricks.tips/s/system-table-retention

#MergeInto2027 #Databricks #DataGovernance

## X and Bluesky

Databricks system tables drop most data after 395 days. Account admins can now set 30 to 3,650 days for the whole account. Do it early: an increase doesn't restore expired rows. #MergeInto2027

dailydatabricks.tips/s/system-table-retention
