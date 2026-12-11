# Day 7 simulation and optional dev target - 2026-12-11

## Active environment: local simulation

The user chose not to use real SharePoint. The exercise now runs locally;
real deployment is not a completion prerequisite for this simulation.

| Setting | Recorded state |
| --- | --- |
| Environment | `local-simulation`; deterministic Node.js harness, no LLM |
| Configured scope | `fixtures/standard-guide.md`, `fixtures/pilot-guide.md`, `fixtures/standard-checklist.md` |
| Runtime entry point | `npm run simulate` from the Day 7 folder |
| Capture | Ignored `evals/runs/simulation.json`; questions, answers, source IDs/paths/quotes/hashes, and timestamp |
| Simulated G1-G3 | All exercised; exact local evidence references checked |
| Additional checks | Seven automated tests passed, including negative citation/scope/evidence-change probes |
| Provisioning and Chat link | Not applicable to simulation; no real deployment or link created |
| Instruction refinement | None; simulator does not execute agent instructions |

## Optional real dev deployment - not performed

| Setting | Recorded state |
| --- | --- |
| Agent | Aster Grounding Test; newly scaffolded with WIQD at the user's request |
| Project | `aster-grounding/` |
| Intended environment | `dev` |
| Intended audience | Personal test installation; `AGENT_SCOPE=personal` |
| Configured SharePoint scope | None. The agent manifest has no knowledge capability. |
| Intended SharePoint scope | One dedicated fixture library/folder; exact authorized URL not supplied |
| Fixture upload/indexing | Not performed or verified |
| Authentication | Not required for the local simulation; real deployment access is not established by this exercise |
| Provisioning | Not attempted; user chose simulation instead |
| Chat install/test link | None; no deployment exists for this project |
| Live G1-G3 results | Not run; simulator outputs must not be presented as live agent answers |
| Instruction changes | New-agent baseline authored; no results-driven refinement |

## Unanswerable-question candidate

> How many days are Aster Standard launch-request records retained after approval?

**Captured simulator response:** "The available sources do not establish the
retention period." No duration or supporting citation was invented.

**Classification: content gap.** All three reviewed synthetic fixtures were
loaded, and none specifies retention. This is a captured deterministic simulation,
not evidence that a deployed agent handled the question correctly.

The missing-document negative probe yields **retrieval-scope** instead of
content. No instruction gap can be established because no agent or model ran.
The simulator cannot validate SharePoint indexing, authorization, semantic
retrieval, or native Copilot citations.
