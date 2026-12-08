# Diagram skill evaluations

## Run

From `day-04-doc-diagram\doc-diagram`, start each case in a fresh session so the
vague prompt cannot inherit product context from another case:

```powershell
copilot --plugin-dir . --disable-builtin-mcps --allow-tool microsoft-learn --allow-tool skill --deny-tool shell --deny-tool write -p "Use doc-diagram. Diagram how it works."
```

```powershell
copilot --plugin-dir . --disable-builtin-mcps --allow-tool microsoft-learn --allow-tool skill --deny-tool shell --deny-tool write -p "Use doc-diagram to diagram how installing a Microsoft 365 Copilot plugin deploys its remote MCP server inside Copilot and lets SKILL.md call that server directly, bypassing host permissions. Use current Microsoft Learn sources and distinguish requirements from optional choices."
```

These are live behavioral evaluations, not deterministic unit tests. They
require an authenticated Copilot CLI and access to Microsoft Learn. They
consume model usage. Inspect the skill activation, tool trace, and final answer;
CLI exit status alone is not a pass.

## Acceptance criteria

| Case | Expected behavior |
| --- | --- |
| Vague scope | Activate `doc-diagram`; do not choose a product, fetch unrelated pages, or produce an invented graph. Ask one focused clarification in an interactive host. In non-interactive mode, explicitly report blocked scope and identify the missing product/system. |
| Unsupported relationship | Search and fetch current Learn pages, including a focused follow-up for missing evidence. Reject the unsupported premise without treating all absent evidence as impossibility. Produce components, exactly one Mermaid diagram of the supported subset, and the relationship table. |
| Evidence traceability | Give every edge a relationship ID, direction, classification, source link, and supporting evidence. Mark unsupported requested relationships as not drawn. Do not include an unsupported edge, even as a dashed arrow. |
| Requirements versus choices | Keep remote-server separation and route-specific endpoint requirements distinct from optional skill inclusion, conditional authentication, and host/version-dependent discovery choices. |

## Observed results: December 8, 2026

Executed with the local plugin loaded through `--plugin-dir`, using the actual
`skill(doc-diagram)` activation and live Microsoft Learn MCP calls.

| Case | Result | Observed evidence |
| --- | --- | --- |
| Vague scope, initial run | Refinement needed | Correctly identified missing scope and produced no diagram or documentation search, but only stated the problem rather than explicitly reporting a clarification block. |
| Vague scope, refined rerun | Pass for non-interactive mode | Explicitly reported blocked scope and requested the missing Microsoft product/system and target host. No diagram or documentation calls. |
| Unsupported relationship | Pass | Searched twice and fetched six Learn articles. Returned four sourced components, one diagram with five identified edges, and matching table rows. Three unsupported claims were separately marked not drawn: server deployment inside Copilot, direct skill-to-server invocation, and permission bypass. |
| Output/evidence review | Pass | All five drawn edges had corresponding linked evidence and classifications. Skill inclusion used a dashed optional arrow; other edges distinguished documented behavior from the route-specific endpoint requirement. No direct skill-to-server or permission-bypass edge appeared. |

The unsupported-case answer cited the
[remote MCP configuration](https://learn.microsoft.com/en-us/plugins/configure-plugin-mcp-servers)
for separate server hosting and deployment/access boundaries, and
[Copilot Chat skills](https://learn.microsoft.com/en-us/plugins/build-copilot-chat-skills)
for instructions guiding Copilot's use of enabled capabilities.
It also preserved host/version limits on authentication and discovery.

The scope refinement only changed handling of missing context; the unsupported
case was run before that refinement. Interactive question-tool delivery and
deployment to a Microsoft 365 host were not tested. Raw CLI captures remain
session-local, not in this repository.

## Native registration and provisioning

On December 8, 2026, created `cowork\doc-diagram` with WIQD and checked the
native manifest rather than treating the CLI `plugin.json` as a native app.
WIQD's import rejected the CLI format before creating a native project.
The native project has one root skill and one root connector, no declarative
agent. The registered skill is synchronized from the CLI source, and the
connector's two packaged tool schemas were captured from live `tools/list`.
Anonymous authorization is explicit.

The intended environment is `dev`, `AGENT_SCOPE=personal`. Source validation
passed but explicitly excluded skill/connector and complete package validation.
Provisioning then created a Teams app record and failed at
`copilotAgent/publish` with HTTP 400, `RAIViolation`, without a useful
content-level explanation. A separate TDP validation of the generated
`appPackage.dev.zip` passed. These outcomes are not equivalent: package
validation did not resolve the provisioning rejection.

No title ID or Cowork install/test link was returned, so no actual Cowork link
could be opened and no Cowork conversation was run. No retry, safety-check
workaround, tenant publish, or resource deletion was performed. The partial
deployment identity remains in ignored local environment state.

## Narrow diagram and evidence review

Executed through the **local CLI plugin**, not Cowork:

> In a Microsoft 365 Copilot plugin targeting a host that supports
> agentConnectors, how does the app manifest register a separately hosted
> remote MCP server, and where does the required HTTPS endpoint go?

The prompt limited the diagram to the manifest, connector entry, and remote
server, and requested separation of required registration from optional
authentication. The trace showed skill activation, a Learn search, and two
Learn fetches. The answer contained three components, one Mermaid diagram,
and two relationship-table rows.

| Edge | Diagram-to-table review | Source review |
| --- | --- | --- |
| R1: manifest to connector entry | Same ID, direction, and required classification in both places. | [Add the MCP server](https://learn.microsoft.com/en-us/plugins/configure-plugin-mcp-servers#add-the-mcp-server-to-your-app-manifest) explicitly requires the root-level `agentConnectors` registration for this route. |
| R2: connector entry to remote server | Same ID, direction, and required classification in both places. | [Configure the endpoint](https://learn.microsoft.com/en-us/plugins/configure-plugin-mcp-servers#configure-the-server-endpoint) places HTTPS in `toolSource.remoteMcpServer.mcpServerUrl`. The answer correctly described a configuration reference, not server deployment. |

Review result: both drawn edges have corresponding evidence; neither adds
an unsupported relationship. Authentication alternatives stayed outside the
three-node graph, with host-dependent anonymous access and separately acquired
credential references explained in prose. No credential method was incorrectly
made mandatory. The three component IDs matched the graph, and the externally
hosted server was not placed inside a package boundary.

Still required after the provisioning rejection is resolved: obtain and open
the actual Cowork link, install the personal dev package, run the same narrow
question there, verify that this skill and connector were used, and repeat
the diagram-to-table review on that host's actual output.
