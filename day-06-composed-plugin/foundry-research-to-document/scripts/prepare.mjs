import assert from "node:assert/strict";
import { copyFile, mkdir, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const skills = ["foundry-research", "dev-camp-document"];
for (const skill of skills) {
  const folder = new URL(`appPackage/skills/${skill}/`, root);
  await mkdir(new URL("references/", folder), { recursive: true });
  await copyFile(
    new URL("references/evidence-contract.md", root),
    new URL("references/evidence-contract.md", folder),
  );
  await copyFile(new URL("LICENSE", root), new URL("LICENSE.md", folder));
}

const response = await fetch("https://learn.microsoft.com/api/mcp", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
  },
  body: JSON.stringify({
    jsonrpc: "2.0", id: 1, method: "tools/list", params: {},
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
assert.ok(message, "Learn returned no matching JSON-RPC response");
assert.ok(!message.error, JSON.stringify(message.error));
assert.ok(Array.isArray(message.result?.tools), "Learn returned no tool list");
assert.ok(!message.result.nextCursor, "Discovery is paginated; use a cursor-aware client");
const tools = ["microsoft_docs_search", "microsoft_docs_fetch"].map((name) => {
  const tool = message.result.tools.find((item) => item.name === name);
  assert.ok(tool?.inputSchema, `Missing tool or schema: ${name}`);
  return tool;
});
await mkdir(new URL("appPackage/tools/", root), { recursive: true });
await writeFile(
  new URL("appPackage/tools/microsoft-learn.json", root),
  `${JSON.stringify({ tools }, null, 2)}\n`,
);
console.log(`Synced shared references and licenses; captured ${tools.length} live Learn tools.`);
