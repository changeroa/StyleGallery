import { readFileSync, readdirSync } from "node:fs";
import { parseStrictJson } from "./strict-json.mjs";

const root = new URL("../expression/site-classification/", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const categoryPattern = /^C\d{3}$/;
const hostPattern = /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
const sources = new Set(["both", "decider", "other"]);
const failures = [];
const sites = parseStrictJson(read("sites.json"));
const siteCategories = new Map();
const categoryCounts = new Map();

if (!Array.isArray(sites) || sites.length !== 1000) {
  throw new Error("sites.json must contain exactly 1,000 records");
}

for (const [index, site] of sites.entries()) {
  if (!site || typeof site.host !== "string" || !hostPattern.test(site.host)
      || typeof site.id !== "string" || !categoryPattern.test(site.id)
      || !sources.has(site.by)) {
    failures.push(`sites.json record ${index + 1}: invalid host, category, or assignment source`);
    continue;
  }
  if (siteCategories.has(site.host)) {
    failures.push(`sites.json: duplicate host ${site.host}`);
    continue;
  }
  siteCategories.set(site.host, site.id);
  categoryCounts.set(site.id, (categoryCounts.get(site.id) ?? 0) + 1);
}

const index = read("index.md");
const categoryFiles = new Set();
for (const file of readdirSync(root).filter((name) => name.endsWith(".md") && name !== "index.md")) {
  const content = read(file);
  const frontmatter = content.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? "";
  const ids = [...frontmatter.matchAll(/^expression_id: (\S+)$/gm)];
  const id = ids.length === 1 ? ids[0][1] : undefined;
  if (!id || !categoryPattern.test(id) || file !== `${id.toLowerCase()}.md` || categoryFiles.has(id)) {
    failures.push(`${file}: invalid, duplicate, or mismatched expression ID`);
    continue;
  }
  categoryFiles.add(id);
  if (!categoryCounts.has(id)) failures.push(`${file}: category has no sites`);
  if (!index.includes(`](${file})`)) failures.push(`${file}: missing from classification index`);

  const section = content.split(/^## Example Sites$/m)[1]?.split(/^## /m)[0] ?? "";
  const examples = new Set([...section.matchAll(/^- `([^`]+)`$/gm)].map((match) => match[1]));
  if (examples.size < 3) failures.push(`${file}: expected at least three distinct example sites`);
  for (const host of examples) {
    if (siteCategories.get(host) !== id) failures.push(`${file}: ${host} is not assigned to ${id}`);
  }
}

for (const id of categoryCounts.keys()) {
  if (!categoryFiles.has(id)) failures.push(`sites.json: missing documentation for ${id}`);
}

if (failures.length > 0) {
  process.exitCode = 1;
  for (const failure of failures) console.error(failure);
} else {
  console.log(`Validated ${siteCategories.size} unique sites across ${categoryFiles.size} expression categories`);
}
