---
type: Domain Manifest
title: StyleGallery Domains
description: Canonical domain ownership, scope, lifecycle, page membership, and provenance policy.
---

[Back to README](README.md) · Previous: [Layout Pattern Catalog](CATALOG.md) · Next: [Layout](layout/index.md) and the other domain READMEs

# StyleGallery Domains

Primary role: domain manifest.

This manifest is the source of truth for top-level StyleGallery domains. A domain owns a coherent decision surface; a category is a domain-local browse placement and must not be used as a synonym for domain.

## Domain Contract

| Domain | Hub | Lifecycle | Owns | Does not own | Review owner |
| --- | --- | --- | --- | --- | --- |
| Layout | [Layout](layout/index.md) | `stable` and `generated` | Spatial patterns, recipes, planning, constraints, and scroll ownership. | Product motion, visual treatment, or platform imitation. | Pattern-data owner |
| Product Design | [Product Design](product-design/index.md) | `experimental` | Decisions about what users learn and do: information hierarchy, content, navigation, and flow and interaction. | Visual treatment, implementation, or verification verdicts. | Product Design domain owner |
| Visual Design | [Visual Design](visual-design/index.md) | `experimental` | Art-direction briefs, named directions with starting values, visual technique recipes, data presentation, and the unofficial brand-study policy for product pages. | Layout mechanics, motion timing and review, governed tokens or reference profiles, and any decorative value in reusable Layout pattern CSS. | Visual Design domain owner |
| Design Engineering | [Design Engineering](design-engineering/index.md) | `experimental` | Product-layer craft questions, state and component contracts, motion and feedback implementation, and evidence-bearing decisions. | A second shared principle system or taste as proof. | Design Engineering domain owner |
| Platform Guides | [Platform Guides](platform-guides/index.md) | `experimental` | Comparative references for a named platform and version context. | Affiliation, brand imitation, or authority over web standards. | Platform Guides domain owner |
| Design Terminology | [Design Terminology](design-terminology/index.md) | `experimental` | Source-kind classification, concept-family classification, typed term relations, and cross-system conflict cases for named vocabulary sources. | StyleGallery's own controlled vocabulary, motion terminology, visual token values, universal naming prescriptions, or authority over external vocabularies. | Design Terminology domain owner |
| Design Verification | [Design Verification](design-verification/index.md) | `experimental` | Verification methods for product UI work (Korean label: UI 검증): state guidance and next actions, client runtime defect review, behavior flow tests, browser evidence and verdicts, transition stability, exploratory QA with HAR reports, and heuristic usability review, under one shared verdict and evidence contract. | Reusable Layout CSS, motion timing, state-ownership solution patterns, evidence admissibility for StyleGallery's own claims, and showcase outcome checks. | Design Verification domain owner |

## Page Manifest

| Domain | Manual hub | Governed leaves |
| --- | --- | --- |
| Layout | `layout/index.md` | Existing `GUIDE.md`, Layout-specific `guides/*.md`, and `recipes/*.md`; generated `patterns/**/*.md` and `CATALOG.md` remain at current paths. Shared `quality/**/*.md` infrastructure governs every domain without becoming a Layout leaf. |
| Product Design | `product-design/index.md` | `product-design/motion/decision-tree.md`, `product-design/evidence-patterns/autocomplete.md`, `product-design/evidence-patterns/bottom-navigation.md`, `product-design/evidence-patterns/breadcrumbs.md`, `product-design/evidence-patterns/empty-states.md`, `product-design/evidence-patterns/error-recovery.md`, `product-design/evidence-patterns/faceted-filters.md`, `product-design/evidence-patterns/form-labels.md`, `product-design/evidence-patterns/inline-validation.md`, `product-design/evidence-patterns/input-masks.md`, `product-design/evidence-patterns/tabs-and-segmented-controls.md`, `product-design/design-decision-sequence.md`, `product-design/evidence-patterns/index.md` |
| Visual Design | `visual-design/index.md` | `visual-design/evidence-patterns/data-tables.md`, `visual-design/direction-brief.md`, `visual-design/brand-studies.md`, `visual-design/directions/nocturne-editorial.md`, `visual-design/directions/warm-print.md`, `visual-design/techniques/gradient-atmosphere.md`, `visual-design/techniques/grain-and-texture.md`, `visual-design/techniques/webgl-hero.md`, `visual-design/directions/fintech-clarity.md`, `visual-design/directions/hardware-catalogue.md`, `visual-design/directions/developer-tool.md`, `visual-design/directions/korean-service.md`, `visual-design/techniques/drawn-products.md`, `visual-design/techniques/canvas-3d.md`, `visual-design/study-atlas.md`, `visual-design/measured-benchmarks.md`, `visual-design/techniques/image-weight.md`, `visual-design/techniques/display-type-calibration.md`, `visual-design/techniques/surface-detail.md` |
| Design Engineering | `design-engineering/index.md` | `design-engineering/motion/accessible-motion.md`, `design-engineering/motion/interruption-and-retargeting.md`, `design-engineering/motion/rendering-and-performance.md`, `design-engineering/motion/vocabulary.md`, `design-engineering/motion/practice-reference.md`, `design-engineering/motion/motion-brief.md`, `design-engineering/motion/interaction-recipes.md`, `design-engineering/motion/observed-choreography.md`, `design-engineering/motion/techniques/scroll-choreography.md`, `design-engineering/motion/techniques/kinetic-type.md`, `design-engineering/native-interaction-contracts.md`, `design-engineering/text-input-and-internationalization.md`, `design-engineering/loading-and-feedback.md`, `design-engineering/interface-craft.md`, `design-engineering/decision-tree.md`, `design-engineering/component-contract.md`, `design-engineering/worked-examples.md`, `design-engineering/design-system-generation/specimen-brief.md`, `design-engineering/design-system-generation/specimen-prompt.md`, `design-engineering/design-system-generation/specimen-selection.md`, `design-engineering/design-system-generation/value-normalization.md`, `design-engineering/design-system-generation/reference-reuse.md`, `design-engineering/state-management/decision-tree.md`, `design-engineering/state-management/patterns/derived-state.md`, `design-engineering/state-management/patterns/draft-and-baseline.md`, `design-engineering/state-management/patterns/id-selection.md`, `design-engineering/state-management/patterns/identity-reset.md`, `design-engineering/state-management/patterns/latest-request-wins.md`, `design-engineering/state-management/patterns/optimistic-overlay.md`, `design-engineering/state-management/patterns/single-flight.md`, `design-engineering/state-management/patterns/single-owner.md`, `design-engineering/state-management/patterns/submitted-snapshot.md`, `design-engineering/state-management/patterns/unsaved-navigation.md`, `design-engineering/state-management/patterns/url-state.md`, `design-engineering/state-management/patterns/versioned-restore.md`, `design-engineering/state-management/recipes/delete-undo.md`, `design-engineering/state-management/recipes/multi-step-form.md`, `design-engineering/state-management/recipes/search-detail.md`, `design-engineering/state-management/recipes/settings-save.md`, `design-engineering/state-management/state-brief.md`, `design-engineering/techniques/live-product-demos.md`, `design-engineering/reference-profiles/index.md`, `design-engineering/reference-profiles/governed-local/index.md`, `design-engineering/reference-profiles/external-adaptation/index.md`, `design-engineering/state-management/index.md`, `design-engineering/state-management/recipes/index.md`, `design-engineering/design-system-generation/index.md`, `design-engineering/motion/index.md` |
| Platform Guides | `platform-guides/index.md` | `platform-guides/adaptive-navigation.md`, `platform-guides/preferences-and-accessibility.md`, `platform-guides/input-and-focus.md`, `platform-guides/hig-universal-principles.md`, `platform-guides/apple-interaction.md`, `platform-guides/adaptation-workflow.md`, `platform-guides/android-interaction.md`, `platform-guides/windows-interaction.md`, `platform-guides/compatibility-matrix.md` |
| Design Terminology | `design-terminology/index.md` | `design-terminology/token-semantics.md`, `design-terminology/interaction-semantics.md`, `design-terminology/typography-semantics.md`, `design-terminology/source-kinds.md`, `design-terminology/source-vocabularies.md`, `design-terminology/concept-families.md`, `design-terminology/relation-types.md`, `design-terminology/conflict-cases.md`, `design-terminology/comparison-workflow.md` |
| Design Verification | `design-verification/index.md` | `design-verification/motion/usability-anti-patterns.md`, `design-verification/motion/review-workflow.md`, `design-verification/evidence-patterns/dark-mode-contrast.md`, `design-verification/consumer-migration-readiness.md`, `design-verification/state-management/verification.md`, `design-verification/anti-patterns.md`, `design-verification/state-design.md`, `design-verification/state-design-cases.md`, `design-verification/client-runtime-review.md`, `design-verification/behavior-flow-tests.md`, `design-verification/browser-evidence.md`, `design-verification/transition-stability.md`, `design-verification/transition-stability-tests.md`, `design-verification/exploratory-qa.md`, `design-verification/usability-review.md`, `design-verification/usability-user-testing.md`, `design-verification/sources.md` |

## Shared Non-Domain Infrastructure

[Consumer Reference](consumer-reference/index.md) is shared schema, provenance, routing, evidence, lifecycle, and machine-retrieval infrastructure outside the seven-domain contract. Its source-bound material v2 index classifies admitted pages by these seven domains but does not own their prose. It owns no profile implementation, visual values, or product CSS and cannot add an eighth domain row. Consumer or profile records may depend on Layout; Layout and its generated corpus cannot import consumer-reference, profile, material-registry, or transport records.

## Showcase Work Area

[Showcase](showcase/README.md) holds finished, expressive product pages. It is not a domain and owns no governed guidance. Its works depend on Layout, Visual Design, and Design Engineering; no domain depends on them. Layout authoring rules do not apply to showcase CSS. Instead, each work must pass the outcome checks in `scripts/check-showcase.mjs`, defined by the [Showcase QA contract](showcase/QA.md). Values proven in a work re-enter the governed corpus only by being written into a Visual Design or motion page.

## External Adaptation Contract

The initial five domain leaves are independent method rewrites inspired by [emilkowalski/skills](https://github.com/emilkowalski/skills) at snapshot `220e8607c90b17337d210125777b7b695f26c221`. Other adapted leaves record their own repositories and revisions in page metadata.

- Each externally adapted leaf records `source_repository`, exact `source_path`, and the full `source_revision`. Locally authored synthesis leaves state that boundary in their attribution section and omit upstream metadata.
- A full SHA identifies source content; it does not prove publisher authenticity or local quality.
- The local pages do not retain upstream prose, tables, code samples, distinctive examples, or distinctive sequence.
- Apple/WWDC-derived expression and quotations attributed to other authors, including the Paul Graham quotation noted during review, are excluded.
- If recognizable upstream expression is added later, preserve the full upstream MIT notice and record the copied material separately before merge.
- Tracked repository documents must not depend on `.omo/`; stable upstream blob links and tracked repository contracts carry contributor-facing provenance.

The workflow, brief, contract, recipe, and comparison leaves added under the six non-Layout domains are StyleGallery-local synthesis with `provenance_kind: local`; their worked scenarios are proposals, not captured product evidence. The domain indexes route selection, authoring, application, and verification.

`design-verification/consumer-migration-readiness.md` is a separately declared StyleGallery-local leaf. It uses `provenance_kind: local`, carries no external source fields, and remains experimental. Its presence does not change the external-adaptation inventory or make its consumer-local method universal policy.

## Lifecycle And Staleness

External adaptations begin `experimental`. Domain lifecycle changes are repository-owner decisions based on whether the bounded scope remains coherent, provenance and platform-version obligations are current, and machine-checkable contracts have relevant validator coverage. User studies, reader tasks, adoption counts, and attestations are neither required nor sufficient for a domain lifecycle change. Remove or revise a page when its source revision changes materially, a platform claim becomes stale, a local quality gate contradicts it, or its route or boundary no longer matches the domain contract.

### Consumer Reference Promotion

This separate contract governs consumer-reference invariant sharing only; it does not govern domain or page lifecycle. Consumer-reference promotion does not add a domain. The [canonical promotion contract](consumer-reference/contract.md#promotion-boundary) owns the full human-readable boundary, and the [canonical JSON promotion policy](consumer-reference/policies/shared-experimental.json) owns machine policy. As a boundary summary: the `>=2` gateway applies only to consumer-local → shared-experimental invariant eligibility; Editorial and terminal are related examples in one fixture set; Shared stable has no numeric adoption threshold; and Normative correctness may waive adoption count only. A failed stable contract is never silently relabeled experimental. Promotion records are JSON-only, and the committed examples remain synthetic with zero adopter attestations.

## IA Navigation

Parent: [StyleGallery](index.md).
Next: [Governance, Lifecycle, And Docs-As-Code](GOVERNANCE.md) for ownership and validator policy.
