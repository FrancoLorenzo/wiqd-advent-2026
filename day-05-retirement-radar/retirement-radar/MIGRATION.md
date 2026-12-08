# One manager lookup: Azure AD Graph to Microsoft Graph

Documentation reviewed December 8, 2026. The isolated change is applied to the
text sample, not executed or validated as a production migration.

## Confirmed finding

Before this change, `demo\legacy-admin-script.txt`, lines 15-18, called
`graph.windows.net` using Azure AD Graph API version 1.6. The original block
is preserved in the before-and-after diff.

The [official migration overview](https://learn.microsoft.com/en-us/graph/migrate-azure-ad-graph-overview)
states: "August 31, 2025: End of extended access to Azure AD Graph. Azure AD
Graph will be fully retired." It explicitly recommends Microsoft Graph.
As of this review, that date has passed: **Retired**, not merely old-looking.
This is lifecycle evidence, not an observed failure of this script.

The local review also found inconsistent cutoff wording in the
[authenticationBehaviors reference](https://learn.microsoft.com/en-us/graph/applications-authenticationbehaviors):
an August 2025 heading alongside June 2025 body wording. Preserve this
documentation discrepancy rather than silently merging the dates. Both dates
precede this review; the exact cutoff discrepancy does not change the retirement
classification. The date quoted above is specifically the migration overview's.

The [Microsoft Graph v1.0 manager reference](https://learn.microsoft.com/en-us/graph/api/user-list-manager?view=graph-rest-1.0)
documents `GET /users/{id | userPrincipalName}/manager`, a bearer-token header,
and a user or organizational contact result. It lists delegated work/school
`User.Read.All` as least privileged, and application permissions as not supported.
Those are the permissions documented on the reviewed page; do not assume an
unattended scheduled-task authentication model is preserved.

## Isolated source change

The complete before-and-after diff is in [demo/manager-migration.diff](demo/manager-migration.diff).
It records the change already applied to the text sample, affecting only the
manager block:

```diff
-# Look up a manager directly through the Graph endpoint
-$token = "<redacted>"
-$mgr = Invoke-RestMethod -Uri "https://graph.windows.net/contoso.onmicrosoft.com/users/alex@contoso.com/manager?api-version=1.6" `
+# Look up a manager through Microsoft Graph using a token for that resource
+$token = "<redacted Microsoft Graph access token>"
+$mgr = Invoke-RestMethod -Uri "https://graph.microsoft.com/v1.0/users/alex@contoso.com/manager" `
     -Headers @{ Authorization = "Bearer $token" }
```

This follows the official HTTP operation rather than introducing an SDK. The
[request-differences migration guide](https://learn.microsoft.com/en-us/graph/migrate-azure-ad-graph-request-differences)
documents the global endpoint/version-path mapping and `objectId` to `id` change.
Remove Azure AD Graph's tenant path and `api-version=1.6`; Microsoft Graph
uses `/v1.0` and the authenticated tenant context. The supplied token is still
a placeholder, and an Azure AD Graph token cannot simply be reused for a
different resource. Obtain an appropriately authorized Microsoft Graph token
through a separately reviewed authentication flow; do not put one in this repo.

## Behavior-preservation checklist

- [ ] Resolve the same synthetic user, `alex@contoso.com`, in the intended
  tenant and cloud. The proposal targets the global Microsoft Graph endpoint.
- [ ] Read only the immediate manager, not a manager chain or expanded users.
- [ ] Keep `$mgr` and PowerShell's `Invoke-RestMethod` JSON deserialization.
  Compare any consumed properties: legacy `objectId` and Graph `id` are not
  interchangeable. The sample does not subsequently consume `$mgr`.
- [ ] Confirm the documented delegated permission, consent, and tenant policy.
  Resolve the unattended scheduling requirement before adopting this proposal.
- [ ] Review the documented `404 Not Found` when a user has no manager and
  distinguish it from permission/identity failures. No new catch hides errors.
- [ ] Leave licensed-user/group reporting, storage deployment, and summary
  payload unchanged; do not mistake that for migration of their dependencies.

These are pending runtime checks, not completed tests. No token was obtained
and neither the original nor replacement was executed. The full demo still
contains MSOnline, AzureAD, AzureRM, and an Office 365 Teams webhook requiring
their own source-backed reviews. For example, the
[AzureRM migration guide](https://learn.microsoft.com/en-us/powershell/azure/migrate-from-azurerm-to-az)
explicitly says AzureRM is no longer maintained or supported but may still
function; that is not proof of shutdown.
