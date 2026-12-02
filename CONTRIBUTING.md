---
type: Contributor Guide
title: Contributing To StyleGallery
description: Authoring policies, pattern contract, verification matrix, and local checks for StyleGallery contributions.
---

[Back to README](README.md) · Next: [Governance, Lifecycle, And Docs-As-Code](GOVERNANCE.md)

# Contributing To StyleGallery

Read this before you add or change a pattern, recipe, domain document, generator, or validator. Ownership, lifecycle, and generated-file rules are in [Governance, Lifecycle, And Docs-As-Code](GOVERNANCE.md); the domain that owns a change is named in [StyleGallery Domains](DOMAINS.md).

## Local Checks

CI runs the same commands from [`.github/workflows/validate.yml`](.github/workflows/validate.yml). The ones most changes touch:

```sh
bun install --frozen-lockfile --ignore-scripts
node scripts/generate-patterns.mjs                       # regenerate pattern docs and CATALOG.md from scripts/pattern-data.mjs
node scripts/agent-native/v2/generate-material-registry.mjs
bun run generate:search-embeddings                       # after editing any admitted Markdown document
node scripts/validate-links.mjs --json
node scripts/validate-ia.mjs --json
node scripts/validate-okf.mjs --json
node scripts/validate-patterns.mjs --min-count 46 --json
```

Releases are described in [Releasing](docs/releasing.md).

## Link Policy

- Navigation links move a reader to the next decision point in the repository. Root hubs, indexes, parent links, and next-step links are navigation links.
- Citation links identify source lineage or evidence boundaries. They support a claim but should not be the only way to continue a task.
- Dependency links identify generated, validation, or composition relationships. They explain what must stay in sync, such as `scripts/pattern-data.mjs`, generated pattern files, catalog entries, and validator fixtures.

## Layout Domain Principles

Layout patterns solve one primary spatial problem with semantic structure, robust plain HTML/CSS, explicit constraints, named scroll ownership, and no decorative debt. The detailed principles live in the [Layout domain contract](layout/index.md#layout-domain-principles).

## CSS Authoring Policy

Reusable Layout CSS favors low specificity, intrinsic sizing, logical properties, and responsiveness at the correct container or viewport boundary. See the [detailed CSS authoring policy](layout/index.md#css-authoring-policy).

## Class Naming Policy

Layout class names describe stable spatial responsibilities and relationships rather than appearance or DOM depth. See the [detailed class naming policy](layout/index.md#class-naming-policy).

## Value And Token Policy

Tokens represent stable shared design intent; browser and context mechanics remain explicit CSS values. See the [detailed value and token policy](layout/index.md#value-and-token-policy).

## Pattern Contract

Every pattern documents its primary problem, structure, constraints, scroll ownership, accessibility, fallbacks, composition, and failure boundaries. See the [detailed pattern contract](layout/index.md#pattern-contract), and use the generated [Pattern Categories](patterns/index.md) as the category inventory.

## Verification Matrix

Pattern verification covers the relevant viewport, container, content, direction, writing-mode, interaction, overflow, focus, and sticky/scroll cases. See the [detailed verification matrix](layout/index.md#verification-matrix).
