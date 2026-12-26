#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { collectDomainBoundaryFailures } from "./domain-document-boundaries.mjs";
import { createDomainValidationChecks } from "./domain-validation-checks.mjs";
import { DOMAIN_IDS } from "./agent-native/v2/domains.mjs";
import { structuralMarkdown } from "./markdown-structure.mjs";

const repository = "https://github.com/emilkowalski/skills";
const revision = "220e8607c90b17337d210125777b7b695f26c221";
const revisionPattern = /^[0-9a-f]{40}$/;
const referenceDocuments = [
  "design-engineering/reference-profiles/index.md",
  "design-engineering/reference-profiles/governed-local/index.md",
  "design-engineering/reference-profiles/external-adaptation/index.md",
];
const requiredCrossDomainStrings = [
  {
    relative: "guides/vocabulary.md",
    required: "Use for: Layout, Product Design, Visual Design, Design Engineering, Platform Guides, Design Terminology, Design Verification, root routing, and `domain` frontmatter on governed leaves.",
    failure: "guides/vocabulary.md: missing canonical domain vocabulary list",
  },
  {
    relative: "quality/index.md",
    required: "`quality/` is shared StyleGallery infrastructure for deciding whether Layout, Product Design, Visual Design, Design Engineering, Platform Guides, Design Terminology, and Design Verification claims are admissible.",
    failure: "quality/index.md: missing canonical domain quality scope",
  },
  {
    relative: "README.md",
    required: "without owning profiles, visual values, components, or an eighth domain",
    failure: "README.md: missing canonical Consumer Reference boundary",
  },
  {
    relative: "quality/index.md",
    required: "without classifying it as an eighth domain",
    failure: "quality/index.md: missing canonical Consumer Reference boundary",
  },
  {
    relative: "quality/evidence/executable-evidence.md",
    required: "Seven governed domains and their declared leaves are reachable and attributed.",
    failure: "quality/evidence/executable-evidence.md: missing canonical domain validator coverage",
  },
];

const domainDetails = {
  "layout": { label: "Layout", leaves: [] },
  "product-design": {
    label: "Product Design",
    leaves: [
      { path: "product-design/motion/decision-tree.md", provenance: "local" },
      { path: "product-design/evidence-patterns/autocomplete.md", provenance: "local" },
      { path: "product-design/evidence-patterns/bottom-navigation.md", provenance: "local" },
      { path: "product-design/evidence-patterns/breadcrumbs.md", provenance: "local" },
      { path: "product-design/evidence-patterns/empty-states.md", provenance: "local" },
      { path: "product-design/evidence-patterns/error-recovery.md", provenance: "local" },
      { path: "product-design/evidence-patterns/faceted-filters.md", provenance: "local" },
      { path: "product-design/evidence-patterns/form-labels.md", provenance: "local" },
      { path: "product-design/evidence-patterns/inline-validation.md", provenance: "local" },
      { path: "product-design/evidence-patterns/input-masks.md", provenance: "local" },
      { path: "product-design/evidence-patterns/tabs-and-segmented-controls.md", provenance: "local" },
      { path: "product-design/design-decision-sequence.md", provenance: "local" },
      { path: "product-design/trust-and-consent.md", provenance: "local" },
    ],
    referenceDocuments: ["product-design/evidence-patterns/index.md"],
  },
  "visual-design": {
    label: "Visual Design",
    leaves: [
      { path: "visual-design/evidence-patterns/data-tables.md", provenance: "local" },
      { path: "visual-design/visual-perception.md", provenance: "local" },
      { path: "visual-design/composition.md", provenance: "local" },
      { path: "visual-design/evidence-patterns/data-display.md", provenance: "local" },
      { path: "visual-design/direction-brief.md", provenance: "local" },
      { path: "visual-design/brand-studies.md", provenance: "local" },
      { path: "visual-design/directions/nocturne-editorial.md", provenance: "local" },
      { path: "visual-design/directions/warm-print.md", provenance: "local" },
      { path: "visual-design/techniques/gradient-atmosphere.md", provenance: "local" },
      { path: "visual-design/techniques/grain-and-texture.md", provenance: "local" },
      { path: "visual-design/techniques/webgl-hero.md", provenance: "local" },
      { path: "visual-design/directions/fintech-clarity.md", provenance: "local" },
      { path: "visual-design/directions/hardware-catalogue.md", provenance: "local" },
      { path: "visual-design/directions/developer-tool.md", provenance: "local" },
      { path: "visual-design/directions/korean-service.md", provenance: "local" },
      { path: "visual-design/techniques/drawn-products.md", provenance: "local" },
      { path: "visual-design/techniques/canvas-3d.md", provenance: "local" },
      { path: "visual-design/study-atlas.md", provenance: "local" },
      { path: "visual-design/measured-benchmarks.md", provenance: "local" },
      { path: "visual-design/techniques/image-weight.md", provenance: "local" },
      { path: "visual-design/techniques/display-type-calibration.md", provenance: "local" },
      { path: "visual-design/techniques/surface-detail.md", provenance: "local" },
    ],
  },
  "design-engineering": {
    label: "Design Engineering",
    leaves: [
      { path: "design-engineering/motion/accessible-motion.md", provenance: "local" },
      { path: "design-engineering/motion/interruption-and-retargeting.md", provenance: "local" },
      { path: "design-engineering/motion/rendering-and-performance.md", provenance: "local" },
      { path: "design-engineering/motion/vocabulary.md", provenance: "external", sourcePath: "skills/animation-vocabulary/SKILL.md" },
      { path: "design-engineering/motion/practice-reference.md", provenance: "external", sourcePath: "skills/review-animations/STANDARDS.md" },
      { path: "design-engineering/motion/motion-brief.md", provenance: "local" },
      { path: "design-engineering/motion/interaction-recipes.md", provenance: "local" },
      { path: "design-engineering/motion/observed-choreography.md", provenance: "local" },
      { path: "design-engineering/motion/techniques/scroll-choreography.md", provenance: "local" },
      { path: "design-engineering/motion/techniques/kinetic-type.md", provenance: "local" },
      { path: "design-engineering/native-interaction-contracts.md", provenance: "local" },
      { path: "design-engineering/text-input-and-internationalization.md", provenance: "local" },
      { path: "design-engineering/loading-and-feedback.md", provenance: "local" },
      { path: "design-engineering/interface-craft.md", provenance: "external", sourcePath: "skills/emil-design-eng/SKILL.md" },
      { path: "design-engineering/decision-tree.md", provenance: "local" },
      { path: "design-engineering/component-contract.md", provenance: "local" },
      { path: "design-engineering/worked-examples.md", provenance: "local" },
      { path: "design-engineering/design-system-generation/specimen-brief.md", provenance: "local" },
      { path: "design-engineering/design-system-generation/specimen-prompt.md", provenance: "local" },
      { path: "design-engineering/design-system-generation/specimen-selection.md", provenance: "local" },
      { path: "design-engineering/design-system-generation/value-normalization.md", provenance: "local" },
      { path: "design-engineering/design-system-generation/reference-reuse.md", provenance: "local" },
      { path: "design-engineering/state-management/decision-tree.md", provenance: "local" },
      { path: "design-engineering/state-management/patterns/derived-state.md", provenance: "local" },
      { path: "design-engineering/state-management/patterns/draft-and-baseline.md", provenance: "local" },
      { path: "design-engineering/state-management/patterns/id-selection.md", provenance: "local" },
      { path: "design-engineering/state-management/patterns/identity-reset.md", provenance: "local" },
      { path: "design-engineering/state-management/patterns/latest-request-wins.md", provenance: "local" },
      { path: "design-engineering/state-management/patterns/optimistic-overlay.md", provenance: "local" },
      { path: "design-engineering/state-management/patterns/single-flight.md", provenance: "local" },
      { path: "design-engineering/state-management/patterns/single-owner.md", provenance: "local" },
      { path: "design-engineering/state-management/patterns/submitted-snapshot.md", provenance: "local" },
      { path: "design-engineering/state-management/patterns/unsaved-navigation.md", provenance: "local" },
      { path: "design-engineering/state-management/patterns/url-state.md", provenance: "local" },
      { path: "design-engineering/state-management/patterns/versioned-restore.md", provenance: "local" },
      { path: "design-engineering/state-management/recipes/delete-undo.md", provenance: "local" },
      { path: "design-engineering/state-management/recipes/multi-step-form.md", provenance: "local" },
      { path: "design-engineering/state-management/recipes/search-detail.md", provenance: "local" },
      { path: "design-engineering/state-management/recipes/settings-save.md", provenance: "local" },
      { path: "design-engineering/state-management/state-brief.md", provenance: "local" },
      { path: "design-engineering/techniques/live-product-demos.md", provenance: "local" },
    ],
    referenceDocuments: [...referenceDocuments, "design-engineering/state-management/index.md", "design-engineering/state-management/recipes/index.md", "design-engineering/design-system-generation/index.md", "design-engineering/motion/index.md"],
  },
  "platform-guides": {
    label: "Platform Guides",
    leaves: [
      { path: "platform-guides/adaptive-navigation.md", provenance: "local" },
      { path: "platform-guides/preferences-and-accessibility.md", provenance: "local" },
      { path: "platform-guides/input-and-focus.md", provenance: "local" },
      { path: "platform-guides/hig-universal-principles.md", provenance: "local" },
      { path: "platform-guides/apple-interaction.md", provenance: "external", sourcePath: "skills/apple-design/SKILL.md" },
      { path: "platform-guides/adaptation-workflow.md", provenance: "local" },
      { path: "platform-guides/android-interaction.md", provenance: "local" },
      { path: "platform-guides/windows-interaction.md", provenance: "local" },
      { path: "platform-guides/compatibility-matrix.md", provenance: "local" },
    ],
  },
  "design-terminology": {
    label: "Design Terminology",
    leaves: [
      { path: "design-terminology/token-semantics.md", provenance: "local" },
      { path: "design-terminology/interaction-semantics.md", provenance: "local" },
      { path: "design-terminology/typography-semantics.md", provenance: "local" },
      { path: "design-terminology/source-kinds.md", provenance: "repository" },
      { path: "design-terminology/source-vocabularies.md", provenance: "repository" },
      { path: "design-terminology/concept-families.md", provenance: "repository" },
      { path: "design-terminology/relation-types.md", provenance: "repository" },
      { path: "design-terminology/conflict-cases.md", provenance: "repository" },
      { path: "design-terminology/comparison-workflow.md", provenance: "local" },
    ],
  },
  "design-verification": {
    label: "Design Verification",
    leaves: [
      { path: "design-verification/motion/usability-anti-patterns.md", provenance: "external", sourcePath: "skills/taste-skill/references/motion.md" },
      { path: "design-verification/motion/review-workflow.md", provenance: "external", sourcePath: "skills/review-animations/SKILL.md" },
      { path: "design-verification/evidence-patterns/dark-mode-contrast.md", provenance: "local" },
      { path: "design-verification/consumer-migration-readiness.md", provenance: "local" },
      { path: "design-verification/state-management/verification.md", provenance: "local" },
      { path: "design-verification/anti-patterns.md", provenance: "external", sourcePath: "skills/taste-skill/references/tells.md" },
      { path: "design-verification/state-design.md", provenance: "local" },
      { path: "design-verification/state-design-cases.md", provenance: "local" },
      { path: "design-verification/client-runtime-review.md", provenance: "local" },
      { path: "design-verification/behavior-flow-tests.md", provenance: "local" },
      { path: "design-verification/browser-evidence.md", provenance: "local" },
      { path: "design-verification/transition-stability.md", provenance: "local" },
      { path: "design-verification/transition-stability-tests.md", provenance: "local" },
      { path: "design-verification/exploratory-qa.md", provenance: "local" },
      { path: "design-verification/usability-review.md", provenance: "local" },
      { path: "design-verification/emoji-icon-anti-patterns.md", provenance: "local" },
      { path: "design-verification/usability-user-testing.md", provenance: "local" },
      { path: "design-verification/sources.md", provenance: "local" },
    ],
  },
};
// Ids and their order come from domains.mjs; this file only holds what each domain must contain.
export const canonicalDomains = DOMAIN_IDS.map((slug) => ({ slug, label: slug, leaves: [], ...domainDetails[slug] }));
export const domainRegistry = canonicalDomains;

let domains = canonicalDomains;
let root = process.cwd();
let failures = [];

const sourceOverrides = {
  "design-verification/anti-patterns.md": { repository: "leonxlnx/taste-skill", revision: "b9ca2fd8047f4c72d7da90ebc1c1203e57c72cd2" },
  "design-verification/motion/usability-anti-patterns.md": { repository: "leonxlnx/taste-skill", revision: "b9ca2fd8047f4c72d7da90ebc1c1203e57c72cd2" },
};

const requiredLeafSections = [
  "Repository Boundary",
  "Reusable Method",
  "Opinionated Guidance",
  "Platform-Specific Guidance",
  "Unsupported Absolutes",
  "Verification Contract",
  "Source, License, And Attribution",
  "IA Navigation",
];

function read(relative) {
  const target = path.join(root, relative);
  if (!fs.existsSync(target)) {
    failures.push(`${relative}: missing file`);
    return "";
  }
  return fs.readFileSync(target, "utf8");
}

function requireRootRoutes() {
  for (const relative of ["README.md", "index.md"]) {
    const content = structuralMarkdown(read(relative));
    for (const domain of domains) {
      const route = `[${domain.label}](${domain.slug}/index.md)`;
      if (!content.includes(route)) failures.push(`${relative}: missing ${route}`);
    }
  }
}

function requireCrossDomainConsistency() {
  for (const check of requiredCrossDomainStrings) {
    const content = structuralMarkdown(read(check.relative));
    if (!content.includes(check.required)) failures.push(check.failure);
  }
}

function checkManifest() {
  const relative = "DOMAINS.md";
  const content = structuralMarkdown(read(relative));
  const section = (heading) => content.split(`${heading}\n`)[1]?.split("\n## ")[0] ?? "";
  const tableRows = (body) => {
    const rows = body.split("\n").filter((line) => /^\s*\|.*\|\s*$/.test(line)).map((line) => line.trim().slice(1, -1).split("|").map((cell) => cell.trim()));
    return rows.filter((row) => !row.every((cell) => /^:?-+:?$/.test(cell))).slice(1);
  };
  const domainRows = tableRows(section("## Domain Contract"));
  const pageRows = tableRows(section("## Page Manifest"));
  const expectedLabels = new Set(domains.map((domain) => domain.label));
  const exactLabels = (rows) => rows.length === domains.length && new Set(rows.map((row) => row[0])).size === domains.length && rows.every((row) => expectedLabels.has(row[0]));
  let valid = exactLabels(domainRows)
    && exactLabels(pageRows)
    && content.includes(`snapshot \`${revision}\``)
    && content.includes("## Shared Non-Domain Infrastructure")
    && content.includes("[Consumer Reference](consumer-reference/index.md)")
    && content.includes("infrastructure outside the seven-domain contract")
    && content.includes("cannot add an eighth domain row");

  for (const domain of domains) {
    const domainRow = domainRows.find((row) => row[0] === domain.label);
    const pageRow = pageRows.find((row) => row[0] === domain.label);
    const expectedLifecycle = domain.slug === "layout" ? "`stable` and `generated`" : "`experimental`";
    const expectedHub = `[${domain.label}](${domain.slug}/index.md)`;
    const expectedManualHub = `\`${domain.slug}/index.md\``;
    if (!domainRow || domainRow[1] !== expectedHub || domainRow[2] !== expectedLifecycle) valid = false;
    if (!pageRow || pageRow[1] !== expectedManualHub) valid = false;
    if (domain.leaves.length > 0 && pageRow) {
      const declaredLeaves = [...pageRow[2].matchAll(/`([^`]+\.md)`/g)].map((match) => match[1]).sort();
      const expectedLeaves = [...domain.leaves.map((leaf) => leaf.path), ...(domain.referenceDocuments ?? [])].sort();
      if (JSON.stringify(declaredLeaves) !== JSON.stringify(expectedLeaves)) valid = false;
    }
  }

  if (!valid) {
    failures.push(`${relative}: missing canonical domain contract`);
  }
}

function boundaryRegistry(registry) {
  return registry.map((domain) => ({
    ...domain,
    leaves: domain.leaves.map((leaf) => [leaf.path, leaf.sourcePath]),
  }));
}

const schemaEnums = [
  ["consumer-reference/agent-native/v2/schema/admission-policy.schema.json", (schema) => schema.properties.allowed_materials.items.properties.domain.enum],
  ["consumer-reference/agent-native/v2/schema/material-record.schema.json", (schema) => schema.properties.domain.enum],
];
const scriptRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// JSON schemas cannot import the id list, and every id needs validator details: compare both.
function checkDomainSource() {
  for (const id of new Set([...DOMAIN_IDS, ...Object.keys(domainDetails)])) {
    if (!DOMAIN_IDS.includes(id) || !Object.hasOwn(domainDetails, id)) failures.push(`validate-domains.mjs: domain ${id} differs from domains.mjs`);
  }
  const expected = JSON.stringify([...DOMAIN_IDS, "shared"].sort());
  for (const [relative, enumOf] of schemaEnums) {
    const actual = enumOf(JSON.parse(fs.readFileSync(path.join(scriptRoot, relative), "utf8")));
    if (JSON.stringify([...actual].sort()) !== expected) failures.push(`${relative}: domain enum differs from domains.mjs`);
  }
}

export function validateDomains({ root: nextRoot = process.cwd(), domains: nextDomains = canonicalDomains } = {}) {
  const previousRoot = root;
  const previousDomains = domains;
  const previousFailures = failures;
  root = nextRoot;
  domains = nextDomains;
  failures = [];
  const { checkDomainLifecycleBoundary, checkIndex, checkLeaf, checkReferenceDocuments, checkPromotionBoundary } = createDomainValidationChecks({
    domains,
    failures,
    read,
    referenceDocuments,
    repository,
    revision,
    revisionPattern,
    requiredLeafSections,
    sourceOverrides,
  });
  checkDomainSource();
  checkManifest();
  read("quality/claim-records/stylegallery-multidomain-scope.md");
  requireRootRoutes();
  requireCrossDomainConsistency();
  const titles = new Set();
  let checkedLeaves = 0;
  for (const domain of domains) {
    checkIndex(domain);
    for (const leaf of domain.leaves) {
      checkedLeaves += 1;
      checkLeaf(domain, leaf, titles);
    }
  }
  failures.push(...collectDomainBoundaryFailures(root, boundaryRegistry(domains)));
  checkReferenceDocuments();
  checkDomainLifecycleBoundary();
  checkPromotionBoundary();

  const result = { ok: failures.length === 0, checkedDomains: domains.length, checkedLeaves, failures: [...new Set(failures)] };
  root = previousRoot;
  domains = previousDomains;
  failures = previousFailures;
  return result;
}

const isMainModule = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isMainModule) {
  const result = validateDomains();
  if (process.argv.includes("--json")) console.log(JSON.stringify(result, null, 2));
  else if (result.ok) console.log(`ok: ${result.checkedDomains} domains, ${result.checkedLeaves} governed leaves`);
  else console.error(result.failures.join("\n"));
  process.exitCode = result.ok ? 0 : 1;
}
