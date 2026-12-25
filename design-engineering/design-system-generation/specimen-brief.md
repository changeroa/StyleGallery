---
type: Domain Guide
title: Specimen Brief
description: Decide the product, the mood, and the prohibitions before generating a design system specimen.
aliases: ["design system brief", "product mood and prohibitions", "디자인 시스템 브리프", "제품 분위기 금지할 것 정하기"]
questions: ["What must I decide before generating a design system image?", "디자인 시스템 이미지를 뽑기 전에 무엇을 정해야 하나?"]
domain: design-engineering
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-25
---

# Specimen Brief

Primary role: intake template for step 1.

## Repository Boundary

This brief records one product's intent. It selects no consumer-reference record and defines no Layout value.

## Reusable Method

Write every field before the first generation. Take answers from the request and existing product material. When the request is silent, choose one answer, mark it `assumed`, and continue.

```yaml
product: # what it does, in one sentence
users: # who uses it, where, and how often
platform: # mobile app, desktop web, or both, with viewport sizes in CSS px
screens: # at least two real screens the system must cover, with their main task
mood: # three adjectives, each followed by what it means visually
    # example: calm = few saturated areas, generous spacing
theme: # light or dark; pick one for the first system
language: # languages of the interface text; this limits the usable fonts
must_keep: # existing brand color, logo, or font, with its source; none if nothing exists
forbidden: # at least three visual things to avoid, specific enough to see in an image
    # example: gradient backgrounds, glass blur, photographs
```

"Modern" and "clean" are not mood answers on their own. Each adjective needs a visible consequence, or the candidates cannot be compared against it.

## Opinionated Guidance

The brief fields and the three-adjective and three-prohibition counts are practical proposals. When the product already has brand decisions, keep them and record the difference.

## Platform-Specific Guidance

The brief covers web and mobile app screens. For native platform conventions read [Platform Guides](../../platform-guides/index.md).

## Unsupported Absolutes

"Every product needs a new color and font" and "a longer brief gives a better specimen" are unsupported absolutes.

## Verification Contract

Record each check from this page as pass, fail, unverified, or not applicable, and keep the files that show it. `scripts/validate-domains.mjs` checks this page's structure and membership, not the quality of the result.

## Source, License, And Attribution

Locally authored for StyleGallery as a synthesis; the method is a proposal and no external text is copied. Documentation is licensed under [CC BY 4.0](../../docs/LICENSE-CC-BY-4.0.txt).

## Domain Contract

See [StyleGallery Domains](../../DOMAINS.md) for lifecycle, provenance, page membership, and staleness rules.

## IA Navigation

Parent: [Design System Generation](index.md).
Next: [Specimen Sheet Prompt](specimen-prompt.md).
