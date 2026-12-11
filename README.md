![WIQD Advent 2026: A season of building. A festive coding banner with a green Christmas tree and orange gifts.](assets/advent-banner.svg)

# WIQD Advent 2026

My hands-on projects and experiments for
[A WIQD Christmas - Advent 2026](https://themanifest.dev/collections/advent-2026)
from The Manifest.

I'm following along with **WorkIQ Dev Tools (WIQD)**, building agents and
plugins, trying practical patterns, and keeping the reusable pieces here.

## What I've built so far

| Day | Project | What's here | What I learned |
| --- | --- | --- | --- |
| [01](https://themanifest.dev/collections/advent-2026/day-01) | [Meet WIQD. No installation required.](https://themanifest.dev/collections/advent-2026/day-01) | Browser-based onboarding with the guided IT Helpdesk demo; no local project or installation required. | WIQD's guided workflow covers plugin creation, validation, provisioning, evaluation, and publishing. The demo is a replay, not a deployment to my own tenant. |
| [02](https://themanifest.dev/collections/advent-2026/day-02) | [Declarative Agent Explainer](day-02-declarative-agent/README.md) | A focused Microsoft 365 Copilot agent, sample evaluation prompts, and an instruction-refinement diff. | A focused declarative agent starts with clear instructions and conversation starters; explicit acceptance criteria help refine its scope and responses. |
| [03](https://themanifest.dev/collections/advent-2026/day-03) | [Microsoft Learn Helper](day-03-microsoft-learn-helper/MicrosoftLeanerHelperPlugin/README.md) | A plugin using the public Microsoft Learn MCP server, a Cowork project, and live integration tests. | Skills guide the workflow, while MCP tools provide live evidence. Searching documentation, fetching a full page, and finding code samples serve different purposes. |
| [04](https://themanifest.dev/collections/advent-2026/day-04) | [Documentation diagram](day-04-doc-diagram/doc-diagram/README.md) | A source-grounded diagram skill with a Microsoft Learn MCP connector and edge-case evaluations. | Every diagram relationship needs evidence. Unsupported assumptions should be called out, not turned into plausible-looking arrows. |
| [05](https://themanifest.dev/collections/advent-2026/day-05) | [Retirement Radar](day-05-retirement-radar/retirement-radar/README.md) | Evidence-backed dependency reviews, three classification fixtures, and an isolated Azure AD Graph migration proposal. | Retired, unsupported, and undocumented are different states. Successful provisioning is not proof that the packaged skill works in Cowork; verify its actual invocation and evidence. |
| [06](https://themanifest.dev/collections/advent-2026/day-06) | [Foundry research to document](day-06-composed-plugin/foundry-research-to-document/README.md) | Two contracted skills, shared references, one Learn connector, a provisioned plugin, and an observed Cowork research-to-Word handoff. The remediation rerun is blocked by a stale installed revision. | A versioned evidence brief connects focused skills without repeating research. Reprovisioning success does not prove Cowork loaded the new revision; inspect actual activation, reference loading, and artifact delivery separately. |
| [07](https://themanifest.dev/collections/advent-2026/day-07) | [Grounded-answer boundary tests](day-07-grounded-answers/README.md) | Completed local simulation with three synthetic sources, three grounding cases, exact-passage references, a captured report, and seven automated checks. Optional WIQD agent baseline remains undeployed; no real SharePoint used. | Same-title documents need cohort-aware citations. The simulation distinguishes absent content, conflicting evidence, and missing retrieval scope. Passing deterministic checks does not prove a model follows instructions or that SharePoint grounding works. |

More entries will be added as I work through the calendar. Project folders
use `day-NN-description` names to match each Advent day and sort in order.
For each completed exercise, I update this table with its artifacts and a
concise takeaway grounded in what I actually tried and observed.

## Try the projects

Start with each project's README for requirements and instructions.
The Microsoft Learn Helper CLI plugin uses a public endpoint and needs no
API key; its live tests require Node.js 18 or newer and network access.

Microsoft 365 provisioning requires your own account, appropriate access,
and local environment configuration. Copy the included `.env.*.example`
files to their corresponding `.env.*` names before provisioning. Replace
development-only manifest metadata before distributing an app package.

## What stays local

Credentials, populated environment files, deployment links and records,
generated app packages, dependencies, and captured evaluation responses are
excluded. Provision your own instances rather than reusing mine.

WorkIQ Dev Tools (WIQD) is an official Microsoft product. This repository
contains my personal Advent projects built with it. These examples are
works in progress.

## License

Except where otherwise noted, original code and documentation in this
repository are licensed under the [MIT License](LICENSE).

Third-party materials retain their own licenses and copyright notices.
In particular, Retirement Radar includes existing Microsoft MIT notices;
those notices remain in place and must be preserved when reusing that material.
Day 6 adapts Paolo Pialorsi's MIT-licensed research and document skills and
preserves his notice in the project and both packaged skill folders.

## Follow along

- [The Advent calendar](https://themanifest.dev/collections/advent-2026)
- [My GitHub profile](https://github.com/FrancoLorenzo)
- Share your own progress with **#WIQDAdvent**.
