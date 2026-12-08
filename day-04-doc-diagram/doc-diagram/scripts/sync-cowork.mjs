import assert from "node:assert/strict";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const config = JSON.parse(await readFile(new URL(".mcp.json", root), "utf8"));
const server = config.mcpServers["microsoft-learn"];
const response = await fetch(server.url, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
  },
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: 1,
    method: "tools/list",
    params: {},
  }),
  signal: AbortSignal.timeout(30_000),
});
assert.ok(response.ok, `Learn discovery failed: HTTP ${response.status}`);
const text = await response.text();
const messages = response.headers.get("content-type")?.includes("text/event-stream")
  ? text.split(/\r?\n\r?\n/).flatMap((event) => {
      const data = event.split(/\r?\n/)
        .filter((line) => line.startsWith("data:"))
        .map((line) => line.slice(5).trimStart()).join("\n");
      return data ? [JSON.parse(data)] : [];
    })
  : [JSON.parse(text)];
const message = messages.find((item) => item.id === 1);
assert.ok(message, "Learn discovery returned no matching JSON-RPC response");
assert.ok(!message.error, JSON.stringify(message.error));
assert.ok(Array.isArray(message.result?.tools), "Learn returned no tool list");
assert.ok(!message.result.nextCursor, "Paginated discovery requires a cursor-aware client");
const tools = server.tools.map((name) => {
  const tool = message.result.tools.find((item) => item.name === name);
  assert.ok(tool?.inputSchema, `Missing tool or input schema: ${name}`);
  return tool;
});

const app = new URL("cowork/doc-diagram/appPackage/", root);
const manifest = JSON.parse(await readFile(new URL("manifest.json", app), "utf8"));
const connector = manifest.agentConnectors?.find(
  (item) => item.id === "microsoft-learn",
);
assert.equal(connector?.toolSource.remoteMcpServer.mcpServerUrl, server.url);
assert.ok(manifest.agentSkills?.some(
  (item) => item.folder === "skills/doc-diagram",
), "Native manifest must register the diagram skill");

await mkdir(new URL("tools/", app), { recursive: true });
await writeFile(
  new URL("tools/microsoft-learn.json", app),
  `${JSON.stringify({ tools }, null, 2)}\n`,
);
await copyFile(
  new URL("skills/doc-diagram/SKILL.md", root),
  new URL("skills/doc-diagram/SKILL.md", app),
);
console.log(`Synced diagram skill and ${tools.length} live Learn tool definitions.`);
