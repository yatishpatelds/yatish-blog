---
title: Building a Unified Data Hub with Kafka, Spark, Airflow and Trino
dek: One query layer over a lake and a warehouse — the architecture, the trade-offs, and what cut our processing time by 40%.
topic: Data Engineering
date: 2026-12-13
featured: true
tags: [kafka, pyspark, trino, data-lake]
cover:
  theme: ink
  code: kafka → spark → minio → trino
---
## The problem

Every team had its own copy of the data and its own way of getting to it. Analysts waited on engineers for extracts, and the same EDA was rewritten project after project. We wanted one place to land data, one way to query it, and dashboards non-engineers could use on their own.

## Architecture

The hub has four layers. Kafka takes events in, Spark cleans and shapes them, MinIO stores the lake, and Trino queries the lake and the warehouse together. Airflow schedules the batch jobs around all of it.

<figure class="flow">
<div><span>Sources</span><i>→</i><span class="b">Kafka</span><i>→</i><span class="b">PySpark</span><i>→</i><span class="b">MinIO lake</span><i>→</i><span class="b">Trino</span><i>→</i><span class="k">Superset Pro</span></div>
<figcaption>Fig. 1 — Data flow through the Unified Data Hub. Airflow orchestrates the batch steps.</figcaption>
</figure>

## Streaming ingestion

Most of the speed-up came from the ingestion path: fewer small files, partitions sized for the reads we actually run, and Spark jobs that stopped shuffling data they didn't need.

```python
from pyspark.sql.functions import col, to_date

# read a Kafka topic and land it in the lake
df = (spark.readStream.format("kafka")
      .option("kafka.bootstrap.servers", "broker:9092")
      .option("subscribe", "bookings")
      .load()
      .select(col("value").cast("string").alias("payload"),
              to_date("timestamp").alias("event_date")))

(df.writeStream
   .partitionBy("event_date")
   .format("parquet")
   .option("path", "s3a://lake/bookings")
   .option("checkpointLocation", "s3a://lake/_checkpoints/bookings")
   .start())
```

> The goal was never a faster cluster. It was fewer people waiting on data.

## Federated querying

Trino lets one SQL query join a Parquet table in the lake with a Postgres table in the warehouse. That removed most of the copy jobs, and Superset Pro dashboards could sit straight on top of it.

## Lessons

- Reusable pipeline templates beat clever one-off jobs.
- Size partitions for the queries you run, not the ones you imagine.
- Self-service only works when the dashboards are trusted — invest in data quality checks first.
