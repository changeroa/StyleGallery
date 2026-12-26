#!/usr/bin/env node

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const sentinels = [
  ".omo/evidence/private-key.txt",
  "layout/.omo/evidence/private-key.txt",
  ".env",
  ".env.production",
  "tmp/session-secret.json",
  "credentials.pem",
  "private.key",
  "server.crt",
  "access-token.txt",
  "layout/future-secret-token.md",
  "patterns/unapproved-future.md",
  "scripts/agent-native/unapproved-runtime.mjs",
  "consumer-reference/agent-native/schema/private-key.pem",
  "consumer-reference/fixtures/unapproved-package-fixture.json",
  "scripts/unapproved-package-test.mjs",
  "scripts/sg-mcp-shadow.mjs",
];
const mandatory = ["README.md", "package.json"];
const legalDocuments = ["LICENSE", "docs/LICENSE-CC-BY-4.0.txt", "NOTICE"];
const stickyPaths = [
  "patterns/split-sidebar/sticky-aside.md",
  "patterns/viewport-shell/sticky-header.md",
  "patterns/viewport-shell/sticky-footer.md",
];

function relativeImports(source) {
  const imports = [];
  for (const match of source.matchAll(/(?:from\s+|import\s*\()?["'](\.[^"']+)["']/g)) imports.push(match[1]);
  return imports;
}

function runtimeClosure(root, manifest) {
  const seen = new Set();
  const declaredScripts = Object.entries(manifest.scripts)
    .filter(([name]) => name === "stylegallery" || name.startsWith("sg:"))
    .map(([, command]) => /^node (scripts\/[^ ]+\.mjs)$/.exec(command)?.[1])
    .filter(Boolean);
  const pending = [...new Set([
    ...Object.values(manifest.bin),
    ...declaredScripts,
    "scripts/agent-native/a2a-projection.mjs",
    "scripts/agent-native/agui-projection.mjs",
    "scripts/agent-native/v2/experimental-extension-registry.mjs",
  ])];
  while (pending.length > 0) {
    const relative = pending.shift();
    if (seen.has(relative)) continue;
    seen.add(relative);
    const source = fs.readFileSync(path.join(root, relative), "utf8");
    for (const specifier of relativeImports(source)) {
      const target = path.posix.normalize(path.posix.join(path.posix.dirname(relative), specifier));
      if (target.endsWith(".mjs") && fs.existsSync(path.join(root, target))) pending.push(target);
    }
  }
  return [...seen];
}

async function bounded(promise, label) {
  let timer;
  return Promise.race([
    promise,
    new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(`${label} timed out`)), 30000); timer.unref(); }),
  ]).finally(() => clearTimeout(timer));
}

function toolEnvelope(response) {
  return response.structuredContent ?? JSON.parse(response.content.find(({ type }) => type === "text").text);
}

function copyPackage(source, destination) {
  fs.cpSync(source, destination, {
    recursive: true,
    filter(candidate) {
      const relative = path.relative(source, candidate);
      if (relative === "") return true;
      const first = relative.split(path.sep)[0];
      return !new Set([".git", "node_modules", "test-results", "playwright-report", "blob-report"]).has(first);
    },
  });
}

const movedTarget = { id: "sg:layout/sticky-header", path: "patterns/viewport-shell/sticky-header.md" };
const movedFixture = [
  { old_path: "retired/old-sticky.md", old_id: "sg:retired/old-sticky", new_path: movedTarget.path },
  { old_path: "retired-domain/index.md", old_id: "sg:retired-domain/index", new_path: movedTarget.path },
];
const hashed = (kind, value) => `sg:${kind}/path-sha256-${createHash("sha256").update(value).digest("hex")}`;
// [address, accepted by `read` only]
const movedAddresses = [
  ["retired/old-sticky.md", true],
  ["sg:retired/old-sticky", true],
  [hashed("page", "retired/old-sticky.md"), false],
  [hashed("material", "retired/old-sticky.md"), false],
  ["sg:domain/retired-domain", false],
];
function assertMoved(report, code, address) {
  assert.equal(report.ok, false, address);
  assert.equal(report.failures[0].code, code, address);
  assert.equal(report.failures[0].moved.id, movedTarget.id, address);
  assert.equal(report.failures[0].moved.path, movedTarget.path, address);
}

const packageJson = JSON.parse(fs.readFileSync(path.join(repositoryRoot, "package.json"), "utf8"));
const manifest = JSON.parse(fs.readFileSync(path.join(repositoryRoot, "consumer-reference/agent-native/v2/material-registry.json"), "utf8"));
const files = packageJson.files;
assert.ok(Array.isArray(files), "package.json files must be an explicit array");
assert.ok(files.length > 0, "package.json files must not be empty");
assert.equal(new Set(files).size, files.length, "package files must be unique");
assert.deepEqual(files, [...files].sort(), "package files must be bytewise sorted");
for (const entry of files) {
  assert.equal(typeof entry, "string");
  assert.ok(!/[?*{}[\]]/.test(entry), `package entry must be exact: ${entry}`);
  assert.ok(!entry.endsWith("/"), `package entry must name a file: ${entry}`);
  assert.ok(fs.statSync(path.join(repositoryRoot, entry)).isFile(), `package entry must exist: ${entry}`);
}

const schemas = fs.readdirSync(path.join(repositoryRoot, "consumer-reference/agent-native/schema"))
  .filter((name) => name.endsWith(".json")).map((name) => `consumer-reference/agent-native/schema/${name}`);
const v2Schemas = fs.readdirSync(path.join(repositoryRoot, "consumer-reference/agent-native/v2/schema"))
  .filter((name) => name.endsWith(".json")).map((name) => `consumer-reference/agent-native/v2/schema/${name}`);
const v1Registry = JSON.parse(fs.readFileSync(path.join(repositoryRoot, "consumer-reference/agent-native/registry.json"), "utf8"));
const required = new Set([
  ...legalDocuments,
  ...runtimeClosure(repositoryRoot, packageJson),
  ...schemas,
  ...v2Schemas,
  ...manifest.materials.map(({ repository_path }) => repository_path),
  ...v1Registry.records.map(({ repository_path }) => repository_path).filter(Boolean),
  "consumer-reference/agent-native/README.md",
  "design-engineering/reference-profiles/governed-local/index.md",
  "design-engineering/reference-profiles/index.md",
  "consumer-reference/agent-native/registry.json",
  "consumer-reference/agent-native/v2/admission-policy.json",
  "consumer-reference/agent-native/v2/material-registry.json",
  // Old-address table, read only when a live lookup fails.
  "consumer-reference/agent-native/v2/moved-references.json",
  // Precomputed document vectors for hybrid search; the model itself is downloaded on first use.
  "consumer-reference/agent-native/v2/search-embeddings.json",
  // `stylegallery audit status` validates ledgers against this schema at runtime.
  "quality/audit/ledger.schema.json",
  // Companion machine catalogs are runtime inputs, never material admission.
  "design-verification/anti-patterns.json",
  "platform-guides/hig-universal-principles.json",
  // Transport setup documentation is packaged without admitting tool code or
  // private upstream documents to the governed material corpus.
  "scripts/compiler/README.md",
  // The one search how-to skill ships beside the CLI it documents.
  "skills/stylegallery-search/SKILL.md",
]);
assert.deepEqual(files, [...required].sort(), "package files must equal the closed runtime/schema/material inventory");

const temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), "sg-material-package-"));
const packageCopy = path.join(temporaryRoot, "package copy with spaces");
const packOutput = path.join(temporaryRoot, "packed output");
try {
  copyPackage(repositoryRoot, packageCopy);
  fs.mkdirSync(packOutput, { recursive: true });
  for (const sentinel of sentinels) {
    const target = path.join(packageCopy, ...sentinel.split("/"));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, `must-not-publish:${sentinel}\n`);
  }
  // Fixture entries exist only in this copy; the published table stays empty.
  const movedPath = "consumer-reference/agent-native/v2/moved-references.json";
  assert.equal(JSON.parse(fs.readFileSync(path.join(repositoryRoot, movedPath), "utf8")).entries.length, 63);
  fs.writeFileSync(path.join(packageCopy, movedPath), JSON.stringify({ schema_version: "1.0", entries: movedFixture }));
  const packed = spawnSync("npm", ["pack", "--json", "--pack-destination", packOutput], {
    cwd: packageCopy,
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
  });
  assert.equal(packed.status, 0, packed.stderr || packed.stdout);
  assert.equal(packed.stderr, "");
  const packedJson = JSON.parse(packed.stdout);
  const description = Array.isArray(packedJson) ? packedJson[0] : Object.values(packedJson)[0];
  const inventory = description.files.map(({ path: entry }) => entry).sort();
  const expected = [...new Set([...files, ...mandatory])].sort();
  assert.deepEqual(inventory, expected, "packed inventory must equal allow-list plus npm mandatory metadata");
  assert.deepEqual(inventory.filter((entry) => sentinels.includes(entry)), [], "sentinels must not be packed");
  assert.deepEqual(manifest.materials.map(({ repository_path }) => repository_path).filter((entry) => !inventory.includes(entry)), []);
  const modes = new Map(description.files.map((entry) => [entry.path, entry.mode]));
  assert.equal(modes.get("scripts/sg.mjs"), 0o755);
  assert.equal(modes.get("scripts/sg-material.mjs"), 0o755);
  assert.equal(modes.get("scripts/sg-material-mcp.mjs"), 0o755);
  assert.equal(modes.get("scripts/sg-mcp.mjs"), 0o755);
  assert.equal(modes.get("scripts/sg-entry.mjs"), 0o755);
  assert.equal(modes.get("scripts/sg-server.mjs"), 0o755);

  const installedProject = path.join(temporaryRoot, "installed project with spaces");
  const externalCwd = path.join(temporaryRoot, "external cwd with spaces");
  fs.mkdirSync(installedProject);
  fs.mkdirSync(externalCwd);
  fs.writeFileSync(path.join(installedProject, "package.json"), '{"name":"installed-regression","private":true,"type":"module"}\n');
  const install = spawnSync("npm", ["install", "--ignore-scripts", "--no-audit", "--no-fund", path.join(packOutput, description.filename)], {
    cwd: installedProject, encoding: "utf8", maxBuffer: 16 * 1024 * 1024,
  });
  assert.equal(install.status, 0, install.stderr || install.stdout);
  const installedRoot = path.join(installedProject, "node_modules", packageJson.name);
  const materialCliPath = path.join(installedRoot, "scripts", "sg-material.mjs");
  const installedCliSearch = spawnSync(process.execPath, [materialCliPath, "search", "--query", "sticky layout", "--paths-only", "--limit", "5"], {
    cwd: externalCwd, encoding: "utf8", maxBuffer: 16 * 1024 * 1024,
  });
  assert.equal(installedCliSearch.status, 0, installedCliSearch.stderr || installedCliSearch.stdout);
  assert.equal(installedCliSearch.stderr, "");
  const installedCliReport = JSON.parse(installedCliSearch.stdout);
  assert.equal(installedCliReport.ok, true);
  assert.deepEqual(installedCliReport.result.paths.slice(0, 3), stickyPaths);
  const run = (script, args) => JSON.parse(spawnSync(process.execPath, [path.join(installedRoot, script), ...args], { cwd: externalCwd, encoding: "utf8", timeout: 30_000 }).stdout);
  for (const [address, readOnly] of movedAddresses) {
    assertMoved(run(packageJson.bin.stylegallery, ["read", address]), "read_reference_moved", address);
    if (!readOnly) assertMoved(run(packageJson.bin["stylegallery-material"], ["get", "--reference", address]), "material_reference_moved", address);
  }
  const serverPath = path.join(installedRoot, "scripts", "sg-mcp.mjs");
  assert.ok(fs.statSync(serverPath).isFile(), "installed v1 MCP entrypoint must exist");
  const transport = new StdioClientTransport({ command: process.execPath, args: [serverPath], cwd: externalCwd, stderr: "pipe" });
  const stderr = [];
  transport.stderr.on("data", (chunk) => stderr.push(Buffer.from(chunk)));
  const client = new Client({ name: "installed-v1-package-regression", version: "1.0.0" });
  try {
    await bounded(client.connect(transport), "installed v1 MCP initialize");
    assert.deepEqual((await bounded(client.listTools(), "installed v1 MCP tools")).tools.map(({ name }) => name), ["claims", "context", "discover", "ops", "resolve", "retrieve"]);
    assert.equal((await bounded(client.listResources(), "installed v1 MCP resources")).resources.length, 31);
    assert.deepEqual((await bounded(client.listResourceTemplates(), "installed v1 MCP templates")).resourceTemplates.map(({ uriTemplate }) => uriTemplate), ["sg://object/{reference}"]);
  } finally {
    await bounded(client.close(), "installed v1 MCP shutdown");
  }
  assert.equal(Buffer.concat(stderr).toString("utf8"), "");

  const compilerRoot = path.join(temporaryRoot, "external compiler checkout");
  fs.mkdirSync(compilerRoot);
  fs.writeFileSync(path.join(compilerRoot, "package.json"), '{"name":"site-compiler","version":"0.1.0","type":"module"}');
  fs.writeFileSync(path.join(compilerRoot, "compile.mjs"), 'console.log(JSON.stringify({args:process.argv.slice(2),cwd:process.cwd()}));\n');
  const compilerEnv = { ...process.env, SG_COMPILER_ROOT: compilerRoot };
  const installedSg = spawnSync(process.execPath, [path.join(installedRoot, packageJson.bin.stylegallery), "compile", "--url", "https://example.com/", "--out", "capture output"], {
    cwd: externalCwd, env: compilerEnv, encoding: "utf8", timeout: 30_000,
  });
  assert.equal(installedSg.status, 0, installedSg.stderr || installedSg.stdout);
  assert.equal(installedSg.stderr, "");
  const installedCompile = JSON.parse(installedSg.stdout);
  assert.equal(installedCompile.ok, true);
  assert.deepEqual(JSON.parse(installedCompile.result.stdout).args, ["--url", "https://example.com/", "--out", path.join(fs.realpathSync(externalCwd), "capture output")]);
  const currentTransport = new StdioClientTransport({ command: process.execPath, args: [path.join(installedRoot, packageJson.bin["stylegallery-mcp"])], cwd: externalCwd, env: compilerEnv, stderr: "pipe" });
  const currentStderr = [];
  currentTransport.stderr.on("data", (chunk) => currentStderr.push(Buffer.from(chunk)));
  const currentClient = new Client({ name: "installed-sg-compiler-regression", version: "1.0.0" });
  try {
    await bounded(currentClient.connect(currentTransport), "installed SG MCP initialize");
    const tools = (await bounded(currentClient.listTools(), "installed SG MCP tools")).tools;
    assert.equal(tools.length, 25);
    assert.equal(tools.find(({ name }) => name === "compile").annotations.readOnlyHint, false);
    const compiled = toolEnvelope(await bounded(currentClient.callTool({ name: "compile", arguments: { url: "https://example.com/", out: "capture output" } }), "installed SG MCP compile"));
    assert.deepEqual(compiled, installedCompile, "installed direct CLI and MCP compile must agree");
    for (const [reference] of movedAddresses) {
      assertMoved(toolEnvelope(await bounded(currentClient.callTool({ name: "read", arguments: { reference } }), "moved read")), "read_reference_moved", reference);
    }
  } finally { await bounded(currentClient.close(), "installed SG MCP shutdown"); }
  assert.equal(Buffer.concat(currentStderr).toString("utf8"), "");

  const materialServerPath = path.join(installedRoot, "scripts", "sg-material-mcp.mjs");
  assert.ok(fs.statSync(materialServerPath).isFile(), "installed material MCP entrypoint must exist");
  const materialTransport = new StdioClientTransport({ command: process.execPath, args: [materialServerPath], cwd: externalCwd, stderr: "pipe" });
  const materialStderr = [];
  materialTransport.stderr.on("data", (chunk) => materialStderr.push(Buffer.from(chunk)));
  const materialClient = new Client({ name: "installed-material-package-regression", version: "1.0.0" });
  try {
    await bounded(materialClient.connect(materialTransport), "installed material MCP initialize");
    assert.deepEqual((await bounded(materialClient.listTools(), "installed material MCP tools")).tools.map(({ name }) => name), ["material-context", "material-discover", "material-get", "material-search"]);
    assert.equal((await bounded(materialClient.listResources(), "installed material MCP resources")).resources.length, manifest.materials.length);
    assert.deepEqual((await bounded(materialClient.listResourceTemplates(), "installed material MCP templates")).resourceTemplates.map(({ uriTemplate }) => uriTemplate), ["sg://v2/material/{reference}"]);
    const installedMcpSearch = toolEnvelope(await bounded(materialClient.callTool({
      name: "material-search",
      arguments: { query: "design terminology source kinds", paths_only: true, limit: 5 },
    }), "installed material MCP search"));
    assert.equal(installedMcpSearch.ok, true);
    assert.equal(installedMcpSearch.result.paths[0], "design-terminology/source-kinds.md");
    for (const [reference] of movedAddresses.filter(([, readOnly]) => !readOnly)) {
      assertMoved(toolEnvelope(await bounded(materialClient.callTool({ name: "material-get", arguments: { reference } }), "moved material-get")), "material_reference_moved", reference);
      await assert.rejects(materialClient.readResource({ uri: `sg://v2/material/${encodeURIComponent(reference)}` }),
        (error) => error.message.includes("material_reference_moved") && error.message.includes(movedTarget.id) && error.message.includes(movedTarget.path), reference);
    }
    const domainWorkflows = [
      ["motion interaction recipes", "design-engineering/motion/interaction-recipes.md"],
      ["component contract", "design-engineering/component-contract.md"],
      ["상태 관리", "design-engineering/state-management/index.md"],
      ["latest request wins", "design-engineering/state-management/patterns/latest-request-wins.md"],
      ["submitted snapshot", "design-engineering/state-management/patterns/submitted-snapshot.md"],
      ["android interaction", "platform-guides/android-interaction.md"],
      ["windows interaction", "platform-guides/windows-interaction.md"],
      ["design term comparison workflow", "design-terminology/comparison-workflow.md"],
    ];
    for (const [query, expectedPath] of domainWorkflows) {
      const cli = spawnSync(process.execPath, [materialCliPath, "search", "--query", query, "--paths-only", "--limit", "5"], {
        cwd: externalCwd, encoding: "utf8", timeout: 30_000,
      });
      assert.equal(cli.status, 0, cli.stderr || cli.stdout);
      assert.equal(JSON.parse(cli.stdout).result.paths[0], expectedPath, query);
      const mcp = toolEnvelope(await bounded(materialClient.callTool({
        name: "material-search", arguments: { query, paths_only: true, limit: 5 },
      }), `installed domain search: ${query}`));
      assert.equal(mcp.ok, true);
      assert.equal(mcp.result.paths[0], expectedPath, query);
    }
  } finally {
    await bounded(materialClient.close(), "installed material MCP shutdown");
  }
  assert.equal(Buffer.concat(materialStderr).toString("utf8"), "");

  process.stdout.write(`${JSON.stringify({
    ok: true,
    allow_list_count: files.length,
    mandatory_count: mandatory.length,
    packed_count: inventory.length,
    material_count: manifest.materials.length,
    runtime_count: runtimeClosure(repositoryRoot, packageJson).length,
    sentinel_count: sentinels.length,
    sentinels_excluded: true,
    exact_inventory: true,
    bins_executable: true,
    declared_runtime_roots_derived: true,
    installed_v1_mcp_official_sdk: true,
    installed_sg_compiler_cli_mcp_equivalent: true,
    installed_material_cli_search: true,
    installed_material_mcp_official_sdk: true,
    installed_material_mcp_search: true,
    installed_non_layout_workflow_searches: 9,
    installed_external_spaced_cwd: true,
  }, null, 2)}\n`);
} finally {
  fs.rmSync(temporaryRoot, { recursive: true, force: true });
}
