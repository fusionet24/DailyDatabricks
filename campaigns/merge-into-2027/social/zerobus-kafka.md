# Send Kafka producer traffic straight to a Delta table

`WHEN MATCHED THEN UPDATE` | GA | December 2026

## LinkedIn

You can point a Kafka producer at a Delta table. A Java client fails until you change one default.

The Kafka-compatible APIs for Zerobus Ingest went GA on December 3, 2026. The topic name is your Unity Catalog table name, and the records land in Delta. There is no broker to run and no Databricks SDK to add.

What to change in the producer:

- enable.idempotence=false. Java clients 3.0 and above turn it on, and Zerobus doesn't support it
- compression.type=none. Compressed batches are rejected
- Put everything you need in the JSON value. Keys, headers, and timestamps are ignored

Delivery is at least once, so plan for duplicates.

WHEN MATCHED THEN UPDATE SET zerobus_kafka_api = 'GA'

dailydatabricks.tips/s/zerobus-kafka

#MergeInto2027 #Databricks #ApacheKafka

## X and Bluesky

Any Kafka producer can now write to a Databricks Delta table through Zerobus Ingest (GA). Java clients need enable.idempotence=false and no compression. Keys and headers are ignored. #MergeInto2027

dailydatabricks.tips/s/zerobus-kafka
