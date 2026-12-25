---
okf_version: "0.1"
---

# StyleGallery

StyleGallery is an OKF-style knowledge bundle organized into governed interface-knowledge domains. Existing Layout paths remain canonical while Motion, Design Engineering, Platform Guides, Design Terminology, Expression, UI Verification, and Design System Generation own separate product and reference boundaries. Finished expressive pages live in the Showcase work area.

Primary role: OKF bundle map.

## Concepts

- [StyleGallery domain manifest](DOMAINS.md) - Domain ownership, scope, lifecycle, page membership, and provenance policy.
- [Layout](layout/index.md) - Existing spatial patterns, recipes, planning guides, and layout quality routes.
- [Motion](motion/index.md) - Motion terminology, review workflow, and evidence-bounded practice reference.
- [Design Engineering](design-engineering/index.md) - Product-layer interface-craft decisions and verification questions.
- [Platform Guides](platform-guides/index.md) - Bounded comparative references for named platforms.
- [Design Terminology](design-terminology/index.md) - Source-kind and concept-family classification, typed term relations, and cross-system conflict cases for named vocabulary sources.
- [Expression](expression/index.md) - Art-direction briefs, named directions with starting values, visual technique recipes, and brand-study policy.
- [UI Verification](ui-verification/index.md) - UI 검증: verdict and evidence rules for state guidance, client runtime review, flow tests, browser evidence, transition stability, exploratory QA, and usability review.
- [Design System Generation](design-system-generation/index.md) - 이미지 생성 디자인 시스템: specimen sheets from image generation turned into code values and reused for later screens.
- [Showcase](showcase/README.md) - Free-form expressive works checked by outcome instead of Layout authoring rules.
- [Consumer reference](consumer-reference/index.md) - Shared non-domain receiver contract for declared repository-local JSON records or reasoned non-applicability.
- [Agent-Native StyleGallery](consumer-reference/agent-native/README.md) - Machine-facing identity, retrieval, operation, CLI, read-only MCP, task projection, and governed-learning contracts.
- [Consumer migration readiness](design-engineering/consumer-migration-readiness.md) - Experimental Design Engineering method for consumer-owned conformance, runtime proof, and source-bound page evidence.
- [Repository guide](README.md) - StyleGallery purpose, quick start, entry points by purpose, and the numbered documentation reading order.
- [Korean repository guide](README.ko.md) - Korean version of the repository guide with the same structure.
- [Contributing](CONTRIBUTING.md) - Link, CSS, class-naming, and token policies, the pattern contract, the verification matrix, and local checks.
- [CLI reference](docs/cli.md) - Every `stylegallery` command, option, and search mode.
- [Handing StyleGallery work to agents](docs/agent-handoff.md) - Korean guide for non-designers: what to pass per request type, example prompts, and how to check that results stay consistent.
- [MCP server and agent setup](docs/mcp.md) - Connecting Claude Code, Codex, and OmO, and configuring `stylegallery-mcp`.
- [Releasing](docs/releasing.md) - npm Trusted Publishing release procedure.
- [Layout planning guide](GUIDE.md) - Pre-design entry point for choosing and composing StyleGallery Layout patterns, plus repository entry roles, task routes, domain workflows, and worked examples.
- [Webpage generation workflow](guides/webpage-generation-workflow.md) - Intake-to-implementation workflow for homepage and webpage creation.
- [Documentation mode taxonomy](guides/documentation-mode-taxonomy.md) - Primary documentation modes, hybrid decisions, and task routing.
- [Controlled vocabulary](guides/vocabulary.md) - Canonical terminology, aliases, deprecated terms, and scannability rules.
- [Decision tree](guides/decision-tree.md) - Question-driven route from screen constraints to StyleGallery Layout patterns and recipes.
- [Layout brief](guides/layout-brief.md) - Questions to answer before selecting a layout pattern stack.
- [Layout recipes](recipes/index.md) - Screen-level compositions built from reusable patterns.
- [Agent instructions](AGENTS.md) - Shared domain-classification rules plus domain-specific editing constraints for StyleGallery.
- [Governance, lifecycle, and docs-as-code](GOVERNANCE.md) - Source-of-truth, generated artifact, lifecycle, ownership, and stale-content policy.
- [Layout pattern catalog](CATALOG.md) - Generated index of Layout-domain patterns.
- [Pattern categories](patterns/index.md) - Category index for generated layout patterns.
- [Quality gates](quality/index.md) - Principle-backed gates for admissible layout and design evidence claims.
- [Consumer migration evidence gate](quality/gates/consumer-migration-evidence.md) - Blocking contract for declared migration evidence.
- [Update log](log.md) - Bundle update history.

## Applied Workflows

- [Motion Decision Tree](motion/decision-tree.md) - Choose a behavior from the user task.
- [Design Engineering Decision Tree](design-engineering/decision-tree.md) - Route the uncertain product decision.
- [Platform Adaptation Workflow](platform-guides/adaptation-workflow.md) - Record native facts, target decisions, and fallbacks.
- [Design Term Comparison Workflow](design-terminology/comparison-workflow.md) - Resolve a source-specific question and produce a scoped handoff.
