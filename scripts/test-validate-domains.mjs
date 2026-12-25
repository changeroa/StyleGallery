#!/usr/bin/env node

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const validator = path.join(root, "scripts", "validate-domains.mjs");
const revision = "220e8607c90b17337d210125777b7b695f26c221";
const repository = "https://github.com/emilkowalski/skills";
const vocabularyDomainList = "Use for: Layout, Motion, Design Engineering, Platform Guides, Design Terminology, Expression, UI Verification, root routing, and `domain` frontmatter on governed leaves.";
const qualityDomainList = "`quality/` is shared StyleGallery infrastructure for deciding whether Layout, Motion, Design Engineering, Platform Guides, Design Terminology, Expression, and UI Verification claims are admissible.";
const readmeConsumerReferenceBoundary = "without owning profiles, visual values, components, or an eighth domain";
const qualityConsumerReferenceBoundary = "without classifying it as an eighth domain";
const executableEvidenceDomainCoverage = "Seven governed domains and their declared leaves are reachable and attributed.";

function indexPage(title, links) {
  return [
    `# ${title}`,
    "",
    "## Scope Boundary",
    "",
    "In scope: governed guidance for this domain.",
    "Out of scope: reusable Layout pattern CSS and universal authority.",
    "",
    "## Documents",
    "",
    ...links.map(([label, target]) => `- [${label}](${target})`),
    "",
    "## IA Navigation",
    "",
    "Parent: [StyleGallery](../index.md).",
    "Next: [Domains](../DOMAINS.md).",
    "",
  ].join("\n");
}

function leafPage({ title, domain, sourcePath, parent, next, lifecycle = "experimental", body = "", provenanceKind, forgedSourceFields = false, omitSourceFields = false }) {
  const frontmatter = [
    "---",
    "type: Domain Guide",
    `title: ${title}`,
    `description: Bounded ${title} guidance.`,
    `domain: ${domain}`,
    `lifecycle: ${lifecycle}`,
  ];
  if (provenanceKind) frontmatter.push(`provenance_kind: ${provenanceKind}`);
  if ((sourcePath && !provenanceKind && !omitSourceFields) || forgedSourceFields) {
    frontmatter.push(`source_repository: ${repository}`, `source_path: ${sourcePath}`, `source_revision: ${revision}`);
  }
  const attribution = provenanceKind === "local"
    ? ["- Local StyleGallery method; no upstream attribution."]
    : sourcePath ? [
      `- Upstream inspiration: ${repository}/blob/${revision}/${sourcePath}`,
      `- Snapshot: \`${revision}\``,
      "- Reuse form: independent method rewrite.",
    ] : ["- Reuse form: locally authored method."];
  return [
    ...frontmatter,
    "---",
    "",
    `# ${title}`,
    "",
    "## Repository Boundary",
    "",
    "This page is an independent method rewrite, not universal policy.",
    "",
    "## Reusable Method",
    "",
    "Use observable evidence and preserve ambiguity.",
    "",
    "## Opinionated Guidance",
    "",
    "Treat practitioner preferences as hypotheses.",
    "",
    "## Platform-Specific Guidance",
    "",
    "Label platform examples explicitly.",
    "",
    "## Unsupported Absolutes",
    "",
    "Do not promote categorical performance or accessibility claims.",
    "",
    "## Verification Contract",
    "",
    "Verify the claim on its actual surface.",
    body,
    "",
    "## Source, License, And Attribution",
    "",
    ...attribution,
    "",
    "## IA Navigation",
    "",
    `Parent: [Domain](${parent}).`,
    `Next: [Next](${next}).`,
    "",
  ].join("\n");
}

const localLeafPath = "design-engineering/consumer-migration-readiness.md";
const localLeafRegistry = (canonicalDomains) => {
  const registry = structuredClone(canonicalDomains);
  const designEngineering = registry.find((domain) => domain.slug === "design-engineering");
  if (!designEngineering.leaves.some((leaf) => leaf.path === localLeafPath)) designEngineering.leaves.push({ path: localLeafPath, provenance: "local" });
  return registry;
};

const localLeaf = leafPage({
  title: "Consumer Migration Readiness",
  domain: "design-engineering",
  parent: "index.md",
  next: "../platform-guides/index.md",
  provenanceKind: "local",
  sourcePath: "unused/local-source.md",
});

const baseFiles = {
  "README.md": `# StyleGallery\n\nConsumer Reference is shared non-domain infrastructure ${readmeConsumerReferenceBoundary}.\n\n- [Layout](layout/index.md)\n- [Motion](motion/index.md)\n- [Design Engineering](design-engineering/index.md)\n- [Platform Guides](platform-guides/index.md)\n- [Design Terminology](design-terminology/index.md)\n- [Expression](expression/index.md)\n- [UI Verification](ui-verification/index.md)\n`,
  "index.md": "# StyleGallery\n\n- [Layout](layout/index.md)\n- [Motion](motion/index.md)\n- [Design Engineering](design-engineering/index.md)\n- [Platform Guides](platform-guides/index.md)\n- [Design Terminology](design-terminology/index.md)\n- [Expression](expression/index.md)\n- [UI Verification](ui-verification/index.md)\n",
  "DOMAINS.md": [
    "# StyleGallery Domains",
    "",
    "## Domain Contract",
    "",
    "| Domain | Hub | Lifecycle |",
    "| --- | --- | --- |",
    "| Layout | [Layout](layout/index.md) | `stable` and `generated` |",
    "| Motion | [Motion](motion/index.md) | `experimental` |",
    "| Design Engineering | [Design Engineering](design-engineering/index.md) | `experimental` |",
    "| Platform Guides | [Platform Guides](platform-guides/index.md) | `experimental` |",
    "| Design Terminology | [Design Terminology](design-terminology/index.md) | `experimental` |",
    "| Expression | [Expression](expression/index.md) | `experimental` |",
    "| UI Verification | [UI Verification](ui-verification/index.md) | `experimental` |",
    "",
    "## Page Manifest",
    "",
    "| Domain | Manual hub | Governed leaves |",
    "| --- | --- | --- |",
    "| Layout | `layout/index.md` | Existing Layout corpus. |",
    "| Motion | `motion/index.md` | `motion/vocabulary.md`, `motion/review-workflow.md`, `motion/practice-reference.md` |",
    "| Design Engineering | `design-engineering/index.md` | `design-engineering/interface-craft.md`, `design-engineering/consumer-migration-readiness.md`, `design-engineering/reference-profiles/index.md`, `design-engineering/reference-profiles/governed-local/index.md`, `design-engineering/reference-profiles/external-adaptation/index.md` |",
    "| Platform Guides | `platform-guides/index.md` | `platform-guides/apple-interaction.md` |",
    "| Design Terminology | `design-terminology/index.md` | `design-terminology/source-kinds.md`, `design-terminology/source-vocabularies.md`, `design-terminology/concept-families.md`, `design-terminology/relation-types.md`, `design-terminology/conflict-cases.md` |",
    "| Expression | `expression/index.md` | `expression/direction-brief.md` |",
    "| UI Verification | `ui-verification/index.md` | `ui-verification/state-design.md` |",
    "",
    `Source snapshot \`${revision}\`.`,
    "",
    "## Shared Non-Domain Infrastructure",
    "",
    "[Consumer Reference](consumer-reference/index.md) is shared infrastructure outside the seven-domain contract and cannot add an eighth domain row.",
    "",
    "## Lifecycle And Staleness",
    "",
    "Domain lifecycle changes are repository-owner decisions when machine-checkable contracts have relevant validator coverage.",
    "User studies, reader tasks, adoption counts, and attestations are neither required nor sufficient for a domain lifecycle change.",
    "",
    "### Consumer Reference Promotion",
    "",
    "This separate contract governs consumer-reference invariant sharing only; it does not govern domain or page lifecycle.",
    "The gateway applies only to consumer-local → shared-experimental invariant eligibility.",
    "Editorial and terminal are related examples in one fixture set.",
    "Shared stable has no numeric adoption threshold.",
    "Normative correctness may waive adoption count only.",
    "A stable contract is never silently relabeled experimental.",
    "Promotion records are JSON-only and examples have zero adopter attestations.",
    "",
  ].join("\n"),
  "layout/index.md": indexPage("Layout", [["Catalog", "../CATALOG.md"]]),
  "motion/index.md": indexPage("Motion", [["Motion Vocabulary", "vocabulary.md"], ["Motion Review Workflow", "review-workflow.md"], ["Motion Practice Reference", "practice-reference.md"]]),
  "motion/vocabulary.md": leafPage({ title: "Motion Vocabulary", domain: "motion", sourcePath: "skills/animation-vocabulary/SKILL.md", parent: "index.md", next: "review-workflow.md" }),
  "motion/review-workflow.md": leafPage({ title: "Motion Review Workflow", domain: "motion", sourcePath: "skills/review-animations/SKILL.md", parent: "index.md", next: "practice-reference.md" }),
  "motion/practice-reference.md": leafPage({ title: "Motion Practice Reference", domain: "motion", sourcePath: "skills/review-animations/STANDARDS.md", parent: "index.md", next: "../design-engineering/index.md" }),
  "design-engineering/index.md": indexPage("Design Engineering", [["Interface Craft", "interface-craft.md"], ["Consumer Migration Readiness", "consumer-migration-readiness.md"], ["Reference Profiles", "reference-profiles/index.md"]]),
  "design-engineering/interface-craft.md": leafPage({ title: "Interface Craft", domain: "design-engineering", sourcePath: "skills/emil-design-eng/SKILL.md", parent: "index.md", next: "../platform-guides/index.md" }),
  [localLeafPath]: localLeaf,
  "design-engineering/reference-profiles/index.md": "# Reference Profiles\n\nDomain classification: design-engineering.\n\n- [Governed Local Profiles](governed-local/index.md)\n\nParent: [Design Engineering](../index.md).\nNext: [External adaptation](external-adaptation/index.md).\n",
  "design-engineering/reference-profiles/governed-local/index.md": "# Governed Local Profiles\n\nParent: [Reference Profiles](../index.md).\nNext: [External adaptation](../external-adaptation/index.md).\n",
  "design-engineering/reference-profiles/external-adaptation/index.md": "# External Adaptation\n\nSynthetic validator coverage only; no durable adopter record.\n\nParent: [Reference Profiles](../index.md).\nNext: [Platform Guides](../../../platform-guides/index.md).\n",
  "platform-guides/index.md": indexPage("Platform Guides", [["Apple Interaction", "apple-interaction.md"]]),
  "platform-guides/apple-interaction.md": leafPage({ title: "Apple Interaction", domain: "platform-guides", sourcePath: "skills/apple-design/SKILL.md", parent: "index.md", next: "../layout/index.md" }),
  "design-terminology/index.md": indexPage("Design Terminology", [["Design Source Kinds", "source-kinds.md"], ["Design Source Vocabularies", "source-vocabularies.md"], ["Design Concept Families", "concept-families.md"], ["Design Term Relations", "relation-types.md"], ["Cross-System Term Cases", "conflict-cases.md"]]),
  "design-terminology/source-kinds.md": leafPage({ title: "Design Source Kinds", domain: "design-terminology", parent: "index.md", next: "source-vocabularies.md" }),
  "design-terminology/source-vocabularies.md": leafPage({ title: "Design Source Vocabularies", domain: "design-terminology", parent: "index.md", next: "concept-families.md" }),
  "design-terminology/concept-families.md": leafPage({ title: "Design Concept Families", domain: "design-terminology", parent: "index.md", next: "relation-types.md" }),
  "design-terminology/relation-types.md": leafPage({ title: "Design Term Relations", domain: "design-terminology", parent: "index.md", next: "conflict-cases.md" }),
  "design-terminology/conflict-cases.md": leafPage({ title: "Cross-System Term Cases", domain: "design-terminology", parent: "index.md", next: "../layout/index.md" }),
  "expression/index.md": indexPage("Expression", [["Expression Direction Brief", "direction-brief.md"]]),
  "expression/direction-brief.md": leafPage({ title: "Expression Direction Brief", domain: "expression", parent: "index.md", next: "brand-studies.md", provenanceKind: "local" }),
  "ui-verification/index.md": indexPage("UI Verification", [["UI State Guidance And Next Actions", "state-design.md"]]),
  "ui-verification/state-design.md": leafPage({ title: "UI State Guidance And Next Actions", domain: "ui-verification", parent: "index.md", next: "state-design-cases.md", provenanceKind: "local" }),
  "quality/claim-records/stylegallery-multidomain-scope.md": "# Scope Decision\n\nStyleGallery supersedes the layout-only repository identity.\n",
  "guides/vocabulary.md": `# Controlled Vocabulary\n\n- Canonical: \`domain\`\n  - ${vocabularyDomainList}\n`,
  "quality/index.md": `# Quality Gates\n\n${qualityDomainList}\n\nThe handoff reaches the shared contract ${qualityConsumerReferenceBoundary}.\n`,
  "quality/evidence/executable-evidence.md": `# Executable Evidence Coverage\n\n${executableEvidenceDomainCoverage}\n`,
  "CATALOG.md": "# Catalog\n",
};

const additionalLocalLeaves = {
  "motion": [
    ["accessible-motion.md", "Accessible Motion And Equivalent Feedback"],
    ["interruption-and-retargeting.md", "Interruption And Retargeting"],
    ["rendering-and-performance.md", "Motion Rendering And Performance"],
    [
      "decision-tree.md",
      "Motion Decision Tree"
    ],
    [
      "motion-brief.md",
      "Motion Brief"
    ],
    [
      "interaction-recipes.md",
      "Motion Interaction Recipes"
    ],
    [
      "observed-choreography.md",
      "Observed Choreography Transcription"
    ],
    ["techniques/scroll-choreography.md", "Scroll Choreography Technique"],
    ["techniques/kinetic-type.md", "Kinetic Type Technique"]
  ],
  "design-engineering": [
    ["evidence-patterns/autocomplete.md", "Autocomplete Acceptance"],
    ["evidence-patterns/bottom-navigation.md", "Bottom Navigation Destinations"],
    ["evidence-patterns/breadcrumbs.md", "Breadcrumb Hierarchy"],
    ["evidence-patterns/dark-mode-contrast.md", "Dark Mode Contrast"],
    ["evidence-patterns/data-tables.md", "Data Table Interaction"],
    ["evidence-patterns/empty-states.md", "Empty States And No Results"],
    ["evidence-patterns/error-recovery.md", "Error Messages And Recovery Summaries"],
    ["evidence-patterns/faceted-filters.md", "Faceted Filter Selection"],
    ["evidence-patterns/form-labels.md", "Persistent Form Labels"],
    ["evidence-patterns/inline-validation.md", "Inline Validation Timing"],
    ["evidence-patterns/input-masks.md", "Localized Input Masks"],
    ["evidence-patterns/tabs-and-segmented-controls.md", "Tabs And Segmented Controls"],
    ["native-interaction-contracts.md", "Native Interaction Contracts"],
    ["text-input-and-internationalization.md", "Text Input And Internationalization"],
    ["loading-and-feedback.md", "Loading, Progress, And Feedback"],
    [
      "decision-tree.md",
      "Design Engineering Decision Tree"
    ],
    [
      "component-contract.md",
      "Component Contract"
    ],
    [
      "worked-examples.md",
      "Design Engineering Worked Examples"
    ]
  ],
  "platform-guides": [
    ["adaptive-navigation.md", "Adaptive Navigation Across Platforms"],
    ["preferences-and-accessibility.md", "Preferences And Accessibility Across Platforms"],
    ["input-and-focus.md", "Input And Focus Across Platforms"],
    ["hig-universal-principles.md", "Apple HIG Universal Principles Extraction"],
    [
      "adaptation-workflow.md",
      "Platform Adaptation Workflow"
    ],
    [
      "android-interaction.md",
      "Android Interaction As A Comparative Reference"
    ],
    [
      "windows-interaction.md",
      "Windows Interaction As A Comparative Reference"
    ],
    [
      "compatibility-matrix.md",
      "Platform Compatibility Matrix"
    ]
  ],
  "design-terminology": [
    ["token-semantics.md", "Token Semantics And Resolution"],
    ["interaction-semantics.md", "Dialog And Popover Semantics"],
    ["typography-semantics.md", "Typography Roles, Styles, And Representations"],
    [
      "comparison-workflow.md",
      "Design Term Comparison Workflow"
    ]
  ],
  "expression": [
    ["brand-studies.md", "Brand Studies"],
    ["directions/nocturne-editorial.md", "Nocturne Editorial Direction"],
    ["directions/warm-print.md", "Warm Print Direction"],
    ["techniques/gradient-atmosphere.md", "Gradient Atmosphere"],
    ["techniques/grain-and-texture.md", "Grain And Texture"],
    ["techniques/webgl-hero.md", "WebGL Hero Field"],
    ["directions/fintech-clarity.md", "Fintech Clarity Direction"],
    ["directions/hardware-catalogue.md", "Hardware Catalogue Direction"],
    ["directions/developer-tool.md", "Developer Tool Direction"],
    ["directions/korean-service.md", "Korean Service Direction"],
    ["techniques/drawn-products.md", "Drawn Products"],
    ["techniques/live-product-demos.md", "Live Product Demos"],
    ["techniques/canvas-3d.md", "Canvas 3D Without WebGL"],
    ["study-atlas.md", "Study Atlas"],
    ["measured-benchmarks.md", "Measured Expression Benchmarks"],
    ["techniques/image-weight.md", "Image Weight"],
    ["techniques/display-type-calibration.md", "Display Type Calibration"],
    ["techniques/surface-detail.md", "Masks, Clips, And Hairlines"],
    ["anti-patterns.md", "AI-Slop UI Anti-Patterns"]
  ],
  "ui-verification": [
    ["state-design-cases.md", "UI State Regression Cases"],
    ["client-runtime-review.md", "Client Runtime Defect Review"],
    ["behavior-flow-tests.md", "Behavior Flow Test Design"],
    ["browser-evidence.md", "Browser Evidence And Verdicts"],
    ["transition-stability.md", "Transition Stability Conditions"],
    ["transition-stability-tests.md", "Transition Stability Test Methods"],
    ["exploratory-qa.md", "Exploratory UX QA And HAR Reports"],
    ["usability-review.md", "Krug Usability Review"],
    ["usability-user-testing.md", "Moderated Usability Testing"],
    ["sources.md", "UI Verification Sources And Scope"]
  ]
};

additionalLocalLeaves["design-engineering"].push(...[
  [
    "design-decision-sequence.md",
    "Design Decision Sequence"
  ],
  [
    "design-system-generation/specimen-brief.md",
    "Specimen Brief"
  ],
  [
    "design-system-generation/specimen-prompt.md",
    "Specimen Sheet Prompt"
  ],
  [
    "design-system-generation/specimen-selection.md",
    "Specimen Selection"
  ],
  [
    "design-system-generation/value-normalization.md",
    "Value Normalization"
  ],
  [
    "design-system-generation/reference-reuse.md",
    "Reference Reuse"
  ],
  [
    "state-management/decision-tree.md",
    "State Management Decision Tree"
  ],
  [
    "state-management/patterns/derived-state.md",
    "Derived State From Authoritative Inputs"
  ],
  [
    "state-management/patterns/draft-and-baseline.md",
    "Draft And Persisted Baseline"
  ],
  [
    "state-management/patterns/id-selection.md",
    "Selection By Stable Identity"
  ],
  [
    "state-management/patterns/identity-reset.md",
    "Identity Boundary And Reset"
  ],
  [
    "state-management/patterns/latest-request-wins.md",
    "Latest Request Wins"
  ],
  [
    "state-management/patterns/optimistic-overlay.md",
    "Optimistic Overlay And Recovery"
  ],
  [
    "state-management/patterns/single-flight.md",
    "Single Flight And Duplicate Submission"
  ],
  [
    "state-management/patterns/single-owner.md",
    "Single Owner And Controlled Inputs"
  ],
  [
    "state-management/patterns/submitted-snapshot.md",
    "Submitted Snapshot And Save Acknowledgement"
  ],
  [
    "state-management/patterns/unsaved-navigation.md",
    "Unsaved Changes And Navigation"
  ],
  [
    "state-management/patterns/url-state.md",
    "URL State And History"
  ],
  [
    "state-management/patterns/versioned-restore.md",
    "Versioned And Scoped State Restore"
  ],
  [
    "state-management/recipes/delete-undo.md",
    "Deletion And Supported Undo"
  ],
  [
    "state-management/recipes/multi-step-form.md",
    "Multi-Step Form With Retained Draft"
  ],
  [
    "state-management/recipes/search-detail.md",
    "Search Filters And Detail Selection"
  ],
  [
    "state-management/recipes/settings-save.md",
    "Settings With Explicit Save"
  ],
  [
    "state-management/state-brief.md",
    "State Management Brief"
  ],
  [
    "state-management/verification.md",
    "State Management Verification Matrix"
  ]
]);

for (const [domain, leaves] of Object.entries(additionalLocalLeaves)) {
  for (const [name, title] of leaves) {
    baseFiles[`${domain}/${name}`] = leafPage({ title, domain, parent: "index.md", next: "../DOMAINS.md", provenanceKind: "local" });
    baseFiles[`${domain}/index.md`] += `\n- [${title}](${name})\n`;
  }
  baseFiles["DOMAINS.md"] = baseFiles["DOMAINS.md"].split("\n").map((line) => line.includes(`| \`${domain}/index.md\` |`)
    ? `${line.slice(0, -2)}, ${leaves.map(([name]) => `\`${domain}/${name}\``).join(", ")} |` : line).join("\n");
}

for (const [relative, sourcePath] of [
  ["expression/anti-patterns.md", "skills/taste-skill/references/tells.md"],
  ["motion/usability-anti-patterns.md", "skills/taste-skill/references/motion.md"],
]) {
  const domain = relative.split("/")[0];
  const name = relative.slice(domain.length + 1);
  const existing = baseFiles[relative];
  baseFiles[relative] = leafPage({ title: name, domain, sourcePath, parent: "index.md", next: "../DOMAINS.md" })
    .replaceAll(repository, "leonxlnx/taste-skill")
    .replaceAll(revision, "b9ca2fd8047f4c72d7da90ebc1c1203e57c72cd2");
  if (!existing) {
    baseFiles[`${domain}/index.md`] += `\n- [${name}](${name})\n`;
    baseFiles["DOMAINS.md"] = baseFiles["DOMAINS.md"].split("\n").map((line) => line.includes(`| \`${domain}/index.md\` |`)
      ? `${line.slice(0, -2)}, \`${relative}\` |` : line).join("\n");
  }
}

for (const route of ["design-system-generation/index.md", "state-management/index.md", "state-management/recipes/index.md", "evidence-patterns/index.md"]) {
  baseFiles[`design-engineering/${route}`] = indexPage("State navigation", [["Design Engineering", "../index.md"]]);
  baseFiles["design-engineering/index.md"] += `\n- [State navigation](${route})\n`;
  baseFiles["DOMAINS.md"] = baseFiles["DOMAINS.md"].split("\n").map((line) => line.includes("| `design-engineering/index.md` |")
    ? `${line.slice(0, -2)}, \`design-engineering/${route}\` |` : line).join("\n");
}

const cases = [
  { name: "empty_manifest", mutate: ["DOMAINS.md", baseFiles["DOMAINS.md"], "# Empty manifest\n"], expect: "DOMAINS.md: missing canonical domain contract" },
  { name: "manifest_extra_domain", mutate: ["DOMAINS.md", "| Platform Guides | [Platform Guides](platform-guides/index.md) | `experimental` |", "| Platform Guides | [Platform Guides](platform-guides/index.md) | `experimental` |\n| Other | [Other](other/index.md) | `experimental` |"], expect: "DOMAINS.md: missing canonical domain contract" },
  { name: "consumer_reference_sixth_domain", mutate: ["DOMAINS.md", "| Platform Guides | [Platform Guides](platform-guides/index.md) | `experimental` |", "| Platform Guides | [Platform Guides](platform-guides/index.md) | `experimental` |\n| Consumer Reference | [Consumer Reference](consumer-reference/index.md) | `stable` |"], expect: "DOMAINS.md: missing canonical domain contract" },
  { name: "consumer_reference_wrong_domain_count", mutate: ["DOMAINS.md", "seven-domain contract", "six-domain contract"], expect: "DOMAINS.md: missing canonical domain contract" },
  { name: "domain_lifecycle_reader_gate", mutate: ["DOMAINS.md", "User studies, reader tasks, adoption counts, and attestations are neither required nor sufficient for a domain lifecycle change.", "User studies and reader tasks are required for a domain lifecycle change."], expect: "DOMAINS.md: missing lifecycle boundary User studies, reader tasks, adoption counts, and attestations are neither required nor sufficient for a domain lifecycle change." },
  { name: "consumer_promotion_claims_domain_lifecycle", mutate: ["DOMAINS.md", "does not govern domain or page lifecycle", "also governs domain and page lifecycle"], expect: "DOMAINS.md: missing promotion boundary does not govern domain or page lifecycle" },
  { name: "promotion_stable_by_count", mutate: ["DOMAINS.md", "Shared stable has no numeric adoption threshold.", "Shared stable uses a numeric adoption threshold."], expect: "DOMAINS.md: missing promotion boundary Shared stable has no numeric adoption threshold" },
  { name: "promotion_related_as_independent", mutate: ["DOMAINS.md", "Editorial and terminal are related examples in one fixture set.", "Editorial and terminal are independent consumers."], expect: "DOMAINS.md: missing promotion boundary Editorial and terminal are related examples in one fixture set" },
  { name: "promotion_yaml_route", mutate: ["DOMAINS.md", "Promotion records are JSON-only", "Promotion records may use YAML"], expect: "DOMAINS.md: missing promotion boundary Promotion records are JSON-only" },
  { name: "reference_profiles_fifth_domain", mutate: ["design-engineering/reference-profiles/index.md", "Domain classification: design-engineering.", "Domain classification: reference-profiles."], expect: "design-engineering/reference-profiles/index.md: reference profiles must remain in the Design Engineering domain" },
  { name: "manifest_extra_leaf", mutate: ["DOMAINS.md", "`motion/vocabulary.md`,", "`motion/vocabulary.md`, `motion/ghost.md`,"], expect: "DOMAINS.md: missing canonical domain contract" },
  { name: "manifest_wrong_lifecycle", mutate: ["DOMAINS.md", "| Motion | [Motion](motion/index.md) | `experimental` |", "| Motion | [Motion](motion/index.md) | `stable` |"], expect: "DOMAINS.md: missing canonical domain contract" },
  { name: "missing_domain_index", omit: ["design-engineering/index.md"], expect: "design-engineering/index.md: missing file" },
  { name: "missing_domain_leaf", omit: ["motion/vocabulary.md"], expect: "motion/vocabulary.md: missing file" },
  { name: "manifest_missing_expression_row", mutate: ["DOMAINS.md", "| Expression | [Expression](expression/index.md) | `experimental` |\n", ""], expect: "DOMAINS.md: missing canonical domain contract" },
  { name: "missing_expression_hub", omit: ["expression/index.md"], expect: "expression/index.md: missing file" },
  { name: "missing_expression_leaf", omit: ["expression/techniques/webgl-hero.md"], expect: "expression/techniques/webgl-hero.md: missing file" },
  { name: "undeclared_expression_leaf", add: ["expression/directions/rogue.md", "# Rogue\n"], expect: "expression/directions/rogue.md: undeclared governed domain document" },
  { name: "expression_leaf_wrong_domain", mutate: ["expression/brand-studies.md", "domain: expression", "domain: platform-guides"], expect: "expression/brand-studies.md: domain platform-guides does not match expression" },
  { name: "unreachable_expression_domain", mutate: ["README.md", "- [Expression](expression/index.md)\n", ""], expect: "README.md: missing [Expression](expression/index.md)" },
  { name: "manifest_missing_ui_verification_row", mutate: ["DOMAINS.md", "| UI Verification | [UI Verification](ui-verification/index.md) | `experimental` |\n", ""], expect: "DOMAINS.md: missing canonical domain contract" },
  { name: "missing_ui_verification_hub", omit: ["ui-verification/index.md"], expect: "ui-verification/index.md: missing file" },
  { name: "missing_ui_verification_leaf", omit: ["ui-verification/browser-evidence.md"], expect: "ui-verification/browser-evidence.md: missing file" },
  { name: "undeclared_ui_verification_leaf", add: ["ui-verification/rogue.md", "# Rogue\n"], expect: "ui-verification/rogue.md: undeclared governed domain document" },
  { name: "ui_verification_leaf_wrong_domain", mutate: ["ui-verification/state-design.md", "domain: ui-verification", "domain: design-engineering"], expect: "ui-verification/state-design.md: domain design-engineering does not match ui-verification" },
  { name: "unreachable_ui_verification_domain", mutate: ["README.md", "- [UI Verification](ui-verification/index.md)\n", ""], expect: "README.md: missing [UI Verification](ui-verification/index.md)" },
  { name: "vocabulary_missing_ui_verification", mutate: ["guides/vocabulary.md", vocabularyDomainList, vocabularyDomainList.replace("UI Verification, ", "")], expect: "guides/vocabulary.md: missing canonical domain vocabulary list" },
  { name: "undeclared_motion_technique", add: ["motion/techniques/rogue.md", "# Rogue\n"], expect: "motion/techniques/rogue.md: undeclared governed domain document" },
  { name: "vocabulary_missing_expression", mutate: ["guides/vocabulary.md", vocabularyDomainList, vocabularyDomainList.replace("Expression, ", "")], expect: "guides/vocabulary.md: missing canonical domain vocabulary list" },
  { name: "missing_design_terminology_hub", omit: ["design-terminology/index.md"], expect: "design-terminology/index.md: missing file" },
  { name: "missing_design_terminology_leaf", omit: ["design-terminology/source-kinds.md"], expect: "design-terminology/source-kinds.md: missing file" },
  { name: "undeclared_domain_leaf", add: ["motion/rogue.md", "# Rogue\n"], expect: "motion/rogue.md: undeclared governed domain document" },
  {
    name: "local_leaf_success",
    registry: localLeafRegistry,
    expect: null,
  },
  {
    name: "local_leaf_missing_provenance",
    registry: localLeafRegistry,
    mutate: [localLeafPath, "provenance_kind: local\n", ""],
    expect: "design-engineering/consumer-migration-readiness.md: missing provenance_kind",
  },
  {
    name: "local_leaf_forged_source",
    registry: localLeafRegistry,
    add: [localLeafPath, leafPage({ title: "Consumer Migration Readiness", domain: "design-engineering", parent: "index.md", next: "../platform-guides/index.md", sourcePath: "unused/local-source.md", provenanceKind: "local", forgedSourceFields: true })],
    expect: "design-engineering/consumer-migration-readiness.md: local leaf must not declare source_repository",
  },
  { name: "undeclared_local_leaf", add: ["design-engineering/rogue-local.md", localLeaf.replace("title: Consumer Migration Readiness", "title: Rogue Local Method")], expect: "design-engineering/rogue-local.md: undeclared governed domain document" },
  { name: "undeclared_design_terminology_leaf", add: ["design-terminology/rogue.md", "# Rogue\n"], expect: "design-terminology/rogue.md: undeclared governed domain document" },
  { name: "unknown_domain", mutate: ["motion/vocabulary.md", "domain: motion", "domain: unknown"], expect: "motion/vocabulary.md: unknown domain unknown" },
  { name: "wrong_domain", mutate: ["motion/vocabulary.md", "domain: motion", "domain: platform-guides"], expect: "motion/vocabulary.md: domain platform-guides does not match motion" },
  { name: "missing_lifecycle", mutate: ["motion/vocabulary.md", "lifecycle: experimental\n", ""], expect: "motion/vocabulary.md: missing lifecycle" },
  { name: "short_revision", mutate: ["motion/vocabulary.md", revision, "220e860"], expect: "motion/vocabulary.md: source_revision must be a full 40-character lowercase Git SHA" },
  { name: "wrong_full_revision", mutate: ["motion/vocabulary.md", revision, "0000000000000000000000000000000000000000"], expect: "motion/vocabulary.md: unexpected source_revision 0000000000000000000000000000000000000000" },
  { name: "wrong_source_path", mutate: ["motion/vocabulary.md", "skills/animation-vocabulary/SKILL.md", "skills/apple-design/SKILL.md"], expect: "motion/vocabulary.md: unexpected source_path skills/apple-design/SKILL.md" },
  { name: "missing_scope", mutate: ["motion/index.md", "## Scope Boundary", "## Boundary"], expect: "motion/index.md: missing Scope Boundary section" },
  { name: "scope_only_in_fence", mutate: ["motion/index.md", "## Scope Boundary", "## Boundary\n\n```md\n## Scope Boundary\nIn scope: fake\nOut of scope: fake\n```"], expect: "motion/index.md: missing Scope Boundary section" },
  { name: "scope_only_in_tilde_fence", mutate: ["motion/index.md", "## Scope Boundary", "## Boundary\n\n~~~md\n## Scope Boundary\nIn scope: fake\nOut of scope: fake\n~~~"], expect: "motion/index.md: missing Scope Boundary section" },
  { name: "missing_parent", mutate: ["motion/vocabulary.md", "Parent: [Domain](index.md).", ""], expect: "motion/vocabulary.md: missing Parent navigation link" },
  { name: "missing_next", mutate: ["motion/vocabulary.md", "Next: [Next](review-workflow.md).", ""], expect: "motion/vocabulary.md: missing Next navigation link" },
  { name: "duplicate_title", mutate: ["design-engineering/interface-craft.md", "title: Interface Craft", "title: Motion Vocabulary"], expect: "design-engineering/interface-craft.md: duplicate title Motion Vocabulary" },
  { name: "unreachable_domain", mutate: ["README.md", "- [Motion](motion/index.md)\n", ""], expect: "README.md: missing [Motion](motion/index.md)" },
  { name: "route_only_in_fence", mutate: ["README.md", "- [Motion](motion/index.md)\n", "```md\n- [Motion](motion/index.md)\n```\n"], expect: "README.md: missing [Motion](motion/index.md)" },
  { name: "route_only_in_backtick_fence_with_tilde_info", mutate: ["README.md", "- [Motion](motion/index.md)\n", "```md~example\n- [Motion](motion/index.md)\n```\n"], expect: "README.md: missing [Motion](motion/index.md)" },
  { name: "route_only_in_tilde_fence_with_backtick_info", mutate: ["README.md", "- [Motion](motion/index.md)\n", "~~~md`example\n- [Motion](motion/index.md)\n~~~\n"], expect: "README.md: missing [Motion](motion/index.md)" },
  { name: "platform_route_only_in_html_comment", mutate: ["README.md", "- [Platform Guides](platform-guides/index.md)\n", "<!-- - [Platform Guides](platform-guides/index.md) -->\n"], expect: "README.md: missing [Platform Guides](platform-guides/index.md)" },
  { name: "required_section_only_in_html_comment", mutate: ["motion/vocabulary.md", "## Verification Contract", "<!--\n## Verification Contract\n-->"], expect: "motion/vocabulary.md: missing Verification Contract section" },
  { name: "blank_forbidden_source_key", mutate: ["design-terminology/source-kinds.md", "lifecycle: experimental\n---", "lifecycle: experimental\nsource_repository:\n---"], expect: "design-terminology/source-kinds.md: locally authored leaf must omit source_repository" },
  { name: "omo_dependency", mutate: ["motion/vocabulary.md", "Verify the claim on its actual surface.", "Verify with [draft](../.omo/research.md)."], expect: "motion/vocabulary.md: tracked document must not depend on .omo" },
  { name: "omo_directory_dependency", mutate: ["motion/vocabulary.md", "Verify the claim on its actual surface.", "Verify with [draft](../.omo)."], expect: "motion/vocabulary.md: tracked document must not depend on .omo" },
  { name: "omo_reference_dependency", mutate: ["motion/vocabulary.md", "Verify the claim on its actual surface.", "Verify with [draft][work].\n\n[work]: ../.omo/research.md"], expect: "motion/vocabulary.md: tracked document must not depend on .omo" },
  { name: "canonical_while_experimental", mutate: ["motion/vocabulary.md", "Treat practitioner preferences as hypotheses.", "This is canonical universal policy."], expect: "motion/vocabulary.md: experimental document claims canonical authority" },
  { name: "vocabulary_missing_motion", mutate: ["guides/vocabulary.md", vocabularyDomainList, vocabularyDomainList.replace("Motion, ", "")], expect: "guides/vocabulary.md: missing canonical domain vocabulary list" },
  { name: "quality_missing_motion", mutate: ["quality/index.md", qualityDomainList, qualityDomainList.replace("Motion, ", "")], expect: "quality/index.md: missing canonical domain quality scope" },
  { name: "readme_stale_consumer_reference_ordinal", mutate: ["README.md", "eighth domain", "seventh domain"], expect: "README.md: missing canonical Consumer Reference boundary" },
  { name: "quality_stale_consumer_reference_ordinal", mutate: ["quality/index.md", "eighth domain", "seventh domain"], expect: "quality/index.md: missing canonical Consumer Reference boundary" },
  { name: "executable_evidence_stale_domain_count", mutate: ["quality/evidence/executable-evidence.md", "Seven governed domains", "Six governed domains"], expect: "quality/evidence/executable-evidence.md: missing canonical domain validator coverage" },
  { name: "success_path", expect: null },
];

function writeFixture(testCase) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `stylegallery-domains-${testCase.name}-`));
  const omitted = new Set(testCase.omit ?? []);
  const entries = { ...baseFiles };
  const mutations = testCase.mutations ?? (testCase.mutate ? [testCase.mutate] : []);
  for (const [relative, before, after] of mutations) entries[relative] = entries[relative].replace(before, after);
  if (testCase.add) {
    const additions = Array.isArray(testCase.add[0]) ? testCase.add : [testCase.add];
    for (const [relative, content] of additions) entries[relative] = content;
  }
  for (const [relative, content] of Object.entries(entries)) {
    if (omitted.has(relative)) continue;
    const target = path.join(dir, relative);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  }
  return dir;
}

let validatorModulePromise;
async function loadValidatorModule() {
  if (!validatorModulePromise) {
    validatorModulePromise = (async () => {
      const previousExitCode = process.exitCode;
      const originalLog = console.log;
      const originalError = console.error;
      console.log = () => {};
      console.error = () => {};
      try {
        return await import(pathToFileURL(validator).href);
      } catch {
        return null;
      } finally {
        console.log = originalLog;
        console.error = originalError;
        process.exitCode = previousExitCode;
      }
    })();
  }
  return validatorModulePromise;
}

async function runCase(testCase) {
  const dir = writeFixture(testCase);
  let output;
  if (testCase.registry) {
    const module = await loadValidatorModule();
    if (module?.validateDomains && module.canonicalDomains) {
      output = module.validateDomains({ root: dir, domains: testCase.registry(module.canonicalDomains) });
    } else {
      output = { ok: false, failures: ["validator does not expose a registry injection function"] };
    }
  } else {
    const result = spawnSync(process.execPath, [validator, "--json"], { cwd: dir, encoding: "utf8" });
    try {
      output = JSON.parse(result.stdout);
    } catch {
      output = { ok: false, failures: ["validator unavailable or returned non-JSON output"] };
    }
  }
  fs.rmSync(dir, { force: true, recursive: true });
  const passed = testCase.expect ? !output.ok && output.failures.includes(testCase.expect) : output.ok;
  return { name: testCase.name, ok: passed, expected: testCase.expect ?? "ok:true", actual: output };
}

const caseIndex = process.argv.indexOf("--case");
const requestedCase = caseIndex === -1 ? null : process.argv[caseIndex + 1];
const selectedCases = requestedCase ? cases.filter((testCase) => testCase.name === requestedCase) : cases;
if (requestedCase && selectedCases.length === 0) {
  console.error(`unknown case: ${requestedCase}`);
  process.exitCode = 1;
  process.exit();
}

// domains.mjs is the source of domain ids: a change on either side alone must fail a copy of the real repository.
function runSourceCase({ name, file, before, after, expect }) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `stylegallery-domains-${name}-`));
  fs.cpSync(root, dir, { recursive: true, filter: (source) => ![".git", "node_modules"].includes(path.basename(source)) });
  if (file) {
    const target = path.join(dir, file);
    fs.writeFileSync(target, fs.readFileSync(target, "utf8").replace(before, after));
  }
  const result = spawnSync(process.execPath, [path.join(dir, "scripts", "validate-domains.mjs"), "--json"], { cwd: dir, encoding: "utf8" });
  let output;
  try { output = JSON.parse(result.stdout); } catch { output = { ok: false, failures: [result.stderr] }; }
  fs.rmSync(dir, { force: true, recursive: true });
  const passed = expect ? !output.ok && output.failures.includes(expect) : output.ok;
  return { name, ok: passed, expected: expect ?? "ok:true", actual: output };
}

const admissionSchema = "consumer-reference/agent-native/v2/schema/admission-policy.schema.json";
const recordSchema = "consumer-reference/agent-native/v2/schema/material-record.schema.json";
const sourceCases = [
  { name: "source_copy_unchanged", expect: null },
  { name: "source_only_domain", file: "scripts/agent-native/v2/domains.mjs", before: '"ui-verification"', after: '"ui-verification", "invented"', expect: "validate-domains.mjs: domain invented differs from domains.mjs" },
  { name: "admission_schema_enum_drift", file: admissionSchema, before: '"expression", ', after: "", expect: `${admissionSchema}: domain enum differs from domains.mjs` },
  { name: "record_schema_enum_drift", file: recordSchema, before: '"expression"', after: '"invented"', expect: `${recordSchema}: domain enum differs from domains.mjs` },
];

const results = await Promise.all(selectedCases.map(runCase));
if (!requestedCase) results.push(...sourceCases.map(runSourceCase));
const report = { ok: results.every((result) => result.ok), results };
console.log(JSON.stringify(report, null, 2));
process.exitCode = report.ok ? 0 : 1;
