---
type: Domain Guide
title: Specimen Selection
description: Reject unusable specimen sheets first, then choose the one that best fits the brief and can be turned into values.
aliases: ["choose a specimen", "specimen selection criteria", "견본 고르는 기준", "디자인 시스템 시안 고르기"]
questions: ["Which generated design system candidate should I keep?", "생성한 디자인 시스템 견본 중 무엇을 골라야 하나?"]
domain: design-engineering
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-25
---

# Specimen Selection

Primary role: review checklist for step 3.

## Repository Boundary

This page chooses a reference image. It does not judge the usability or accessibility of a built product.

## Reusable Method

First reject. A candidate is out if any of these is true.

1. It shows something on the forbidden list.
2. A swatch, the buttons, the input, the card, or the icons are missing, so values would have to be invented.
3. The same element appears in two styles, such as two corner shapes on buttons or mixed filled and outlined icons.
4. Areas that must be read are gradients, textures, or perspective views.

Then compare the survivors against the brief and keep the one that does best, in this order.

1. Each mood line is visible.
2. The main task of the first screen is the most prominent thing in the composed fragment.
3. Text is readable against its background without enlarging the image.
4. Controls are distinguishable from plain text and from each other.

Record the chosen file, one sentence per rejected candidate, and the defects in the chosen sheet that must not be copied. If a person owns the product decision, show them the survivors and record their choice.

## Opinionated Guidance

The rejection rules and the comparison order are this collection's proposals. A recorded product decision overrides them.

## Platform-Specific Guidance

Judge the sheet at the viewport sizes named in the brief. A sheet does not prove touch or keyboard behavior on a device.

## Unsupported Absolutes

"The most attractive candidate is the best system" is unsupported.

## Verification Contract

Record each check from this page as pass, fail, unverified, or not applicable, and keep the files that show it. `scripts/validate-domains.mjs` checks this page's structure and membership, not the quality of the result.

## Source, License, And Attribution

Locally authored for StyleGallery as a synthesis; the method is a proposal and no external text is copied. Documentation is licensed under [CC BY 4.0](../../docs/LICENSE-CC-BY-4.0.txt).

## Domain Contract

See [StyleGallery Domains](../../DOMAINS.md) for lifecycle, provenance, page membership, and staleness rules.

## IA Navigation

Parent: [Design System Generation](index.md).
Next: [Value Normalization](value-normalization.md).
