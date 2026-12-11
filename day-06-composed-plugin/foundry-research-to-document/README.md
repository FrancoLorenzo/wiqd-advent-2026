# Foundry research to document

**Observed on 1.0.0:** provisioned to `dev`, installed through the returned
Cowork link, and ran `foundry-research` -> `dev-camp-document` -> built-in Word
to a real `.docx`. The document skill activated naturally from the follow-up
request. **Current source/package: 1.0.1**, reprovisioned with remediation,
but a fresh Cowork task still loaded the older revision and stopped at the
revision guard. The [execution ledger](TEST-SHEET.md) distinguishes the
successful initial handoff from the unverified remediation and delivery gaps.

[Day 6: Three skills. One useful plugin.](https://themanifest.dev/collections/advent-2026/day-06)
explores composition instead of one large prompt. This WIQD-native plugin
adapts two skills from
[Paolo Pialorsi's Copilot Dev Camp for Cowork](https://github.com/PaoloPia/CopilotDevCamp-for-cowork/tree/2eedef03d71f80cb1f55e482e531dabf53f227d1):
[`foundry-research`](https://github.com/PaoloPia/CopilotDevCamp-for-cowork/blob/2eedef03d71f80cb1f55e482e531dabf53f227d1/skills/foundry-research/SKILL.md)
and
[`dev-camp-document`](https://github.com/PaoloPia/CopilotDevCamp-for-cowork/blob/2eedef03d71f80cb1f55e482e531dabf53f227d1/skills/dev-camp-document/SKILL.md).
The upstream MIT [license](LICENSE) is preserved in each packaged skill.
The presentation skill is intentionally out of scope.

## Two focused skills

| Skill / user intent | Input contract | Short workflow | Observable output |
| --- | --- | --- | --- |
| `foundry-research`: "Research Foundry Agent Service prerequisites for developers." | Topic, audience, host/deployment/version scope; optional source URLs and comparison criteria. | Clarify material gaps, search Learn, fetch full pages, map supported claims to evidence, identify unknowns. | `foundry-brief/v1`: dated Markdown brief with status, summary, claims, fetched sources and open questions. No Word artifact. |
| `dev-camp-document`: "Turn that research into a Word one-pager." | Whole brief plus document type, audience, length and save destination. | Check evidence/scope, choose outline, reuse claims, invoke host document creation, confirm artifact. | `foundry-document/v1`: real `.docx` and receipt with location, claim IDs, sources and caveats, or an explicit blocked receipt. |

The skills share **purpose, evidence IDs, source policy, contract version, and
one anonymous Learn connector**, not duplicate research workflows.
[The handoff contract and source policy](references/evidence-contract.md) make
the research output exactly the author's input, keep private information out
of public searches, and prevent unsupported claims. The author requests a
research refresh for new scope or stale evidence,
but does not perform its own platform-wide search sweep.

`npm run prepare` copies the canonical shared contract/policy and license into each
skill folder. Each `SKILL.md` links its own packaged references; the author also
links a document outline. `agentSkills` registers both folders in
`appPackage/manifest.json`; `agentConnectors` registers the shared Learn endpoint
and `tools/microsoft-learn.json` containing live search/fetch definitions.
There is no declarative agent, backend, or separately deployed MCP server.
The connector does **not** create Word documents: that capability must be
available in the Cowork host.

## Prepare and provision

Requirements: WIQD, Node.js 18+, Microsoft 365 provisioning access, and Cowork
access/credits with a working document-creation capability for the runtime test.
From this directory, initialize the environment once:

```powershell
Copy-Item .\env\.env.dev.example .\env\.env.dev
```

Do not overwrite an existing deployment environment. `dev` uses the generated
`shared` scope; this exercise does not grant collaborators access or publish
to the tenant catalog. For a separate personal deployment, initialize
`.env.local` from `.env.local.example` and consistently select `--env local`.
Do not copy deployment IDs between environments.

```powershell
npm run prepare
npm test
wiqd plugin validate --mode source --path . --env dev
wiqd plugin provision --path . --env dev
```

The prepare command refreshes Learn tool definitions over the network and fails
explicitly on discovery errors. No npm dependencies need installation. Inspect
changed tool schemas before reprovisioning. Source validation is offline project
validation, not proof of skill execution or document generation.

Provisioning returns separate **Cowork install/test** and Chat links. Open the
returned Cowork link, install/enable this plugin, and follow the
[scenario and activation ledger](TEST-SHEET.md) in a fresh Cowork task.
Keep deployment URLs/IDs and raw evaluation captures local; do not put them in
this repository. `DEV-DEPLOYMENT.md` is ignored for that purpose.

The manifest, lifecycle files, editor configuration, and icons originate from
`wiqd plugin create`; skills and connector were registered with
`wiqd plugin add`. Developer website/privacy/terms URLs are development
placeholders, not production policies. Replace them before distribution.

## Changes from the community sources

The original research skill covered a broad fixed set of Foundry topics.
This adaptation limits research to the requested question and requires fetched
evidence. The original document skill performed another broad research sweep;
this one consumes the versioned brief, preserves claim/source IDs, and requests
targeted research only for gaps. It requires a confirmed Word artifact rather
than promising formatting or page count without observation.

The local package checks cover reference synchronization, packaged relative
links, preserved licensing, two-skill registration, and the shared connector's
tool schemas. They do not execute either skill in Cowork.

Version 1.0.0 exposed a runtime materialization gap: Cowork could read the
evidence contract but did not have the separately packaged source policy.
Version 1.0.1 consolidates both into the shared evidence reference, stops when a
required reference cannot be read, requires destination agreement up front,
and prioritizes evidence qualifiers and all open questions over page fitting.
Visible source URLs are required; clickable hyperlinks depend on the host's
document capability and must not be promised when unsupported.
Do not assume reprovisioning updated an installed Cowork copy: the rerun
still showed 1.0.0, its old separate policy link, and the old contract without
the merged policy. The revised runtime behavior remains unverified until
Cowork actually loads the new skill source.

References: [WIQD build/provision guide](https://microsoft.github.io/wiqd/getting-started/build-a-plugin/),
[community source license](https://github.com/PaoloPia/CopilotDevCamp-for-cowork/blob/2eedef03d71f80cb1f55e482e531dabf53f227d1/LICENSE).
