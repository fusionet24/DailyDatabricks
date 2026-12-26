# Replace all-apis tokens with scoped ones

`WHEN MATCHED THEN DELETE` | Deprecated | December 2026

## LinkedIn

The all-apis scope is gone from the Databricks token UI. Your old all-apis tokens are still out there.

Since December 17, 2026, you can't select it for personal access tokens, OAuth secrets, or app connections. The APIs still accept it, so scripts keep creating full-access credentials until you change them.

What replaces it:
- Explicit scopes with modifiers, such as clusters:read or sql:restricted-query
- Auto-scoping for PATs with a lifetime over 30 days, which narrows a token to the APIs it calls
- Scoped OAuth secrets for service principals

One date to plan for: January 15, 2027. Databricks then starts a gradual move from 30 days of auto-scoping observation to 14. If a token serves a monthly job, set its scopes yourself.

WHEN MATCHED THEN DELETE  -- all-apis in the UI

dailydatabricks.tips/s/scoped-tokens

#MergeInto2027 #Databricks #DataSecurity

## X and Bluesky

Databricks removed the all-apis scope from the token UI. The APIs still accept it, so check your scripts. From January 15, PAT auto-scoping starts to observe 14 days, not 30. Give monthly jobs explicit scopes. #MergeInto2027

dailydatabricks.tips/s/scoped-tokens
