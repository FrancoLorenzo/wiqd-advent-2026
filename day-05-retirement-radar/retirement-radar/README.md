# Retirement Radar

[Day 5: Is that old script still safe to run?](https://themanifest.dev/collections/advent-2026/day-05)
combines a review skill with the public Microsoft Learn MCP connector. This
project adapts the [Microsoft sample](https://github.com/microsoft/plugins/tree/77cdf6bab5cdad2879d2670a2b09015394c87828/samples/plugins/retirement-radar-plugin)
(MIT; see [LICENSE](LICENSE)). The demo adapts its intentionally outdated
script as inert `.txt`, not an executable workload. Only the manager-lookup
block has been migrated; the diff preserves that block's original text.

The local changes separate **Unresolved** from **Supported**, distinguish end
of support from shutdown, and make rewriting opt-in. Age and missing search
results are not proof that a dependency is retired or supported. No reviewed
script or proposed replacement should be executed during this exercise.

## Provision the Cowork development target

The project root is a WIQD-native standalone plugin: one root skill, one
anonymous remote connector, and three packaged tool descriptions. No declarative
agent or hosted backend is needed. Requirements: WIQD, Node.js 18+, appropriate
Microsoft 365 access, and Copilot Cowork access/credits for runtime review.

From this directory:

```powershell
Copy-Item .\env\.env.dev.example .\env\.env.dev
node .\scripts\capture-learn-tools.mjs
wiqd plugin validate --mode source --path . --env dev
wiqd plugin provision --path . --env dev
```

Copy the example only for initial setup; do not overwrite existing deployment
state. The example uses `AGENT_SCOPE=personal`; do not share or tenant-publish
this exercise. If sign-in is required, use WIQD's supported interactive sign-in.
The Learn connector itself requires no API key or connector sign-in.

Open the **actual install/test link returned by provisioning**, install/enable
Retirement Radar in Cowork, and start a new Cowork task. Type `/retirement-radar`
and **select the skill from the autocomplete menu** so it becomes a skill chip.
Then paste `demo\legacy-admin-script.txt` with:

> Review this sample script for retired or deprecated Microsoft technologies.
> Cite an official source for each finding and propose a prioritized migration
> checklist. Do not execute the script.

The personal dev plugin, version 1.0.1, was verified in Cowork with all three
fixtures. The latest fresh task showed **Reviewed custom skill**, explicitly
confirmed that the packaged skill loaded, used the Learn connector, and returned
the expected supported, retired, and unresolved classifications with evidence.

Earlier attempts reported a missing/failed custom skill and fell back to the
connector. Their root cause is not confirmed; the later success doesn't prove
the activation issue is permanently resolved. Select the skill explicitly and
inspect the invocation trace. Do not count connector-only output as a skill run.
See the [fixture ledger](TEST-SHEET.md) for the comparison and remaining limits.

Run each [fixture](TEST-SHEET.md) in a fresh Cowork conversation and compare
the classification with the fetched evidence. A valid package or a local CLI
answer does not establish Cowork runtime success. See the test sheet for
observed results and any deployment blockers.

`m365agents.yml` and the icons are WIQD-generated. The developer website,
privacy URL, and terms URL remain development placeholders; replace them
before distribution. Environment values, deployment identities/links, generated
packages, and raw evaluation responses stay local and ignored.

## Inspect one isolated migration

[MIGRATION.md](MIGRATION.md) documents a confirmed Azure AD Graph retirement,
official migration and manager-operation references, the
[before-and-after diff](demo/manager-migration.diff), and behavior-preservation
checks. It changes only the manager lookup, not the remaining legacy modules
or Teams webhook. The change is applied only to the text sample, never executed.

## Optional local CLI comparison

`plugin.json` and `.mcp.json` load the **same native skill source** in the local
CLI; they are not Microsoft 365 app manifests and must not be imported as one.

```powershell
copilot --plugin-dir .
```

Paste a fixture with the explicit instruction to use `retirement-radar`.
Only documentation calls are needed; deny shell/write tools during automated
review as described in [TEST-SHEET.md](TEST-SHEET.md). CLI observations must
be recorded separately from Cowork observations.

References: [Build and provision a plugin](https://microsoft.github.io/wiqd/getting-started/build-a-plugin/),
[remote MCP registration](https://learn.microsoft.com/en-us/plugins/configure-plugin-mcp-servers).
