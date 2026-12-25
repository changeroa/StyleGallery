---
type: Domain Guide
title: Specimen Sheet Prompt
description: Prompt an image generator for one specimen sheet that shows color, type, controls, cards, and icons in a single tone.
aliases: ["specimen sheet prompt", "design system image prompt", "견본 이미지 프롬프트", "디자인 시스템 견본 프롬프트"]
questions: ["What prompt produces a usable design system specimen sheet?", "디자인 시스템 견본 이미지를 뽑는 프롬프트는 어떻게 쓰나?"]
domain: design-engineering
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-25
---

# Specimen Sheet Prompt

Primary role: generation template for step 2.

## Repository Boundary

This page describes what to ask for. It does not install, configure, or call any image service. Use the image tool your environment already provides, and get permission before anything that costs extra.

## Reusable Method

Generate three candidate sheets. Keep the content list identical and change only one visual direction line, so the difference between candidates is the direction.

```txt
A flat, front-facing UI design system specimen sheet for <product>, used by <users> on <platform>.
Direction: <one direction: for example warm and soft / crisp and dense / quiet and editorial>.
Mood: <mood lines from the brief>. Theme: <light or dark>. Do not use: <forbidden list>.

Show these blocks on one sheet, evenly spaced, all in the same visual style:
1. Seven large flat color swatches labelled background, surface, text, muted, accent, border, error.
2. A type ramp of at most six sizes: display, title, heading, body, label, caption.
3. A primary button, a secondary button, and a disabled button with a background fill, a border outline, and muted text.
4. A text input in default, focused, and error states. Draw input and secondary button outlines clearly darker than card lines.
5. One card with a heading, body text, and an action.
6. Six interface icons in one line style.
7. A small strip showing the spacing steps and the corner radius steps.
8. A small composed fragment of the screen "<first screen from the brief>".

Landscape 16:9. Block names may stay in English.
Flat color fills, no perspective, no device frame, no photographs, no decorative background.
Interface text in <language>.
```

Ask for flat fills and a front view because shadows, perspective, and texture make color and size readings unreliable.

If all three candidates miss the brief, change the brief lines that the images ignored and generate again. Stop after two extra rounds per product and take the closest candidate with its defects written down.

Text in a generated image is often misspelled, and a printed hex code often differs from the pixels around it. Never copy a value from a printed label. Read the swatch itself in step 4.

## Opinionated Guidance

Three candidates, eight blocks, and two extra rounds are practical proposals, not measured optima.

## Platform-Specific Guidance

The page does not depend on one image model. Reference-image editing and output size differ by tool, so record the tool that was used.

## Unsupported Absolutes

"The same prompt gives the same sheet" and "a generated sheet is accurate to its own labels" are unsupported.

## Verification Contract

Record each check from this page as pass, fail, unverified, or not applicable, and keep the files that show it. `scripts/validate-domains.mjs` checks this page's structure and membership, not the quality of the result.

## Source, License, And Attribution

Locally authored for StyleGallery as a synthesis; the method is a proposal and no external text is copied. Documentation is licensed under [CC BY 4.0](../../docs/LICENSE-CC-BY-4.0.txt).

## Domain Contract

See [StyleGallery Domains](../../DOMAINS.md) for lifecycle, provenance, page membership, and staleness rules.

## IA Navigation

Parent: [Design System Generation](index.md).
Next: [Specimen Selection](specimen-selection.md).
