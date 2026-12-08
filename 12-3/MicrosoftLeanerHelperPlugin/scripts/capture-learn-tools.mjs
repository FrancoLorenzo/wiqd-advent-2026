import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const root = new URL("../", import.meta.url);
const config = JSON.parse(await readFile(new URL(".mcp.json", root), "utf8"));
const server = config.mcpServers["microsoft-learn"];
const client = new Client(
  { name: "microsoft-learn-helper-tool-capture", version: "1.0.0" },
  { capabilities: {} },
);

try {
  await client.connect(
    new StreamableHTTPClientTransport(new URL(server.url)),
    { timeout: 30_000 },
  );
  const discovered = new Map();
  let cursor;
  do {
    const page = await client.listTools({ cursor });
    for (const tool of page.tools) discovered.set(tool.name, tool);
    cursor = page.nextCursor;
  } while (cursor);
  const tools = server.tools.map((name) => {
    assert.ok(discovered.has(name), `Missing tool: ${name}`);
    return discovered.get(name);
  });
  const directory = new URL("cowork/appPackage/tools/", root);
  await mkdir(directory, { recursive: true });
  await writeFile(
    new URL("microsoft-learn.json", directory),
    `${JSON.stringify({ tools }, null, 2)}\n`,
  );
  console.log(`Captured ${tools.length} live tool descriptions from ${server.url}`);
} finally {
  await client.close();
}
