import { readFileSync, readdirSync } from "node:fs";
import { markdownLinkDestinations } from "./markdown-structure.mjs";
import { parseStrictJson } from "./strict-json.mjs";

const root = new URL("../expression/site-classification/", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const categoryPattern = /^C\d{3}$/;
const categoryFilePattern = /^c\d{3}\.md$/;
const directionFilePattern = /^direction-([a-z]+(?:-[a-z]+)*)\.md$/;
const hostPattern = /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
const sources = new Set(["both", "decider", "other"]);
const failures = [];

function section(content, heading) {
  return content.split(new RegExp(`^## ${heading}$`, "m"))[1]?.split(/^## /m)[0] ?? "";
}

const indexLinks = new Set(markdownLinkDestinations(read("index.md")));
const directionDocs = new Map();
const directionByCategory = new Map();
const categoryDocs = new Map();
for (const file of readdirSync(root).filter((name) => name.endsWith(".md") && name !== "index.md")) {
  const content = read(file);
  const direction = file.match(directionFilePattern)?.[1];
  if (direction) {
    directionDocs.set(direction, { file, content });
    if (!indexLinks.has(file)) failures.push(`${file}: missing from classification index`);

    const members = markdownLinkDestinations(section(content, "Member Categories"));
    if (members.length === 0) failures.push(`${file}: direction has no member categories`);
    for (const member of members) {
      if (!categoryFilePattern.test(member)) {
        failures.push(`${file}: invalid member category link ${member}`);
        continue;
      }
      const id = member.slice(0, -3).toUpperCase();
      if (directionByCategory.has(id)) {
        failures.push(`${file}: ${id} already listed under ${directionByCategory.get(id)}`);
        continue;
      }
      directionByCategory.set(id, direction);
    }
    continue;
  }

  const frontmatter = content.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? "";
  const ids = [...frontmatter.matchAll(/^expression_id: (\S+)$/gm)];
  const id = ids.length === 1 ? ids[0][1] : undefined;
  if (!id || !categoryPattern.test(id) || file !== `${id.toLowerCase()}.md` || categoryDocs.has(id)) {
    failures.push(`${file}: invalid, duplicate, or mismatched expression ID`);
    continue;
  }
  const parents = [...frontmatter.matchAll(/^direction_id: (\S+)$/gm)];
  categoryDocs.set(id, { file, content, direction: parents.length === 1 ? parents[0][1] : undefined });
}

if (directionDocs.size < 8 || directionDocs.size > 10) {
  failures.push("expected 8 to 10 documented expression directions");
}
for (const id of directionByCategory.keys()) {
  if (!categoryDocs.has(id)) failures.push(`missing category documentation for ${id}`);
}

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

  const direction = directionByCategory.get(site.id);
  if (!direction || site.direction !== direction) {
    failures.push(`sites.json: ${site.host} must use the documented direction for ${site.id}`);
  }
}

for (const [id, { file, content, direction }] of categoryDocs) {
  if (!categoryCounts.has(id)) failures.push(`${file}: category has no sites`);
  if (!direction || direction !== directionByCategory.get(id)) {
    failures.push(`${file}: category must belong to exactly one direction and declare its ID`);
  } else {
    const parent = section(content, "IA Navigation").match(/^Parent: (.+)$/m)?.[1] ?? "";
    if (!markdownLinkDestinations(parent).includes(directionDocs.get(direction).file)) {
      failures.push(`${file}: missing parent link to ${direction}`);
    }
  }

  const exampleSection = section(content, "Example Sites");
  const examples = new Set([...exampleSection.matchAll(/^- `([^`]+)`$/gm)].map((match) => match[1]));
  if (examples.size < 3) failures.push(`${file}: expected at least three distinct example sites`);
  for (const host of examples) {
    if (siteCategories.get(host) !== id) failures.push(`${file}: ${host} is not assigned to ${id}`);
  }
}

for (const [direction, { file, content }] of directionDocs) {
  const examples = new Set();
  const exampleSection = section(content, "Example Sites");
  for (const [, host, categoryFile] of exampleSection.matchAll(/^- `([^`]+)` — \[[^\]]+\]\((c\d{3}\.md)\)$/gm)) {
    const id = siteCategories.get(host);
    if (!id || directionByCategory.get(id) !== direction || categoryFile !== `${id.toLowerCase()}.md`) {
      failures.push(`${file}: ${host} is not assigned to the linked category in ${direction}`);
    }
    examples.add(host);
  }
  if (examples.size < 3) failures.push(`${file}: expected at least three distinct example sites`);
}

for (const id of categoryCounts.keys()) {
  if (!categoryDocs.has(id)) failures.push(`sites.json: missing documentation for ${id}`);
}

if (failures.length > 0) {
  process.exitCode = 1;
  for (const failure of failures) console.error(failure);
} else {
  console.log(`Validated ${siteCategories.size} unique sites across ${categoryDocs.size} categories and ${directionDocs.size} directions`);
}
