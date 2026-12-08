# Documentation Diagram: Cowork development package

This native Microsoft 365 project registers:

- `agentSkills[].folder`: `skills/doc-diagram`, whose frontmatter name matches.
- `agentConnectors[].id`: `microsoft-learn`, pointing at
  `https://learn.microsoft.com/api/mcp` with anonymous authorization.
- `mcpToolDescription.file`: `tools/microsoft-learn.json`, containing only
  `microsoft_docs_search` and `microsoft_docs_fetch`.

The skill is copied from the CLI plugin's source by
`node ..\..\scripts\sync-cowork.mjs`; edit the source rather than this copy.
The app's website, privacy, and terms URLs are development-only placeholders.
Replace them before distribution.

## Intended target

Use the **dev** environment with **personal** scope, not the tenant catalog.
From this directory, prepare your own environment if it does not already exist:

```powershell
Copy-Item .\env\.env.dev.example .\env\.env.dev
```

Do not overwrite an existing provisioned environment file. Review
`AGENT_SCOPE=personal` before provisioning. With an appropriately authorized
Microsoft 365 development account:

```powershell
wiqd plugin validate --mode source --path . --env dev
wiqd plugin provision --path . --env dev
wiqd plugin show --path . --env dev
```

Provisioning creates cloud resources. A successful source check is not skill,
connector, package, deployment, or runtime validation. Use the actual returned
Cowork link only after successful provisioning; never construct one from
the Teams app ID. No declarative agent is included, so an agent-chat link
is not the acceptance target.

The separate publish lifecycle submits to the tenant catalog and is not part
of this personal exercise. Keep generated packages, environment IDs, and
install links local.

## Current evidence

The December 8, 2026 attempt created a Teams app record but failed at
`copilotAgent/publish` with HTTP 400, `RAIViolation`. No M365 title ID or
Cowork link was returned. Subsequent TDP package validation passed without
resolving that provisioning rejection. No retry or tenant publication was
performed. The partial resource remains recorded in the ignored environment
file; do not assume there are no cloud resources.

The narrow diagram evaluation ran through the local CLI plugin, not Cowork.
See the [test sheet](../../TEST-SHEET.md) for its evidence review and the
remaining host acceptance work.
