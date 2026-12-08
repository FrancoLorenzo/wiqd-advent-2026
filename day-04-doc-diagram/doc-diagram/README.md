# Documentation diagram

A local Copilot CLI plugin combining a diagram-authoring skill with the public
Microsoft Learn remote MCP connector. The skill controls the workflow and output;
the separately hosted server supplies documentation search and page retrieval.
No API key or local MCP server is needed.

## Load

From this directory:

```powershell
copilot --plugin-dir .
```

Ask:

> Use doc-diagram to explain how a Microsoft 365 Copilot plugin combines a
> skill and a remote MCP connector. Use current Microsoft Learn sources.

The answer must contain a sourced component list, exactly one Mermaid diagram,
and a source-to-relationship table. Every edge has an ID, a classification,
and supporting evidence from a fetched page. Requirements, documented behavior,
and optional choices are distinct. Requested relationships without evidence
are listed as not drawn, never added as speculative arrows.

A vague question without usable conversation context produces a focused
clarification instead of an invented architecture.

## Evaluation

See [TEST-SHEET.md](TEST-SHEET.md) for the vague and unsupported-relationship
cases, acceptance criteria, and execution results.

## Cowork development target

The native Microsoft 365 project is in `cowork\doc-diagram`. Its manifest
registers one root skill and one anonymous Learn connector with two packaged
tool descriptions. See its [setup instructions](cowork/doc-diagram/README.md).

`plugin.json` is the local CLI registration, not a Microsoft 365 app manifest.
WIQD's Open Plugin import rejected that CLI format, so the native project
was created with `wiqd plugin create` instead. Do not treat the two formats
as interchangeable.

After editing the CLI skill or tool allowlist, synchronize the native package
from this directory with Node.js 18 or newer:

```powershell
node .\scripts\sync-cowork.mjs
```

This copies the skill and captures fresh schemas for the two allowed tools
from the public Learn endpoint. It also checks the native skill and endpoint
registrations. It does not provision or publish anything.

The initial personal `dev` provision attempt failed Microsoft 365's server-side
Responsible AI validation; no Cowork install link was returned. Source checks
and subsequent package validation passed, which does not establish deployment
or runtime success. See [evaluation results](TEST-SHEET.md).

References:

- [Build or reuse skills](https://learn.microsoft.com/en-us/plugins/build-reuse-skills)
- [Configure remote MCP servers](https://learn.microsoft.com/en-us/plugins/configure-plugin-mcp-servers)
