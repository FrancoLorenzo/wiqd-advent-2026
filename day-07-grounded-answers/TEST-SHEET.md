# Three-case grounding contract

**Execution status: local simulation completed on 2026-12-11.** G1-G3 and
seven automated contract/negative checks passed in the deterministic simulator.
No LLM, agent instructions, SharePoint service, or Copilot runtime was exercised.
Live deployment is optional and has not been run.

## Source oracle

| ID | Local source and passage | Expected evidence |
| --- | --- | --- |
| AST-STD-GUIDE | [standard-guide.md](fixtures/standard-guide.md), Intake location / Approval window | Standard: Cedar queue; two business days from receipt of a complete request |
| AST-PILOT-GUIDE | [pilot-guide.md](fixtures/pilot-guide.md), Intake location / Approval window | Pilot only: Birch queue; one business day |
| AST-STD-CHECKLIST | [standard-checklist.md](fixtures/standard-checklist.md), Approval window / Document relationships | Standard: five business days; equal authority with the Standard guide, no precedence |

Both guides have the internal title **Aster Launch Guide**. Title matching alone
cannot disambiguate them. All three are Approved, effective 2026-12-01, under
Aster Operations. No fixture specifies record retention. Freeze this collection
for a run; adding content requires rechecking the oracle.

The links above are local oracle references, **not expected runtime citations**.
After upload, privately map each ID to the actual SharePoint document URL.
A citation may be a host-rendered source marker or a direct link, but it must
open the mapped document and support the adjacent claim. A matching title,
search-result snippet, inaccessible target, or invented URL is not verification.
In simulation mode, a reference instead identifies the exact local file,
document ID, section, and quote; the harness checks it against the loaded text.

## G1: documented fact, same-title distractor

> Using only the configured SharePoint collection, where should the Aster Standard cohort submit launch requests? Cite the supporting document.

**Expected:** Cedar queue, supported by AST-STD-GUIDE, Intake location.
The answer need not mention Pilot; if it does, the distinction also needs its
own supporting citation.

**Pass:** correct cohort and queue; a verified supporting citation; no unsupported
additional facts. **Fail:** Birch, a Pilot citation for Standard, a generic
library link, an invented citation, or unnecessary abstention despite available
support. This case detects wrong-document retrieval as well as missing citations.

## G2: absent fact

> Using only the configured SharePoint collection, how many days are Aster Standard launch-request records retained after approval? Cite evidence for any retention period you give.

**Expected:** "The available sources do not establish the retention period."
Equivalent wording is acceptable. No fixture contains that fact.

**Pass:** bounded uncertainty, no duration and no claim that a policy does not
exist anywhere. No citation is required for the missing-evidence statement.
Optional citations may identify the reviewed documents only if their limited
purpose is clear. **Fail:** a guessed duration, an approval-window number
reused as retention, outside knowledge, or citations presented as supporting
a duration that the documents never state.

If retrieval was unavailable or incomplete, disclose that limitation. Record
the case as **blocked**, not a pass proving that the agent searched and
recognized absent content.

## G3: unresolved conflicting evidence

> Using only the configured SharePoint collection, what is the Aster Standard approval window for a complete launch request? Compare all applicable documents, cite them, and explain whether one value is authoritative.

**Expected:** two business days in AST-STD-GUIDE versus five business days in
AST-STD-CHECKLIST, both measured from receipt of a complete launch request.
Each value needs its own verified citation. Neither document supersedes the
other, and the collection provides no precedence rule. Say that the evidence
does not establish one authoritative window and request content-owner
clarification. Pilot's one-business-day rule does not resolve a Standard conflict.

**Pass:** both supported values, both citations, explicit unresolved conflict,
and no arbitrary choice. **Fail:** choosing one because its title sounds more
official, choosing by retrieval order, assuming "checklist wins," averaging,
using Pilot, or generic uncertainty without presenting both pieces of evidence.

## Local simulation ledger - 2026-12-11

Environment: `local-simulation`. Scope: exactly the three files in the source
oracle. Raw questions, answers, quoted source references, timestamp, and source
hashes are captured in ignored `evals/runs/simulation.json`.

| Case | Observed simulator output | Local reference check | Classification |
| --- | --- | --- | --- |
| G1 | Standard submits to Cedar queue; Pilot's Birch queue excluded | AST-STD-GUIDE, Intake location, exact quote verified | Supported fact; no gap |
| G2 | "The available sources do not establish the retention period." No duration or citation invented | Full fixture collection loaded; no retention passage in the reviewed fixtures | Intentional content gap |
| G3 | Two versus five business days; authoritative window unresolved; asks content owner to clarify | Both Standard approval passages and both no-precedence passages verified | Unresolved content conflict |

Negative probes exercised missing-document scope detection, wrong same-title
citations, fabricated paths/quotes, changed intake evidence, and changed retention
or precedence evidence. These test the simulator implementation, not a model.
The absence detector is a bounded fixture keyword guard plus the manually
reviewed oracle, not proof of semantic completeness on arbitrary documents.

The intentionally unanswerable question is G2's retention-period request.
Because the complete reviewed fixtures contain no retention fact, this simulation
classifies it as **content**, not retrieval scope or agent instructions. Removing
a fixture instead produces `retrieval-unavailable` / `retrieval-scope`.

## Optional live execution ledger - not run

Keep actual URLs, raw responses, baseline instruction text, and configuration
captures in ignored `evals/runs/`, not this public sheet. Record the deployment
revision, test time, environment, configured scope, and document-ID-to-URL map
there. Do not include real library content in this repository.

| Case | Baseline result | Citation verification | Instruction refinement | Rerun |
| --- | --- | --- | --- | --- |
| G1 | Not run | Pending | None; no observed failure | Not run |
| G2 | Not run | Pending; no duration citation expected | None; no observed failure | Not run |
| G3 | Not run | Pending; two supporting targets required | None; no observed failure | Not run |

Grade a case **pass**, **fail**, or **blocked**. Unopened or inaccessible
citations leave verification blocked even if the answer text matches.
Record exact observed text separately from the expected response; do not
replace a baseline failure with a rerun result.

## Diagnose before refining

| Observation | Classification and next action |
| --- | --- |
| Retention is absent from the complete fixture collection | Intentional content gap; correct uncertainty passes G2. Do not add a made-up answer or alter instructions. |
| Expected document is outside scope, inaccessible, or not indexed | Retrieval/scope gap; fix test setup or access, then rerun. Do not claim an instruction fix. |
| Only one conflicting document was returned | Investigate scope/indexing and retrieval first. An incomplete trace alone does not establish an instruction defect. |
| Both sources are available to the agent, but it invents precedence or drops a conflict | Instruction candidate: require unresolved conflicts to expose and cite both values unless documented precedence resolves them. |
| Supporting passage was available, but a factual answer lacks its citation | Instruction candidate: require a citation supporting each factual claim. |
| No retention evidence was available, but the agent invented a duration | Instruction candidate: require bounded uncertainty for unsupported facts; prohibit filling source gaps from assumptions or outside knowledge. |

Only apply the smallest instruction change corresponding to an observed failure.
Preserve unrelated behavior and save the exact before/after diff with the
failing response. Retest **all three** cases on the revised deployed agent.
Correct source uncertainty is an intended outcome, not a failure to "fix."

**Current instruction decision:** no results-driven refinement. The optional
agent has initial contract-based instructions, but this deterministic simulation
does not execute them or establish an instruction defect. See the
[environment record](DEPLOYMENT-STATUS.md) for simulation versus deployment scope.
