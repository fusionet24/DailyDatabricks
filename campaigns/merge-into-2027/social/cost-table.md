# Query dollar costs without joining list prices

`WHEN NOT MATCHED THEN INSERT` | Beta | December 2026

## LinkedIn

You no longer need to join system.billing.usage to system.billing.list_prices to get a cost.

Since December 4, 2026, system.billing.cost holds the cost of each usage record in US dollars, with add-on charges and discounts. It is in Beta, and an account admin turns it on in the account console.

A second Beta table, system.billing.attributed_cost, estimates what each query on a shared SQL warehouse cost and shows who ran it.

Before you build a report on them:
- On Azure you get list cost only. effective_cost is always NULL.
- Sum all rows. If you filter on ORIGINAL, you miss the corrections and report the old price.
- The totals don't match your invoice. Credits and taxes are not in the table.
- Attributed cost leaves out the time a warehouse had no queries running.

WHEN NOT MATCHED THEN INSERT VALUES ('system.billing.cost')

dailydatabricks.tips/s/cost-table

#MergeInto2027 #Databricks #FinOps

## X and Bluesky

New Databricks Beta: system.billing.cost has usage costs in dollars, add-ons included. No more join to list_prices. An account admin has to turn it on. On Azure it shows list cost only. #MergeInto2027

dailydatabricks.tips/s/cost-table
