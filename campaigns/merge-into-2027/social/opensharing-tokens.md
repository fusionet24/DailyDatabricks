# Rotate legacy OpenSharing tokens before February 25, 2027

`WHEN MATCHED THEN DELETE` | Ends February 25, 2027 | November 2026

## LinkedIn

If you share data with someone outside Databricks, their token may stop working on February 25, 2027.

OpenSharing (formerly Delta Sharing) bearer tokens issued before February 25, 2026 expire on February 25, 2027 at the latest, even if they were created with no expiration. The earlier cutoff was December 8, 2026.

Start now, because rotation needs work on both sides:
- You rotate the token and send a new activation link
- The recipient installs the new credential. If they use a provider object in Databricks, that takes a REST API call
- The new URL has a different host name in most regions, so their firewall rules may need an update

New tokens last one year at most. Put the next rotation in the calendar.

WHEN MATCHED THEN DELETE  -- OpenSharing tokens from before February 25, 2026

dailydatabricks.tips/s/opensharing-tokens

#MergeInto2027 #Databricks #DeltaSharing

## X and Bluesky

OpenSharing (Delta Sharing) bearer tokens issued before Feb 25, 2026 expire by Feb 25, 2027.

Rotate them now. The recipient has to install a new credential. In most regions, the host name changes too.

#MergeInto2027

dailydatabricks.tips/s/opensharing-tokens
