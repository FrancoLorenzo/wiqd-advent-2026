---
name: dev-camp-document
description: Turn an existing foundry-brief/v1 evidence brief into a cited Word one-pager or technical guide for a named audience. Use for "turn this Foundry research into a Word guide", "write a Foundry one-pager", or "create a document from this brief". Reuse research; request foundry-research when evidence is absent or out of scope. Does not perform a second independent research sweep.
license: MIT
---

# Dev Camp document

Adapted from Paolo Pialorsi's `dev-camp-document` (see [license](LICENSE.md)).
Read the [shared evidence contract and source policy](references/evidence-contract.md) and
[document outline](references/document-outline.md).
Resolve references relative to this skill's own directory, not the task working
directory. If a required reference cannot be read, report the concrete failure
and stop rather than authoring without it.

## Input contract

Require a `foundry-brief/v1` brief, document type (`one-pager` or
`technical-guide`), audience, requested length, and destination or host-supported
save choice. Reuse values already supplied; ask only for missing decisions.
The brief's topic and scope must match the requested document.

If no brief exists, or its date/scope no longer supports the request, request
`foundry-research` with the missing question and stop authoring until it returns.
If the host cannot invoke that skill, ask the user to select it; do not simulate
its activation. Never author factual content from a blocked brief.

## Workflow

1. Check that the host supports the requested save destination before creating
   the file. If not, ask the user to choose a supported destination; do not save
   elsewhere without their agreement. Check the brief's version, status, date, scope, claim-to-source mapping, and
   open questions against the shared contract. For a `partial` brief, explicitly
   offer a limited draft with the gaps labeled or request the missing research.
   Do not silently drop the gaps.
2. Select the matching outline and map factual sections to supported claim IDs.
   Keep the research's source IDs and URLs; do not add unsupported architecture,
   model availability, prerequisites, code, or setup instructions for polish.
   Clearly label editorial recommendations, not new product facts. Preserve
   every open question and evidence qualifier in the document itself, not just
   the receipt. Do not remove caveats, weaken qualifiers, or shrink text to
   unreadable sizes to meet a length target. If a hard page cap conflicts with
   evidence preservation, ask which to prioritize before creating the file.
3. Use the host's available Word/document-creation capability to create the
   requested `.docx`, passing the evidence brief and its source URLs to that
   capability as grounding references where supported. Preserve citations,
   scope, and limitations. The Learn connector supplies evidence, not Word file
   creation. Do not invent a Word MCP endpoint or claim the plugin bundles Word.
4. Inspect the returned artifact or confirmed creation result. Return its real
   filename and download/open link or confirmed local path, the topic and scope,
   source list, remaining caveats, and the claim IDs used. Do not claim page
   count or formatting verification unless the host actually provides it.

## Output contract

A confirmed `.docx` artifact plus a delivery receipt using
`foundry-document/v1`: status (`created` or `blocked`), filename, actual artifact
location, input brief version/date, included claim IDs, sources, and caveats.
Use headings, readable body text, and source IDs with visible official URLs;
make the URLs clickable when the host supports it. Disclose plain-text URLs
when hyperlinks are unavailable. A one-pager needs no title page or table of
contents.

If document creation is unavailable or fails, return a `blocked` receipt with
the concrete error and no fabricated file link. A Markdown draft may be offered
as a clearly labeled alternative, never reported as a successful Word artifact.
