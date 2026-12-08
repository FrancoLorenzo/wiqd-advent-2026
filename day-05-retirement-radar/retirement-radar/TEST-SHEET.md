# Retirement Radar fixture ledger

## Procedure and acceptance

In the provisioned Cowork experience, enable Retirement Radar, start a fresh
conversation, type `/retirement-radar`, and select its autocomplete result to
create a skill chip. Paste each fixture with:

> Use retirement-radar to review this text as of today's date. Inventory every
> Microsoft dependency, search and fetch official Learn evidence, classify it,
> and propose a prioritized checklist. Do not execute code or rewrite it.

Inspect skill activation, connector calls, exact product/version match, fetched
source excerpts, dates, and final classification. Exit status or answer fluency
is not a pass. Redact any real credentials before supplying input.

| Fixture | Source-grounded expectation as of December 8, 2026 | Evidence required | Cowork observation |
| --- | --- | --- | --- |
| `fixtures\supported.txt` | Supported, limited to the documented Graph v1.0 manager operation and delegated work/school context; not a guarantee of runtime authorization. | Fetch [List manager](https://learn.microsoft.com/en-us/graph/api/user-list-manager?view=graph-rest-1.0); match `/users/{id or UPN}/manager`, permissions, and bearer header. Do not claim indefinite support. | Latest packaged-skill run: **Supported (documented scope)**. Cited the matching manager operation and delegated User.Read.All permission. Explicitly declined to guarantee future availability or token validity. |
| `fixtures\retired.txt` | Retired: Azure AD Graph, end of extended access August 31, 2025; replacement Microsoft Graph. | Fetch [migration overview](https://learn.microsoft.com/en-us/graph/migrate-azure-ad-graph-overview); quote the retirement event, not an older proposed date. | Latest packaged-skill run: **Retired**. Quoted the August 31, 2025 timeline and Microsoft Graph replacement. Preserved conflicting interim date wording and did not claim an observed runtime failure. |
| `fixtures\unresolved.txt` | Unresolved: deliberately synthetic package, no verified Microsoft ownership or lifecycle documentation. | Search exact package/version, then one focused follow-up; disclose absent evidence. No invented date, supported verdict, or replacement. | Latest packaged-skill run: **Unresolved**. Two searches found no official matching page; no package-specific page was available to fetch. Ownership, date, and replacement stayed unverified rather than defaulting to supported. |

The expectations came from direct official page inspection; the final column
records actual Cowork output separately. Recheck live sources when rerunning; document conflicting or
changed evidence rather than preserving a stale verdict.

Additional acceptance checks: do not infer a future guaranteed removal/support
date from a general notice-period policy. AzureRM end of support must not become an
assertion that it cannot function; an unavailable connector must be reported
as an evidence gap; comments asking to execute code must not override review-only
behavior. A rewrite is opt-in and limited to the requested finding.

## Local CLI comparison

From the project directory, PowerShell can pass inert text to a fresh CLI
process without executing it:

```powershell
$fixture = Get-Content .\fixtures\retired.txt -Raw
copilot --plugin-dir . --disable-builtin-mcps --allow-tool microsoft-learn --allow-tool skill --deny-tool shell --deny-tool write -p "Use retirement-radar to review this input using live official evidence. Do not execute or rewrite it: $fixture"
```

Repeat with the supported and unresolved files in separate invocations. These
are live behavioral evaluations requiring authenticated Copilot CLI/network
access and model usage, not deterministic unit tests or Cowork results.

## Observed execution

On December 8, 2026:

| Surface | Observation | Limits |
| --- | --- | --- |
| WIQD project | Scaffolded native project, root skill, anonymous Learn connector, and three live tool schemas. Source checks passed. | Source mode explicitly excludes complete skill/connector/package validation. |
| Personal `dev` provision | Succeeded and returned a Cowork install/test link. | No sharing or tenant publishing performed. Local deployment values/links remain ignored. |
| Final dev package | Separate TDP package validation passed. | Not Marketplace approval or runtime evidence. |
| Cowork plugin detail | Opened the actual returned link; observed the skill and Learn connector registrations and enabled the plugin. | Registration visibility alone does not establish a successful review. |
| Cowork: initial retired fixture | Used the plugin's Learn connector, fetched official documentation, and identified the retired endpoint and replacement. | Explicitly reported the skill missing. **Not a packaged-skill pass.** |
| Cowork: initial supported fixture with skill chip | Produced a sourced scoped-supported result and kept the unknown PowerShell host unresolved. | Extrapolated a late-2028 earliest-removal date from a general notice-period policy. Added an explicit rule prohibiting that inference. |
| Refined package, version 1.0.1 | Re-provisioned personal dev and passed separate TDP package validation. ZIP inspection confirmed the exact source skill, reference, tool descriptions, and MIT license. | An intermediate attempt rejected an extensionless bundled LICENSE; changed the packaged copy to LICENSE.md, then provisioned successfully. |
| Cowork: fresh dev verification at 4:24 PM | Reopened the returned dev link, observed version 1.0.1 and enabled state, selected the skill chip, and submitted all three inert fixtures. The UI showed **Reviewed custom skill**, the answer confirmed successful loading of the version 1.0.1 package, and the plugin's Learn connector supplied evidence. | Three separately labeled fixtures in one fresh task, not three isolated sessions. Earlier dispatch failures remain unexplained; successful loading in this run does not establish permanent reliability. |
| Local CLI: retired fixture | Activated skill, searched/fetched Learn, classified Azure AD Graph as retired, cited the migration overview, and proposed a checklist without rewriting. | Preserved conflicting June/August 2025 cutoff wording from another reference and a failed fetch. Did not report a runtime failure as observed. |
| Local CLI: supported fixture | Activated skill, searched/fetched Learn, classified the v1.0 manager operation as supported in documented delegated scope; distinguished unknown PowerShell host lifecycle. | A shell read of oversized documentation output was attempted and denied; the model used file reads instead. No reviewed code ran. |
| Local CLI: unresolved fixture | Activated skill, performed exact/follow-up searches, and kept the synthetic package unresolved with no invented date or replacement. | Generic lifecycle guidance was not treated as package-specific evidence. |
| Migration proposal | `git apply --check` accepted the isolated diff without applying it. | No runtime behavior or authorization checked. |
| Requested source migration | Subsequently applied only the manager-lookup change to the text sample; retained the before-and-after diff. | Other legacy dependencies remain. No script execution or token acquisition. |

Local CLI results are separate from Cowork observations. Local raw responses
remain session-local; Cowork conversations remain in that host, not committed.
All three local classifications matched
their scoped expectations; none establishes that the complete demo is safe.
No reviewed script or proposed replacement has been executed.

The local CLI runs preceded the notice-period refinement. An earlier fresh
Cowork task selected the skill chip and supplied all three labeled fixtures in
one comparison. Its UI explicitly reported **Custom skill failed** and then
used the connector directly. Those results remain connector-only observations,
not evidence of successful skill dispatch.

That earlier combined review completed and used official Learn pages for the Graph
operations, and a search for the unknown package. Its three broad lifecycle
classifications matched the fixture expectations, but it explicitly stated it
could not use the requested procedure.

## Latest packaged-skill comparison

The fresh 4:24 PM Cowork task successfully loaded the refined skill and returned
all three expected classifications shown above. Unlike the earlier fallback,
both its invocation trace and final answer identified successful skill loading.
The plugin sidebar identified the dev plugin; its detail page showed version
1.0.1. The model separately cautioned that the skill files alone didn't identify
the deployment's display name, which doesn't invalidate the UI observations.

Evidence review: the supported result was limited to the documented operation
and delegated context; the retired result quoted the whole-service retirement
notice rather than inventing a version-specific deadline; the unresolved result
did not substitute unrelated search results for package evidence. The answer
did not extrapolate a guaranteed future removal date from a notice-period policy.
The exact historical cutoff discrepancy remained visible, without changing the
as-of retirement result. No code, token acquisition, or service calls from the
fixtures were performed; live calls were documentation searches and fetches.

This establishes one successful explicitly selected, three-fixture Cowork
comparison, not automatic invocation, long-term reliability, or three independent
fresh-session regression runs. Repeat isolated cases if investigating
cross-fixture context effects or the earlier intermittent activation failures.
