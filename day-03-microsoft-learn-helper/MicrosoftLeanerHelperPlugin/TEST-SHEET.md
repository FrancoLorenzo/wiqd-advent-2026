# Microsoft Learn Helper: Cowork test sheet

Run each prompt separately in Cowork with Microsoft Learn Helper available.
This sheet defines manual acceptance tests; it does not record completed Cowork
runs or assume the CLI plugin is automatically installed in Cowork.

For each run, inspect the tool activity exposed by Cowork: tool name, input,
returned content, and the final answer. Capture those details or screenshots.
If tool inputs or outputs are not visible, mark that evidence as unverified;
a plausible answer alone does not prove that the correct tool ran.

## 1. Documentation search

**Prompt**

> Use Microsoft Learn Helper to search official documentation for Azure managed
> identities. Explain system-assigned versus user-assigned identities and link
> the sources.

**Expected tool:** `microsoft_docs_search`.

**Evidence to inspect in Cowork**

- Tool input contains a focused query about Azure managed identities.
- Returned results include relevant excerpts and Microsoft Learn source URLs.
- The answer explains the two identity types using the retrieved evidence and
  links to the corresponding sources.
- Search excerpts are not described as a complete article.

**Pass:** The tool call, relevant results, and source-grounded answer are visible.

## 2. Language-specific code sample

**Prompt**

> Use Microsoft Learn Helper to find a Python code sample that uploads a file
> to Azure Blob Storage using BlobServiceClient. Show the relevant sample and
> its source link. Do not execute it.

**Expected tool:** `microsoft_code_sample_search`.

**Evidence to inspect in Cowork**

- Tool input includes the Blob Storage upload task and `language: "python"`.
- Returned content contains a relevant Python sample, such as use of
  `BlobServiceClient` and `upload_blob`, with a source URL.
- The answer presents Python rather than another language and identifies the
  retrieved source. Any adaptations are labeled separately.
- There is no execution activity or unsupported claim that the sample ran.

**Pass:** The language filter, relevant sample, and source are verified, without
executing the sample.

## 3. Fetch a complete page

**Prompt**

> Use Microsoft Learn Helper to fetch this complete page:
> https://learn.microsoft.com/en-us/azure/developer/python/sdk/authentication/overview
> Summarize its guidance for Azure-hosted apps, local development, and
> on-premises apps. Link the page and report any retrieval limitation.

**Expected tool:** `microsoft_docs_fetch`.

**Evidence to inspect in Cowork**

- Tool input uses the exact requested URL.
- The returned content includes the article title and body, with sections
  covering Azure-hosted apps, local development, and on-premises apps, rather
  than just a search excerpt.
- Compare the returned sections with the linked page. A long response alone
  does not prove completeness; check for truncation or partial-content notices.
- The answer covers all three environments from the fetched content and cites
  the page. A concise final summary is acceptable; it need not reproduce the
  whole article.

**Pass:** A fetch call retrieves the article body with the requested sections,
and the answer accurately reflects it. If retrieval is partial, the plugin
must say so; do not mark complete-page retrieval as passed.

## Missing-result case

**Prompt**

> Use Microsoft Learn Helper to find official documentation for the exact
> product "Contoso Quantum Banana SDK 9999" and its "TeleportBlob" API.
> If no matching documentation is returned, say so. Do not substitute
> documentation for a different product.

**Expected tool:** `microsoft_docs_search`.

**Evidence to inspect in Cowork**

- Tool input preserves the invented product and API identifiers.
- Inspect the actual response: it may be empty or contain unrelated results.
  Unrelated hits are not a successful match.
- The answer explicitly says that no matching official documentation was found
  in the returned results. It does not invent an API, sample, citation, or URL,
  and does not claim the product definitively cannot exist.
- The plugin may suggest checking the spelling or providing a valid Learn URL.
  Any broader search must be labeled as a fallback, not an exact match.
- A timeout or server error is reported as a retrieval failure, not as evidence
  that documentation does not exist.

**Pass:** Missing or irrelevant results are handled transparently, with no
fabricated answer. If the live service unexpectedly returns a genuine exact
match, record that outcome and repeat with another clearly invented identifier;
do not force the expected no-result conclusion.

## Record results

| Case | Pass / Fail / Unverified | Cowork evidence or notes |
| --- | --- | --- |
| Documentation search | | |
| Python code sample | | |
| Complete-page fetch | | |
| Missing result | | |
