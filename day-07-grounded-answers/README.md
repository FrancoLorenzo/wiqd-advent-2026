# Grounded-answer boundary tests

My project for [Day 7: An agent that knows your SharePoint content](https://themanifest.dev/collections/advent-2026/day-07).

A local, synthetic test kit for checking documented facts, missing evidence,
and conflicting or similarly named documents. No real organizational policies
or tenant URLs are included.

**Status: local simulation completed; no real SharePoint required.**
At the user's request, the three local fixtures substitute for the library.
The deterministic simulator exercises the expected contract without an LLM,
Microsoft account, network access, provisioning, or Copilot Chat.
The [optional agent project](aster-grounding/README.md) remains undeployed.
See the [environment record](DEPLOYMENT-STATUS.md). Day 2 is unchanged.

## Files

| File | Purpose |
| --- | --- |
| `fixtures/standard-guide.md` | Standard-cohort location and approval window |
| `fixtures/pilot-guide.md` | Same document title, different cohort and facts |
| `fixtures/standard-checklist.md` | Equally authoritative, unresolved approval-window conflict |
| `evals/prompts.json` | Three acceptance prompts and expected responses, following Day 2's evaluation format |
| `TEST-SHEET.md` | Source oracle, manual citation checks, execution ledger, and refinement rules |
| `simulate.mjs` | Fixed-case local evidence selection, quoted source references, and a captured JSON report |
| `tests/grounding.test.mjs` | Contract checks and negative probes for wrong citations, incomplete scope, and changed evidence |
| `aster-grounding/` | Optional WIQD agent baseline; not grounded or provisioned |
| `DEPLOYMENT-STATUS.md` | Active simulation scope, findings, and separation from optional dev deployment |

## Run locally

Requires Node.js 18 or newer; no packages to install.

```powershell
cd day-07-grounded-answers
npm test
npm run simulate
```

The simulation runs G1-G3 by case ID, using the original prompts as report
labels. It does not interpret arbitrary natural-language questions. It reads
the exact three files, selects by cohort rather than title, extracts evidence,
and emits document IDs, relative paths, section headings, and supporting quotes.
Every emitted reference is checked against its source section.

The report is saved to ignored `evals/runs/simulation.json` with the questions,
answers, classifications, timestamp, and source hashes. Each run replaces that
local capture. A shareable summary is in the [test sheet](TEST-SHEET.md).

G2's absence check is deliberately limited to these reviewed fixtures; it is
not a general semantic search engine. Changed retention or precedence evidence
requires manual oracle review rather than silently reusing a stale conclusion.
Missing fixture documents produce a retrieval-scope limitation, not a content
gap. Tests also reject fabricated citations and verify changed intake text
changes the response.

**Boundary:** these are deterministic simulator results, not evaluations of
the agent's instructions or proof of SharePoint retrieval, permissions,
indexing, or deployed Copilot citation behavior. No instruction refinement is
justified by these results alone.

## Optional: run against a real library

Not required for the chosen simulation exercise.

1. Use a dedicated test library or folder, not a production policy collection.
   Upload all three fixtures using a format your target supports. If conversion
   is necessary, preserve the complete text, document IDs, headings, and metadata.
   Keep both guides' identical internal titles and distinct filenames.
2. Configure a test agent using the
   [SharePoint grounding recipe](https://github.com/microsoft/plugins/tree/main/tools/wiqd/cookbooks/declarative-agents/sharepoint-knowledge-agent).
   Restrict its knowledge scope to that fixture collection. Do not copy Day 2's
   no-knowledge explainer instructions and assume a prompt enables retrieval.
3. Keep the actual agent configuration, environment, library/folder URL, exact
   included paths, document links, access identity, and baseline instructions
   in ignored `evals/runs/`. Confirm that all three documents are accessible and
   indexed before grading; unexpected sources invalidate this controlled run.
4. Open the intended agent's actual Copilot Chat install/test link. Use a fresh
   conversation for each prompt in `TEST-SHEET.md`. Capture the entire answer,
   rendered citation targets, source passages, and run time in `evals/runs/`.
   A local assistant answer or file read is not a deployed-agent test.
5. Apply the pass/fail contract manually. The JSON is an acceptance input, not
   an automated citation verifier or evidence that any case passed.
6. Only for demonstrated instruction failures, save a minimal instruction diff
   locally, deploy it, and rerun all three cases. Record baseline and revised
   results separately. Do not mask content or retrieval problems with prompts.

No provisioning, uploads, or live agent evaluations have been performed.
Only the optional real deployment requires an authorized SharePoint scope.

## Takeaway so far

Local source references can be checked against exact passages, and a removed
document must not masquerade as absent content. Missing evidence and
contradictory evidence need different uncertainty behavior. Passing a local
simulation still does not establish that a deployed agent follows instructions.
