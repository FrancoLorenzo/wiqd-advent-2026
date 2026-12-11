import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const app = new URL("appPackage/", root);
const read = (url) => readFile(url, "utf8");
const manifest = JSON.parse(await read(new URL("manifest.json", app)));

test("registered skills carry identical shared contracts and upstream license", async () => {
  assert.deepEqual(manifest.agentSkills.map((skill) => skill.folder).sort(), [
    "skills/dev-camp-document", "skills/foundry-research",
  ]);
  for (const { folder } of manifest.agentSkills) {
    assert.equal(
      await read(new URL(`${folder}/references/evidence-contract.md`, app)),
      await read(new URL("references/evidence-contract.md", root)),
      `${folder}: stale or missing shared reference`,
    );
    assert.equal(
      await read(new URL(`${folder}/LICENSE.md`, app)),
      await read(new URL("LICENSE", root)),
    );
  }
});

test("skill reference links resolve inside each packaged skill", async () => {
  for (const { folder } of manifest.agentSkills) {
    const skill = new URL(`${folder}/`, app);
    const markdown = await read(new URL("SKILL.md", skill));
    for (const [, target] of markdown.matchAll(/\]\(([^)]+)\)/g)) {
      const reference = new URL(target, skill);
      assert.ok(reference.href.startsWith(skill.href), `Non-packaged reference: ${target}`);
      assert.ok((await read(reference)).length > 0, `Empty reference: ${target}`);
    }
  }
});

test("both skills share one anonymous Learn connector with usable tool schemas", async () => {
  assert.equal(manifest.agentConnectors.length, 1);
  const remote = manifest.agentConnectors[0].toolSource.remoteMcpServer;
  assert.equal(remote.mcpServerUrl, "https://learn.microsoft.com/api/mcp");
  assert.deepEqual(remote.authorization, { type: "None" });
  const { tools } = JSON.parse(await read(new URL(remote.mcpToolDescription.file, app)));
  assert.deepEqual(tools.map((tool) => tool.name).sort(), [
    "microsoft_docs_fetch", "microsoft_docs_search",
  ]);
  for (const tool of tools) {
    assert.equal(tool.inputSchema.type, "object");
    assert.ok(Object.keys(tool.inputSchema.properties).length > 0);
    for (const field of tool.inputSchema.required ?? []) {
      assert.ok(Object.hasOwn(tool.inputSchema.properties, field));
    }
  }
});
