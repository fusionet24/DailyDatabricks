# Lakehouse//RT for Lakebase: vertical short script

- **Format:** 9:16 vertical, 1080x1920, about 75 seconds
- **Channels:** YouTube Shorts and LinkedIn native video
- **On camera:** Scott in a corner bubble for the first 15 seconds only. Screen only from the first cut.
- **Companion tip:** `site/tips/SQL Warehouse/LakehouseRTForLakebase.qmd` (short link `/s/lakebase-rt`)

## Before you hit record (off camera)

Do all of this ahead of time so the recording is only the payoff. Steps 1 to 5 of the tip
cover the details.

1. Confirm the workspace is enrolled in the Beta, then turn on **Previews > Lakehouse RT**.
2. Create a Lakebase **Autoscaling** project on Postgres 17 named `dailydatabricks-shop`.
3. Run the Step 1 seed in the Lakebase SQL editor (`public.orders`, 200,000 rows).
4. Run the Step 2 seed on a serverless warehouse (`main.dailydatabricks.customers`).
5. Register the catalog `lakebase_shop` (type **Lakebase Postgres**, **Autoscaling**).
6. Create a **Small** Real-Time warehouse named `rt-demo`, with auto stop set to 10 minutes.
   Start it 2 minutes before recording so the first query isn't a cold start.
7. Run every query once, so you know the result shapes and nothing errors on camera.

**Screen setup:**

- Use a 1080x1920 capture region, or record 1920x1080 and crop to the centre third later.
- Browser zoom to 150%, collapse the left nav, and use a dark editor theme for contrast.
- Open two tabs: **Tab A** is the Lakebase SQL editor (Postgres). **Tab B** is the Databricks SQL
  editor attached to `rt-demo`.
- Paste the queries into Tab B as separate statements, ready to highlight and run.
- Hide workspace URL, email and any tokens. Close notifications.

## Shot list

| # | Time | Visual | Voiceover (Scott) | On-screen text |
|---|---|---|---|---|
| 1 | 0:00-0:05 | Scott in the corner bubble. Background is carousel slide 1 ("ONE ENDPOINT. BOTH STACKS.") | "Your dashboards are either slowing down your app, or they're an hour out of date." | **Fresh or safe. Pick one?** |
| 2 | 0:05-0:15 | Scott in the corner bubble. Cut to the Previews page with **Lakehouse RT** toggled on. | "Not any more. Databricks Lakehouse RT can now query Lakebase Postgres directly. Let me show you on my workspace." | **Lakehouse//RT for Lakebase (Beta)** |
| 3 | 0:15-0:23 | **Cut. Scott off screen.** Catalog Explorer: `lakebase_shop`, type Lakebase Postgres. Expand to `public.orders`. | "I've registered my app's Postgres database in Unity Catalog. It's just another catalog now." | `lakebase_shop` = live Postgres |
| 4 | 0:23-0:33 | Tab B, warehouse picker shows **Real-Time**. Run the order board query. | "On a Real-Time warehouse, this is plain Databricks SQL against my live orders table." | **Live orders. Zero pipelines.** |
| 5 | 0:33-0:45 | Highlight the `FROM` and `JOIN` lines, then run the join. Results by segment. | "And here's the bit that used to need CDC and a pipeline. Live Postgres orders, joined to a Delta customers table. One query, one endpoint." | Postgres + Delta, one query |
| 6 | 0:45-0:55 | Tab A. Type and run the `INSERT ... 99999.99`. Show the `RETURNING` row. | "Let's prove it's live. I'll drop a ninety-nine-thousand-pound order into Postgres." | Writing to Postgres... |
| 7 | 0:55-1:03 | Tab B. Run the lookup query. The row appears with the customer's name and segment. | "Straight back to the lakehouse, and there it is. No refresh, no sync job. And my Postgres instance never ran the analytics." | **Committed 2 seconds ago** |
| 8 | 1:03-1:12 | Carousel slide 5 ("Watch for"), slow zoom. | "It's a Beta. It's read-only, mind your column types, and it's built for interactive queries under two minutes." | Read-only · No jsonb/enums · 2 min cap |
| 9 | 1:12-1:17 | Carousel slide 6 (CTA). | "Full walkthrough with every query is on DailyDatabricks dot tips. Follow for more." | dailydatabricks.tips/s/lakebase-rt |

## Queries used on camera

Shot 4, on the Real-Time warehouse:

```sql
SELECT status, count(*) AS orders, sum(amount) AS revenue
FROM lakebase_shop.public.orders
WHERE created_at >= current_timestamp() - INTERVAL 1 DAY
GROUP BY ALL
ORDER BY revenue DESC;
```

Shot 5, on the Real-Time warehouse:

```sql
SELECT c.segment, c.country, count(*) AS orders, sum(o.amount) AS revenue
FROM lakebase_shop.public.orders AS o
JOIN main.dailydatabricks.customers AS c USING (customer_id)
WHERE o.created_at >= current_timestamp() - INTERVAL 7 DAYS
  AND o.status <> 'cancelled'
GROUP BY ALL
ORDER BY revenue DESC
LIMIT 10;
```

Shot 6, in the Lakebase SQL editor (Postgres):

```sql
INSERT INTO public.orders (customer_id, status, amount)
VALUES (42, 'paid', 99999.99)
RETURNING order_id, created_at;
```

Shot 7, on the Real-Time warehouse:

```sql
SELECT o.order_id, o.amount, o.created_at, c.name, c.segment
FROM lakebase_shop.public.orders AS o
JOIN main.dailydatabricks.customers AS c USING (customer_id)
WHERE o.amount = 99999.99;
```

Between takes, reset Shot 6 in the Lakebase editor with
`DELETE FROM public.orders WHERE amount = 99999.99;`.

## Edit notes

- Burn in captions. Most LinkedIn video plays muted.
- Shot 7 is the money shot. Add a quick zoom on the new row and a soft "ding".
- Keep the Delta customers table name visible in Shot 5, because "Postgres + Delta" is the hook.
- End on the CTA frame for a full second so YouTube picks a clean loop point.

## Titles and descriptions

**YouTube Shorts title:** Query live Postgres from your lakehouse (no pipeline) #Databricks

**YouTube description:**

> Databricks Lakehouse//RT can now query Lakebase Postgres directly (Beta). Run analytics on
> live operational data, join it to Delta, and keep your OLTP database untouched.
> Full walkthrough with every query: https://dailydatabricks.tips/s/lakebase-rt
> #Databricks #Lakebase #Postgres #DataEngineering #LTAP

**LinkedIn video caption:** see `LakehouseRTForLakebase-social.md`.

## After the shoot

Stop the `rt-demo` warehouse. If you don't need the demo again, drop `lakebase_shop`,
`main.dailydatabricks.customers` and the Lakebase project.
