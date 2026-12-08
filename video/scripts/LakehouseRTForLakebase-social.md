# Lakehouse//RT for Lakebase: social copy

Carousel: `carrousels/LakehouseRTForLakebase.pdf` (6 slides). Short link:
`https://dailydatabricks.tips/s/lakebase-rt`. Scheduling is handled separately.

## LinkedIn: carousel post

> Your dashboards are either slowing down your app or showing yesterday's numbers.
>
> Databricks just removed that trade-off.
>
> Lakehouse//RT can now query Lakebase Postgres directly (Beta). Register your app's database
> in Unity Catalog, point a Real-Time SQL warehouse at it, and you can:
>
> ✅ Run analytics on rows committed seconds ago
> ✅ Join live Postgres tables to Delta in one query
> ✅ Leave your OLTP performance alone, because the analytics runs on separate compute
>
> There's no CDC, no pipeline and no second copy. Databricks reports 18x faster on average than
> running the same queries on Postgres.
>
> It is a Beta, so read slide 5 before you build on it: it's read-only, some types (jsonb,
> enums, arrays) aren't supported yet, and there's a 2-minute query cap.
>
> I've put the full walkthrough, with seed data and every query, on DailyDatabricks:
> 👉 https://dailydatabricks.tips/s/lakebase-rt
>
> Would you point dashboards at live Postgres, or keep a sync pipeline for now?
>
> #Databricks #Lakebase #Postgres #DataEngineering #LTAP

## LinkedIn: video caption (for the short)

> One SQL endpoint for your app data and your lakehouse. 👇
>
> In 75 seconds: I insert an order into Postgres, then query it from the lakehouse, joined to
> Delta, with no pipeline in between.
>
> Lakehouse//RT for Lakebase is in Beta now. The full walkthrough is here:
> https://dailydatabricks.tips/s/lakebase-rt
>
> #Databricks #Lakebase #Postgres #DataEngineering

## X: thread (attach carousel slides as images)

1. Databricks Lakehouse//RT can now query Lakebase Postgres directly (Beta).

   Live app data + Delta, one SQL endpoint, and no pipeline. 🧵 [slide 1]

2. The old trade-off: query Postgres and slow your app, or copy the data out and get stale
   numbers. [slide 2]

3. How it works: RT reads Lakebase's columnar copy in object storage, asks Postgres for the
   current LSN, and merges the newest changes. You get a consistent snapshot and your OLTP
   database barely notices. [slide 3]

4. Register the database as a Lakebase Postgres catalog in Unity Catalog. Then it's just a join. [slide 4]

5. It's a Beta: read-only, no jsonb/enums/arrays yet, and a 2 min query cap. [slide 5]

   Full walkthrough with seed data: https://dailydatabricks.tips/s/lakebase-rt

## Bluesky (single post, attach slide 1 and slide 4)

> Databricks Lakehouse//RT can now query Lakebase Postgres directly (Beta). 🐘⚡
>
> Join live app rows to Delta in one query, with no pipeline and no load on your OLTP database.
>
> Walkthrough with seed data and every query: https://dailydatabricks.tips/s/lakebase-rt
