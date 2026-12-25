// Old addresses of moved documents. Consulted only after a live lookup fails.
import fs from "node:fs";
import path from "node:path";

import { materialStableRefForPath } from "./material-admission.mjs";
import { materialIdentityForRecord } from "./material-identity.mjs";
import { readableIds } from "./readable-ids.mjs";

export const MOVED_REFERENCES_PATH = "consumer-reference/agent-native/v2/moved-references.json";

/** The StableRef forms get accepts; read ids and paths stay invalid there. */
export const STABLE_REF_FORM = /^sg:(?:domain|page|pattern|material)\//;

export function loadMovedReferences(repositoryRoot, fileSystem = fs) {
  let text;
  try { text = fileSystem.readFileSync(path.join(repositoryRoot, MOVED_REFERENCES_PATH), "utf8"); }
  catch (error) { if (error?.code === "ENOENT") return []; throw error; }
  const table = JSON.parse(text);
  const filled = (value) => typeof value === "string" && value.length > 0;
  if (table?.schema_version !== "1.0" || !Array.isArray(table.entries)
    || !table.entries.every((entry) => filled(entry?.old_path) && filled(entry.old_id) && filled(entry.new_path))) {
    throw Object.assign(new TypeError("moved reference table is malformed"), { code: "material_moved_references_invalid" });
  }
  return table.entries;
}

function stableRefs(repositoryPath) {
  const materialRef = materialStableRefForPath(repositoryPath);
  return [materialIdentityForRecord({ stable_ref: materialRef, repository_path: repositoryPath }).stable_ref, materialRef];
}

/** Every address the old location answered to. A former domain hub also answered to sg:domain/<id>. */
export function oldAddresses({ old_path: oldPath, old_id: oldId }) {
  const hub = /^([a-z0-9]+(?:-[a-z0-9]+)*)\/index\.md$/.exec(oldPath);
  return [oldPath, oldId, ...stableRefs(oldPath), ...(hub ? [`sg:domain/${hub[1]}`] : [])];
}

function liveAddresses(records) {
  const ids = readableIds(records);
  return new Set(records.flatMap((record) => [record.repository_path, ids.get(record.repository_path), ...stableRefs(record.repository_path)]));
}

/** The new location for an old address, or null. A live address is never reported as moved. */
export function findMovedReference(entries, records, reference) {
  if (typeof reference !== "string") return null;
  const address = reference.replace(/^\.\//, "");
  const entry = entries.find((candidate) => oldAddresses(candidate).includes(address));
  if (!entry || liveAddresses(records).has(address)) return null;
  const target = records.find((record) => record.repository_path === entry.new_path);
  if (!target) return null;
  return Object.freeze({ id: readableIds(records).get(target.repository_path), path: target.repository_path, stable_ref: stableRefs(target.repository_path)[0] });
}

export function movedMessage({ id, path: newPath, stable_ref: stableRef }) {
  return `this document moved; use ${id} (${newPath}, ${stableRef})`;
}

export function movedReferenceFailures(entries, records) {
  const live = liveAddresses(records);
  const paths = new Set(records.map((record) => record.repository_path));
  return entries.flatMap((entry) => [
    ...(paths.has(entry.new_path) ? [] : [{ code: "moved_reference_target_missing", message: `${entry.old_path}: new_path ${entry.new_path} is not an admitted document` }]),
    ...oldAddresses(entry).filter((address) => live.has(address))
      .map((address) => ({ code: "moved_reference_still_live", message: `${entry.old_path}: old address ${address} belongs to a live document` })),
  ]);
}
