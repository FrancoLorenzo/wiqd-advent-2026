# Microsoft Learn Helper

A Copilot CLI plugin connected to the public Microsoft Learn MCP server at
`https://learn.microsoft.com/api/mcp`. No API key or local server is required.

## Inspect and load

From this directory, inspect the plugin and its MCP configuration:

```powershell
Get-Content .\plugin.json
Get-Content .\.mcp.json
Get-Content .\skills\microsoft-learn-helper\SKILL.md
copilot --plugin-dir . plugin list
copilot --plugin-dir . mcp get microsoft-learn
```

Start a session with the local plugin:

```powershell
copilot --plugin-dir .
```

`--plugin-dir` loads this directory for that invocation without changing your
globally installed plugins. In the new session, use `/plugin` to inspect plugins
and `/mcp` to inspect the server. The plugin identifier is
`microsoft-learn-helper`; its server identifier is `microsoft-learn`.

## Try all three tools

Send these prompts in that session:

| Operation | Prompt | Expected tool |
| --- | --- | --- |
| Documentation search | Use Microsoft Learn Helper to search for Azure managed identities. Summarize the main concepts and link the sources. | `microsoft_docs_search` |
| Code-sample search | Use Microsoft Learn Helper to find Python samples that upload a blob with BlobServiceClient. Include the source links. | `microsoft_code_sample_search` |
| Read a page | Use Microsoft Learn Helper to read https://learn.microsoft.com/en-us/azure/developer/python/sdk/authentication/overview and summarize its authentication guidance. | `microsoft_docs_fetch` |

Search returns excerpts; page reading retrieves the article. Finding a code
sample does not execute it.

For manual Cowork acceptance testing, see [TEST-SHEET.md](TEST-SHEET.md):
three scenarios with expected tools and evidence checks, plus a missing-result
case.

## Personal Cowork development package

The native Microsoft 365 project is in `cowork`. See
[SETUP.md](SETUP.md) to provision your own personal development instance.
Its metadata uses development-only placeholder website, privacy, and terms
URLs. Personal deployment records, install links, and generated packages
are intentionally not published.

## Repeatable live tests

Node.js 18 or newer and network access to Microsoft Learn are required.
The plugin itself has no Node.js dependency; the official MCP SDK is used only
by the test suite.

```powershell
npm install --registry=https://registry.npmjs.org
npm test
```

The local lockfile uses a private registry mirror and is not published.
Installation generates your own lockfile; the direct MCP SDK dependency
is pinned in `package.json`, but transitive versions are not locked here.

The suite reads the actual plugin configuration, connects using the MCP SDK,
discovers the live tool schemas, and calls all three tools. It checks relevant
documentation and code-sample results with source URLs, plus full article
contents. These are live integration tests, so service or network failures fail
the tests.

## Files

| File | Purpose |
| --- | --- |
| `plugin.json` | Plugin metadata and component paths |
| `.mcp.json` | Remote MCP endpoint and three exposed tools |
| `skills\microsoft-learn-helper\SKILL.md` | Tool-selection and source-citation guidance |
| `tests\mcp-smoke.test.mjs` | Live connection, discovery, and tool tests |

## References

- Microsoft Learn MCP: https://learn.microsoft.com/en-us/training/support/mcp-developer-reference
- Copilot CLI plugins: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference
