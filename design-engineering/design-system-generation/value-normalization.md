---
type: Domain Guide
title: Value Normalization
description: Rules that turn uneven image observations into color, spacing, type, radius, border, icon, and font values that pass or fail clearly.
aliases: ["image to design tokens", "normalize observed values", "color contrast rules for generated design", "이미지에서 값으로 옮기는 규칙", "이미지 색 간격 토큰 정리"]
questions: ["How do I turn colors and sizes read from a generated image into code values?", "생성 이미지에서 읽은 색과 간격을 코드 값으로 어떻게 정리하나?"]
domain: design-engineering
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-25
---

# Value Normalization

Primary role: conversion rules for step 4.

## Repository Boundary

The resulting values are owned by the consuming product. They are not Layout tokens or consumer-reference tokens.

## Reusable Method

Never paste a reading straight into code. Every final value has one row in a derivation table.

| Token | Read from image | Rule applied | Final value |
| --- | --- | --- | --- |

A token that the sheet does not show still needs a row. Write `not observed` in the reading column and name the rule that produced it. A value with no row is a failure.

### Color

1. Define exactly seven roles with one hex value each: `background`, `surface`, `text`, `muted`, `accent`, `border`, `error`. Do not add an eighth color for hover, tint, or button text.
2. Read a color from pixels, using the median of an area inside the flat fill. Do not judge it by eye and do not read a printed label. If you cannot sample pixels, say so in the table.
3. When two swatches and their use disagree, follow the use in the components.
4. Text on an accent or error fill uses the existing `background`, `surface`, or `text` value with the highest contrast.
5. Check contrast with the [WCAG 2.2 contrast ratio](https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio).

| Pair | Minimum |
| --- | --- |
| `text`, `muted`, `accent`, `error` used as text, on `background` and on `surface` | 4.5:1 |
| The chosen text color on an `accent` or `error` fill | 4.5:1 |
| Large text (at least 24px, or 18.67px bold) | 3:1 |
| Control boundaries and focus indicators, against the adjacent fill | 3:1 |

`border` is the separator color for cards, panels, dividers, and table rows. It has no contrast minimum: keep the value read from the sheet, so elements stay separated the way the sheet separates them. Draw the outline of an input, secondary button, checkbox, or other control with `muted`, `accent`, `text`, or `error`, whichever matches the sheet and passes 3:1. Use `muted` when unsure. Never use `border` as the only boundary of a control unless it passes 3:1.

6. When a pair fails, keep hue and saturation and change only the lightness of the foreground in 1% steps until it passes. Record the before and after values. Do not apply this rule to `border`.
7. `error` not observed: start from hue 0, saturation 70%, lightness 45%, then apply rule 6.

### Sheet Scale

The pixel size of a sheet is arbitrary. Compute one scale for the chosen sheet: target viewport width divided by the drawn width of the composed screen fragment (block 8), both ends measured from pixels. Record it in the derivation table. Multiply every length read from the sheet by it: spacing, radius, border width, shadow offset and blur, and icon stroke width. Type uses its own body ratio below.

Read lengths from components in the composed fragment. When an element appears only in another block, compare it with an element that appears in both and record that ratio. A printed label and the step strip (block 7) show what the generator meant to draw, not a measurement.

### Spacing

Round every scaled reading to the nearest multiple of 4px, rounding up on a tie. Keep at most seven steps and reuse a step when two readings are 4px apart and serve the same job.

### Type

1. Keep at most six sizes. Set body to 16px and scale the other observed sizes by their ratio to the observed body size, rounded to the nearest even number. No size is below 12px.
   Measure the same glyph feature for every level, such as capital or Hangul syllable height, with one threshold. Two levels that round to the same size may share it and differ by weight.
2. Record a weight and a line height for each size. Line heights are multiples of 4px.
3. Do not name a font from the image. Choose a font you can actually use, record its license and source, and confirm it covers the interface languages. A system font stack is a valid choice.

### Radius, Border, Elevation, And Icons

1. For each radius, measure on a component corner: the drawn distance from the box's outer edge to where the straight side begins. Multiply by the sheet scale, then round to the nearest multiple of 2px. Keep at most three radius values; `0` counts as one. A pill is written `999` and also counts.
2. Measure the line width on a card or input edge, multiply by the sheet scale, and record one border width of 1px or 2px, whichever is nearer. An anti-aliased line of one image pixel or less records 1px.
3. Record one shadow value or `none`. Choose `none` when the sheet shows no clear shadow.
4. Record the icon style: outline or filled, stroke width, line cap, and line join. Take icons from one library with a recorded license, or draw them to this rule. Do not trace or crop icons from the image.

### Value File

```json
{
  "color": { "background": "", "surface": "", "text": "", "muted": "", "accent": "", "border": "", "error": "" },
  "space": [4, 8, 12, 16, 24, 32],
  "type": [{ "name": "body", "size": 16, "lineHeight": 24, "weight": 400 }],
  "font": { "family": "", "license": "", "source": "" },
  "radius": [8, 12],
  "borderWidth": 1,
  "shadow": "none",
  "icon": { "style": "outline", "strokeWidth": 2, "linecap": "round", "linejoin": "round", "source": "", "license": "" }
}
```

The numbers above show the shape only. Replace all of them with values that have a row in the table.

### Pass Or Fail

The value file passes when every color pair with a minimum meets its minimum, spacing is in multiples of 4px, there are at most six type sizes and three radii, the font has a license, and every value has a derivation row. One miss fails it.

## Opinionated Guidance

The seven roles, 4px spacing, six type sizes, and three radii are limits chosen to keep a first system small. A product with an existing system keeps its own.

## Platform-Specific Guidance

Contrast minimums follow WCAG 2.2 for web content. Native platforms and dynamic type need their own checks from [Platform Guides](../../platform-guides/index.md).

## Unsupported Absolutes

"Passing these contrast pairs makes the product accessible" and "sampled pixels are the designer's intent" are unsupported.

## Verification Contract

Record each check from this page as pass, fail, unverified, or not applicable, and keep the files that show it. `scripts/validate-domains.mjs` checks this page's structure and membership, not the quality of the result.

## Source, License, And Attribution

Locally authored for StyleGallery as a synthesis; the method is a proposal and no external text is copied. Documentation is licensed under [CC BY 4.0](../../docs/LICENSE-CC-BY-4.0.txt).

## Domain Contract

See [StyleGallery Domains](../../DOMAINS.md) for lifecycle, provenance, page membership, and staleness rules.

## IA Navigation

Parent: [Design System Generation](index.md).
Next: [Reference Reuse](reference-reuse.md).
