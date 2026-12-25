---
type: Repository Guide
title: StyleGallery
description: Governed gallery of portable interface knowledge organized by domain.
---

# StyleGallery

<p align="center">
  <img width="1774" height="887" alt="ChatGPT Image 2026년 9월 17일 오후 04_28_00" src="https://github.com/user-attachments/assets/a5ce35c0-546a-4e19-9d79-751a51c5e103" />
</p>

A governed gallery of portable interface knowledge for coding agents: layout patterns, recipes, motion, design engineering, platform guides, design terminology, expression, UI verification, and design system generation, searchable from a CLI or an MCP server.

[한국어](README.ko.md) · [Guide](GUIDE.md) · [Catalog](CATALOG.md) · [CLI reference](docs/cli.md) · [MCP server](docs/mcp.md) · [Contributing](CONTRIBUTING.md)

Primary role: repository guide.

## What You Get

- **Layout patterns and recipes**: portable HTML/CSS patterns that each solve one spatial problem, and screen recipes built from them.
- **Product-layer guidance**: motion, design engineering, platform conventions, terminology, and art direction, each with explicit evidence boundaries.
- **Agent access**: `search` and `read` over every document from the CLI or the `stylegallery-mcp` server, and one command to connect Claude Code, Codex, and OmO.
- **Checked claims**: validators and Chromium measurements keep claims, links, and generated files consistent.

## Quick Start

Requires Node.js 22+.

```sh
npx stylegallery setup --dry-run                             # preview: install the search skill, register stylegallery-mcp
npx stylegallery setup                                       # Claude Code, Codex, and OmO, whichever is installed
npx stylegallery search "sticky header"                      # find candidates
npx stylegallery read sg:layout/sticky-header --section css  # read only the section you need
```

Every command prints JSON. Options: [CLI reference](docs/cli.md). Setup details: [MCP server and agent setup](docs/mcp.md).

## Start Here

| To... | Open first |
| --- | --- |
| Connect StyleGallery to your agent | [MCP server and agent setup](docs/mcp.md) |
| Find a pattern for a screen | [Layout Planning Guide](GUIDE.md) |
| Hand work to an agent (Korean) | [에이전트에게 StyleGallery 맡기는 법](docs/agent-handoff.md) |
| Contribute a pattern or document | [Contributing](CONTRIBUTING.md) |

## Domains

| Domain | Owns |
| --- | --- |
| [Layout](layout/index.md) | Semantic spatial structure, flow, sizing, alignment, containment, scrolling, and composition. |
| [Motion](motion/index.md) | Motion terminology, review procedure, and evidence-bounded practice guidance. |
| [Design Engineering](design-engineering/index.md) | Product-layer craft decisions and verification questions. |
| [Platform Guides](platform-guides/index.md) | Bounded comparison with named platform conventions. |
| [Design Terminology](design-terminology/index.md) | Comparative design-term definitions, term families, and cross-system conflict cases for named systems. |
| [Expression](expression/index.md) | Art direction for finished pages: direction briefs, named directions with values, visual technique recipes, and brand-study policy. |
| [UI Verification](ui-verification/index.md) | Verifying product UI work: state guidance, client runtime review, flow tests, browser evidence, transition stability, exploratory QA, and usability review, with one verdict and evidence contract. |
| [Design System Generation](design-system-generation/index.md) | Creating a product design system from image-generated specimens: brief, prompts, selection, value normalization, and reuse for later screens. |

Not owned by each domain: [StyleGallery Domains](DOMAINS.md).

[Consumer Reference](consumer-reference/index.md) is shared non-domain infrastructure for optional consumer-owned reference handoffs. It carries schema, routing, provenance, and evidence metadata without owning profiles, visual values, components, or a ninth domain.

## Documentation

Reading order:

1. [Layout Planning Guide](GUIDE.md): read first. It classifies a screen before you pick patterns and holds the entry roles, task routes, domain workflows, and examples.
2. [Layout Pattern Catalog](CATALOG.md) and [StyleGallery Domains](DOMAINS.md): read when you know the spatial problem (Catalog) or need to know which domain owns a question (Domains).
3. Domain READMEs: read when you work inside one domain. Each lists every document in it.
   - [Layout](layout/index.md)
   - [Motion](motion/index.md)
   - [Design Engineering](design-engineering/index.md)
   - [Platform Guides](platform-guides/index.md)
   - [Design Terminology](design-terminology/index.md)
   - [Expression](expression/index.md)
   - [UI Verification](ui-verification/index.md)
   - [Design System Generation](design-system-generation/index.md)
4. [CLI reference](docs/cli.md) and [MCP server and agent setup](docs/mcp.md): read when you run StyleGallery from a terminal or connect it to an agent.
5. [Contributing](CONTRIBUTING.md) and [Governance, Lifecycle, And Docs-As-Code](GOVERNANCE.md): read before you change a pattern, document, generator, or validator.

Every other document is listed in one of these:

- [Pattern Categories](patterns/index.md)
- [Layout Recipes](recipes/index.md)
- [Decision Tree](guides/decision-tree.md)
- [Layout Brief Template](guides/layout-brief.md)
- [Webpage Generation Workflow](guides/webpage-generation-workflow.md)
- [Controlled vocabulary](guides/vocabulary.md)
- [Documentation Mode Taxonomy](guides/documentation-mode-taxonomy.md)
- [Quality Gates](quality/index.md)
- [Showcase](showcase/README.md)
- [Reference Profiles](design-engineering/reference-profiles/index.md)
- [Governed Local Profiles](design-engineering/reference-profiles/governed-local/index.md)
- [Quality gate list](quality/gates/index.md)
- [Evidence references](quality/evidence/index.md)
- [Claim records](quality/claim-records/index.md)
- [Audit kit](quality/audit/README.md)
- [Examples](examples/index.md)
- [stylegallery-search skill](skills/stylegallery-search/SKILL.md)
- [Consumer Migration Readiness](design-engineering/consumer-migration-readiness.md)
- [Agent-Native StyleGallery](consumer-reference/agent-native/README.md)
- [SG Website Compilation](scripts/compiler/README.md)
- [Agent instructions](AGENTS.md)
- [Releasing](docs/releasing.md)
- [Update log](log.md)
- [OKF index](index.md): the full document map

## Contributing

[Contributing](CONTRIBUTING.md) has the authoring policies, pattern contract, verification matrix, and local checks; [Governance, Lifecycle, And Docs-As-Code](GOVERNANCE.md) has ownership and generated-file rules.

## License

Source code is licensed under the MIT License ([LICENSE](LICENSE)). Documentation is licensed under Creative Commons Attribution 4.0 International ([CC BY 4.0](docs/LICENSE-CC-BY-4.0.txt)). Material adapted from external sources keeps its original rights; see [NOTICE](NOTICE) and the [External Adaptation Contract](DOMAINS.md#external-adaptation-contract).
