# WIQD Advent 2026

My hands-on projects and experiments for
[A WIQD Christmas - Advent 2026](https://themanifest.dev/collections/advent-2026)
from The Manifest.

I'm following along with **WorkIQ Dev Tools (WIQD)**, building agents and
plugins, trying practical patterns, and keeping the reusable pieces here.

## What I've built so far

| Day | Project | What's here |
| --- | --- | --- |
| [02](https://themanifest.dev/collections/advent-2026/day-02) | [Declarative Agent Explainer](day-02-declarative-agent/README.md) | A focused Microsoft 365 Copilot agent, sample evaluation prompts, and an instruction-refinement diff. |
| [03](https://themanifest.dev/collections/advent-2026/day-03) | [Microsoft Learn Helper](day-03-microsoft-learn-helper/MicrosoftLeanerHelperPlugin/README.md) | A plugin using the public Microsoft Learn MCP server, a Cowork project, and live integration tests. |
| [04](https://themanifest.dev/collections/advent-2026/day-04) | [Documentation diagram](day-04-doc-diagram/doc-diagram/README.md) | A source-grounded diagram skill with a Microsoft Learn MCP connector and edge-case evaluations. |
| [05](https://themanifest.dev/collections/advent-2026/day-05) | [Retirement Radar](day-05-retirement-radar/retirement-radar/README.md) | Evidence-backed dependency reviews, three classification fixtures, and an isolated Azure AD Graph migration proposal. |

More entries will be added as I work through the calendar. Project folders
use `day-NN-description` names to match each Advent day and sort in order.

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

## Follow along

- [The Advent calendar](https://themanifest.dev/collections/advent-2026)
- [My GitHub profile](https://github.com/FrancoLorenzo)
- Share your own progress with **#WIQDAdvent**.
