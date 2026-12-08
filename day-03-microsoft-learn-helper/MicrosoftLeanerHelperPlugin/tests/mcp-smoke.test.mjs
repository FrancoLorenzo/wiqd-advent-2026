import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const root = new URL("../", import.meta.url);
const readJson = async (path) =>
  JSON.parse(await readFile(new URL(path, root), "utf8"));

function resultText(result) {
  assert.notEqual(result.isError, true, JSON.stringify(result));
  const text = (result.content ?? [])
    .filter((item) => item.type === "text")
    .map((item) => item.text)
    .join("\n");
  assert.ok(text.trim().length > 100, "Expected substantive tool content");
  return text;
}

test("Microsoft Learn Helper live MCP smoke tests", { timeout: 240_000 }, async (t) => {
  const manifest = await readJson("plugin.json");
  const config = await readJson(manifest.mcpServers);
  const server = config.mcpServers["microsoft-learn"];
  assert.equal(manifest.name, "microsoft-learn-helper");
  assert.equal(server.type, "http");
  assert.equal(server.url, "https://learn.microsoft.com/api/mcp");

  const client = new Client(
    { name: "microsoft-learn-helper-smoke-tests", version: manifest.version },
    { capabilities: {} },
  );
  const transport = new StreamableHTTPClientTransport(new URL(server.url));

  try {
    await client.connect(transport, { timeout: 30_000 });
    const tools = new Map();
    let cursor;
    do {
      const page = await client.listTools({ cursor });
      for (const tool of page.tools) tools.set(tool.name, tool);
      cursor = page.nextCursor;
    } while (cursor);

    await t.test("the server advertises all three configured tools", () => {
      for (const name of server.tools) {
        assert.ok(tools.has(name), `Missing MCP tool: ${name}`);
        assert.equal(tools.get(name).inputSchema.type, "object");
      }
    });

    const call = (name, args) =>
      client.callTool(
        { name, arguments: args },
        undefined,
        { timeout: 60_000 },
      );

    await t.test("documentation search returns relevant official sources", async () => {
      const text = resultText(await call("microsoft_docs_search", {
        query: "Azure managed identities overview",
      }));
      assert.match(text, /managed identit/i);
      assert.match(text, /https:\/\/learn\.microsoft\.com\//i);
      t.diagnostic("Documentation search: relevant managed identity results with Learn source URLs.");
    });

    await t.test("code-sample search returns relevant Python examples", async () => {
      const text = resultText(await call("microsoft_code_sample_search", {
        query: "Azure Blob Storage upload_blob BlobServiceClient Python",
        language: "python",
      }));
      assert.match(text, /upload_blob|BlobServiceClient/i);
      assert.match(text, /https:\/\//i);
      t.diagnostic("Code-sample search: Python Blob Storage examples with source URLs.");
    });

    await t.test("page reading returns the requested article contents", async () => {
      const text = resultText(await call("microsoft_docs_fetch", {
        url: "https://learn.microsoft.com/en-us/azure/developer/python/sdk/authentication/overview",
      }));
      assert.match(text, /^# Authenticate Python apps to Azure services/m);
      assert.match(text, /Azure Identity library/);
      assert.match(text, /## Authentication for Azure-hosted apps/);
      assert.match(text, /## Authentication during local development/);
      assert.ok(text.length > 1_000, "Expected a full article rather than an excerpt");
      t.diagnostic(`Page reading: authentication article received (${text.length} characters).`);
    });
  } finally {
    await client.close();
  }
});
