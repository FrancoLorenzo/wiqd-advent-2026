---
name: foundry-research
description: Research Microsoft Foundry architecture, capabilities, prerequisites, or deployment options using official documentation and return a cited evidence brief. Use for "research Foundry", "compare Foundry options", or "collect Foundry evidence". Does not create Word documents; hand a completed brief to dev-camp-document only when document creation is requested.
license: MIT
---

# Foundry research

Adapted from Paolo Pialorsi's `foundry-research` (see [license](LICENSE.md)).
Read the [shared evidence contract and source policy](references/evidence-contract.md)
before researching. Resolve that path relative to this skill's own directory,
not the task working directory. If the required reference cannot be read,
report the concrete failure and stop; do not silently research without it.

## Input contract

Require a specific Foundry topic or question, intended audience, and relevant
host/deployment/version scope. Reuse explicit conversation context; ask one
focused question if a missing value would materially change the answer.
Date the research at execution time. Optional inputs: official source URLs,
comparison criteria, and a document request to carry into the handoff.
Do not require document format or destination for research-only requests.

## Workflow

1. State the bounded question and scope. Discover the connected Microsoft Learn
   MCP tools and schemas. Search public product terms with
   `microsoft_docs_search`; fetch the relevant returned pages using
   `microsoft_docs_fetch` before asserting prerequisites or detailed behavior.
   Search only the requested topics, not a fixed platform-wide checklist.
2. Organize findings by the user's question. Assign stable `C1`, `C2`, ...
   claim IDs and `S1`, `S2`, ... source IDs. Record explicit scope, limitations,
   and short supporting evidence from fetched pages. Optional code examples
   must be sourced and marked unexecuted.
3. If evidence is missing, make one focused follow-up search and fetch.
   Preserve unresolved questions, conflicting sources, and tool errors. Never
   turn an incomplete lookup into a supported claim.
4. Return the complete `foundry-brief/v1` Markdown brief described in the
   contract. Stop for a research-only request. If the user also asked for a
   document, hand this exact brief and the requested document inputs to
   `dev-camp-document`. Ask the user to select that skill if the host cannot
   invoke it. Do not claim that naming another skill activated it.

## Output contract

A readable Markdown evidence brief with contract version, topic, audience,
scope, research date, status, summary, claims table, sources table, and open
questions. Status is `ready` only when the requested question has fetched
support; otherwise use `partial` or `blocked`. A partial brief must identify
what cannot be used as fact downstream. A blocked brief does not hand off to
document creation.

This skill does not create files in Word, deploy Foundry resources, execute
examples, or claim a document was produced.
