import { DOMAIN_IDS } from "./domains.mjs";

function slugPart(value) { return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }

function longSlug(repositoryPath, domain) {
  let rest = repositoryPath.replace(/\.md$/, "");
  if (rest.startsWith(`${domain}/`)) rest = rest.slice(domain.length + 1);
  rest = rest.replace(/(^|\/)index$/, "") || "index";
  return slugPart(rest.replaceAll("/", "-"));
}

function shortSlug(repositoryPath, domain) {
  const parts = repositoryPath.replace(/\.md$/, "").split("/");
  let base = parts.at(-1);
  if (base === "index") base = parts.length > 1 ? parts.at(-2) : "index";
  if (base === domain && DOMAIN_IDS.includes(domain) && parts.length === 2) base = "index";
  return slugPart(base);
}

/** Readable IDs `sg:<domain>/<slug>`: file basename, or the path-derived slug when basenames collide. */
export function readableIds(records) {
  const groups = new Map();
  for (const record of records) {
    const key = `${record.domain}/${shortSlug(record.repository_path, record.domain)}`;
    groups.set(key, [...(groups.get(key) ?? []), record]);
  }
  const ids = new Map();
  for (const [key, members] of groups) {
    for (const record of members) ids.set(record.repository_path, members.length === 1 ? `sg:${key}` : `sg:${record.domain}/${longSlug(record.repository_path, record.domain)}`);
  }
  const unique = new Set(ids.values());
  if (unique.size !== ids.size) throw Object.assign(new TypeError("readable search IDs are not unique"), { code: "search_id_collision" });
  return ids;
}
