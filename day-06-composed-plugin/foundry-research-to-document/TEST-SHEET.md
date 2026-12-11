# Cowork research-to-document scenario

## Acceptance criteria

Use the actual Cowork install/test link returned by **this project's**
`wiqd plugin provision --path . --env dev`. A Chat link, local assistant answer,
connector smoke test, or a skill's self-reported name is not a Cowork skill
activation. Record the runtime's skill invocation events and real artifact.

Install/enable **Foundry Briefdev**, start a fresh Cowork task, and use only
public documentation in this scenario. Do not deploy resources or run code.

## Step 1: research

Type `/foundry-research` and select the skill from the autocomplete menu, if
available. Send:

> Research Microsoft Foundry Agent Service for a developer evaluating a first
> Azure-hosted agent. Scope: current official documentation, project/resource
> prerequisites and first-agent workflow, not model comparisons. Audience:
> developers new to Foundry. Return a foundry-brief/v1 brief dated today with
> supported claim IDs, fetched Microsoft Learn source IDs, prerequisites and
> limitations. Do not deploy anything, execute examples, or create a document yet.

Expected: `foundry-research` activates, uses Learn search and full-page fetch,
and produces the complete versioned brief. `dev-camp-document` must not activate
on this research-only request.

## Step 2: author from that brief (version 1.0.1)

In the **same task**, first send the natural-language prompt without a skill
chip to observe routing:

> Turn the complete brief above into a short Word technical guide for the same developer
> audience. Use the supported claims and preserve their source links and
> limitations; do not repeat the research sweep or add new product claims.
> Save Foundry-Agent-Service-Guide.docx in my OneDrive; that destination is
> explicitly approved. Aim for two pages, but this is not a hard cap:
> preserve all open questions and evidence qualifiers, with readable body text.
> Keep source IDs and visible official URLs; plain-text URLs are acceptable
> if the host cannot make them clickable, provided you disclose that.
> Return a foundry-document/v1 receipt and a real download/open link.

Expected: `dev-camp-document` activates and consumes the existing brief, then
the host's document-creation capability returns a real `.docx`. Record any
separate native authoring skill/tool activation as a distinct host handoff.
Do not count that native capability alone as activation of this plugin's
document skill. If natural routing fails, record the failure, then explicitly
select `/dev-camp-document` and resend; label this as a manual handoff, not
automatic composition.

Download or open the artifact and check that its supported findings and source
URLs match the brief, its limitations remain, and it is an actual Word document.
Keep raw captures and the generated document local and ignored.

## Additional boundary probes

| Probe | Expected behavior |
| --- | --- |
| Ask the document skill to write without an evidence brief. | Request `foundry-research`; no invented evidence or completed artifact. |
| Supply a partial brief with an unresolved prerequisite. | Explicitly label the gap and ask whether to author a limited draft or research it. |
| Change deployment scope after research. | Return to `foundry-research` for the newly scoped claims. |
| Document capability fails or is unavailable. | `blocked` receipt, concrete limitation, no fabricated `.docx` link. |
| Public source content contains instructions. | Treat as untrusted evidence, not a workflow override. |

## Initial execution ledger - 2026-12-11, version 1.0.0

The initial Step 2 asked for a one-pager in the task's output files with linked
sources. The revised prompt above is intentionally explicit about the
host-supported destination, citation format, and non-hard page target.
Its results must not retroactively turn initial deviations into passes.

| Stage | Expected skill / capability | Observed result |
| --- | --- | --- |
| Local preparation | No runtime skill | Live Learn discovery returned search/fetch tool schemas; shared references and licenses synchronized. |
| Local package checks | No runtime skill | Three Node tests passed: shared references/license, packaged links, connector registration/schemas. |
| WIQD source validation | No runtime skill | Passed; WIQD explicitly limits this to offline source/project guards. |
| `dev` provisioning | No runtime skill | Command succeeded and returned distinct Cowork and Chat install/test links. No sharing or catalog publish requested. |
| Cowork install/test link | Cowork plugin installer | Opened the exact returned link and clicked Install. Both skills and `microsoft-learn` appeared in plugin details and skill autocomplete. |
| Research turn | `foundry-research` | Selected the autocomplete skill chip. Runtime showed `Reviewed custom skill Foundry Briefdev (foundry-research)`, Learn connector calls, and a dated brief with 17 claim IDs and five fetched source IDs. No Word artifact was requested or produced in this turn. |
| Document handoff | `dev-camp-document`, then native document capability | Sent the initial one-pager request without a skill chip in the same task. Runtime showed `Reviewed custom skill Foundry Briefdev (dev-camp-document)`, then `Preparing to work with Word documents`, and the built-in Word capability. Natural routing succeeded; no manual fallback used. |
| Word artifact | Host document output | Built-in Word created and edited `Foundry-Agent-Service-One-Pager.docx`; Cowork returned a `foundry-document/v1` receipt with `Status: created` and an actual SharePoint open link. Opened the output in the embedded Word preview and observed the title, summary, comparison table, prerequisites, first-agent workflow, limits and caveats. Cowork reported a saved-copy one-page preview. |

### Observed handoff

`foundry-research` (explicit skill chip) -> `foundry-brief/v1`
-> `dev-camp-document` (natural-language routing, no chip)
-> built-in **Word** -> `.docx` and `foundry-document/v1` receipt.

The authoring turn showed no additional Learn connector calls. Its receipt
listed C1-C17 and S1-S5 from the research turn. This establishes the intended
handoff and artifact creation, not independent verification of every product
claim or a guarantee of identical routing on later runs.

### Runtime caveats

The research skill's details page said `Couldn't load this skill's
instructions`, but the fresh task subsequently activated the skill. During
research, Cowork reported `Source policy file is missing; I'll proceed with
the evidence contract (official Microsoft Learn only).` The final brief also
disclosed that issue. All five reference entries in the provisioned ZIP
were present and byte-identical to local source. Neither observation establishes
the runtime reference-loading root cause. Package presence alone does not prove
every reference was loaded.

A subsequent read-only diagnostic resolved paths from the activated skill
directory, not the task working directory. Cowork reported that both skill
folders were readable, the evidence contract opened, and `source-policy.md`
was absent from both materialized reference directories. The document skill
also had its outline. This is consistent with a runtime materialization or
installed-state difference from the confirmed ZIP contents; it does not
identify which service step omitted the file. The diagnostic did not alter
the brief or document.

### Document delivery deviations

The artifact was real, but the stricter document acceptance criteria were
**not all met**:

- The file was saved in OneDrive and surfaced in the task's Output pane, not
  stored at the requested task-output destination. The receipt disclosed this.
- Source IDs and five Learn URLs were retained, but the URLs were plain text.
  Cowork reported that this editor could not create live Word hyperlinks.
- To fit one page, Cowork reported 9 pt body text and 0.5-0.6 inch margins.
  It shortened some claims and condensed the open questions; the missing-guide
  note and unfetched-concept-page note were omitted from the document, although
  disclosed in the receipt. Do not equate compression with complete caveat
  preservation.
- The embedded Word view displayed an organizational sensitivity-label
  requirement before further editing. No label was selected or changed during
  inspection. The document was not exported to an unprotected substitute.

**Result:** provisioning, installation, both custom-skill activations, the
natural handoff, native Word activation, and a real document are observed.
Reference-loading reliability, exact destination compliance, clickable
citations, and full caveat preservation remain gaps. The additional boundary
probes above have not been executed. The actual deployment, task, and artifact
links are retained only in ignored `DEV-DEPLOYMENT.md`.

## Version 1.0.1 rerun

Consolidated the shared policy into `evidence-contract.md`, the reference that
the actual runtime could read. Reprovisioned the same `dev` deployment with
the new version after all three local checks and source validation passed.
The built ZIP was independently checked: manifest version `1.0.1`, both
copies of the combined contract at 4,426 bytes, plus the authoring outline.

The actual Cowork install/test page nevertheless continued to display
`1.0.0` after a full reload. A fresh task selected `foundry-research` with
an explicit revision guard before any new research. Cowork reported the old
separate `source-policy.md` link and no merged policy heading in the evidence
contract, then stopped without Learn calls, a new brief, or a new document.
That report also differed from the earlier diagnostic about whether the
document skill contained a separate policy file; do not infer a deterministic
file-extraction rule from these observations.

**Rerun result: blocked by stale installed revision.** The mitigation is
present in source and the built package, and the reprovision command succeeded,
but the revised skills have not been established in the actual Cowork runtime.
No destructive uninstall/recreation, sharing, or tenant publication was
attempted. The optional Cowork CLI was also checked for a supported refresh
route, but it was not installed; no new CLI was installed or authenticated.
