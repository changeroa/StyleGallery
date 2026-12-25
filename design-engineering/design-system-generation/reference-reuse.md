---
type: Domain Guide
title: Reference Reuse
description: Use the chosen specimen as the reference image for each new screen and build the screen from the value file only.
aliases: ["keep the same visual tone", "reference image for next screens", "기준 이미지로 다음 화면 만들기", "화면 톤 유지"]
questions: ["How do I keep later screens in the same tone as the design system specimen?", "견본 이미지와 같은 톤으로 다음 화면을 만드는 방법은?"]
domain: design-engineering
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-25
---

# Reference Reuse

Primary role: screen production guide for step 5.

## Repository Boundary

Screen structure follows the [Webpage Generation Workflow](../../guides/webpage-generation-workflow.md) and Layout patterns. This page only keeps the tone consistent.

## Reusable Method

1. Plan the screen with the [scene set table](../../guides/webpage-generation-workflow.md#scene-set-for-one-interactive-screen).
2. Generate the screen image by editing from, or attaching, the chosen specimen sheet. One base image per screen is enough; further states may be built in code from the scene table. The workflow's layout candidates and edited scenes are optional here. State what stays: color roles, type hierarchy, corner radius, border and shadow treatment, and icon style. If the tool cannot take a reference image, record that and rely on the value file.
3. Build the screen in code. Read structure and hierarchy from the screen image and take every color, size, spacing, radius, border, shadow, and icon setting from the value file. Define each value once, for example as a CSS custom property, and use no other literal. Fixed layout dimensions such as viewport width, a column measure, or the focus outline width and offset are Layout constraints; record them separately, for example in their own CSS block.
4. Capture the built screen and place it beside the chosen sheet. Reject a capture in which text is clipped or a control overflows.

## States Without New Colors

The seven roles also cover interaction states. Never signal a state by color alone.

| State | Treatment |
| --- | --- |
| Hover | Underline, or a change of border width or border role |
| Focus | 2px `accent` outline with an offset |
| Selected | `accent` edge or mark plus a weight change |
| Disabled | `background` fill, `border` outline, `muted` text, and the native disabled attribute |
| Neutral or positive status | Text label, with an icon or an outline in an existing role |

Judge five items for each screen. All five must match.

| Item | Matches when |
| --- | --- |
| Color roles | Each role is used for the same job as on the sheet, such as `accent` only for actions and selection |
| Type hierarchy | Title, body, and label levels keep the same order and weight contrast |
| Corner radius | Controls and cards use the same radius steps for the same kinds of element |
| Border and shadow | Elements are separated the same way |
| Icon style | Outline or fill, stroke width, and line ends are the same |

When a screen needs a value that the file does not have, do not add it in the screen. Return to [Value Normalization](value-normalization.md), add a row, and check the other screens.

Someone other than the builder should make the final tone judgment when the result matters.

## Opinionated Guidance

The five tone items are a practical proposal for comparing screens, not a measure of design quality.

## Platform-Specific Guidance

Capture each screen at its target viewport. A desktop capture does not stand in for a mobile one.

## Unsupported Absolutes

"A reference image guarantees a consistent tone" is unsupported; compare every screen.

## Verification Contract

Record each check from this page as pass, fail, unverified, or not applicable, and keep the files that show it. `scripts/validate-domains.mjs` checks this page's structure and membership, not the quality of the result.

## Source, License, And Attribution

Locally authored for StyleGallery as a synthesis; the method is a proposal and no external text is copied. Documentation is licensed under [CC BY 4.0](../../docs/LICENSE-CC-BY-4.0.txt).

## Domain Contract

See [StyleGallery Domains](../../DOMAINS.md) for lifecycle, provenance, page membership, and staleness rules.

## IA Navigation

Parent: [Design System Generation](index.md).
Next: [StyleGallery](../../index.md).
