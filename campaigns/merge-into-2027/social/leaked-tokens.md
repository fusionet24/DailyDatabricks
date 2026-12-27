# Rotate a leaked token before Databricks revokes it

`WHEN NOT MATCHED THEN INSERT` | GA | December 2026

## LinkedIn

Someone commits a Databricks token to a public repo. Since December 19, Databricks revokes it for you.

It covers personal access tokens and service principal OAuth secrets, and it is on by default. Reports come from the GitHub secret scanning partner program and from threat intelligence sources.

Two details to know before the first notice arrives:
- Revocation is immediate only if Databricks also sees suspicious activity. Otherwise the notice gives a date, and the leaked token works until then.
- Suspicious activity without a known leak removes high-risk API scopes from the credential. A job that depends on one of those scopes can fail.

The post has an audit log query that shows which IP addresses signed in with each personal access token in the last 30 days.

WHEN NOT MATCHED THEN INSERT VALUES ('compromised credential protection')

dailydatabricks.tips/s/leaked-tokens

#MergeInto2027 #Databricks #DataSecurity

## X and Bluesky

Databricks now revokes PATs and OAuth secrets that leak publicly. Read the notice closely: unless it also sees suspicious activity, revocation waits for the date given, and the token works until then. #MergeInto2027

dailydatabricks.tips/s/leaked-tokens
