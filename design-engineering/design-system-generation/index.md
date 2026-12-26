# Design System Generation

Primary role: collection hub. Domain classification: design-engineering. Lifecycle: `experimental`.

Korean label: 이미지 생성 디자인 시스템. Use these pages when a product has no design system yet and you have an image generation tool. You end with one value file that code reads, a chosen specimen image, and screens that share one visual tone.

## Scope Boundary

In scope: the specimen brief, specimen prompts and selection, value normalization, and reuse of the chosen specimen for later screens.

Out of scope: finished-page art direction, term comparison, layout structure, movement, image services or API integration, and production of icons or illustrations.

| This collection owns | This collection does not own |
| --- | --- |
| Deciding what to fix before generating a specimen | Art direction of a finished page ([Expression](../../visual-design/index.md)) |
| Prompting and choosing a specimen sheet | Comparing what design terms mean across sources ([Design Terminology](../../design-terminology/index.md)) |
| Turning observed image values into code values | Spatial structure, scroll ownership, and layout CSS ([Layout](../../layout/index.md)) |
| Using the chosen specimen as the reference for later screens | Movement ([Motion](../motion/index.md)), state contracts ([State Management](../state-management/index.md)), and verification of the built product ([UI Verification](../../design-verification/index.md)) |

The values you produce belong to the product that uses them. They never become Layout values, consumer-reference tokens, or defaults for another product.

A generated image is a reference. Do not ship it, or a crop of it, as a product asset, photograph, icon, or illustration.

Before accepting icons in a generated sheet or screen, check them against [Emoji And Icon Anti-Patterns By Model](../../design-verification/emoji-icon-anti-patterns.md).

## Start Here

Follow the five steps in order. Do not skip a step because the image already looks finished.

| Step | Question to answer | Document to read | Output |
| --- | --- | --- | --- |
| 1 | What must be decided before any image is generated? | [Specimen Brief](specimen-brief.md) | brief |
| 2 | What do I ask the image generator for? | [Specimen Sheet Prompt](specimen-prompt.md) | candidate sheets and prompts |
| 3 | Which candidate do I keep? | [Specimen Selection](specimen-selection.md) | chosen sheet and the reason |
| 4 | How do image observations become code values? | [Value Normalization](value-normalization.md) | value file and derivation table |
| 5 | How do later screens keep the same tone? | [Reference Reuse](reference-reuse.md) | screens built only from the value file |

## Outputs To Keep

Keep the brief, every prompt as sent, every generated image, the chosen sheet, the value file, the derivation table, and a capture of each built screen. Without them nobody can tell where a value came from. Keep a prompt whose generation failed unchanged and write the error in `prompts/NN-name.error.txt`.

Use these names unless the product already has its own layout:

```txt
brief.yaml  prompts/NN-name.txt  images/NN-name.jpg  selection.md
tokens.json  derivation.md  screen-1.html  screen-1.png  screen-2.html  screen-2.png
```

These pages are experimental. The method is a practical proposal tried on a small number of products, not a measured result.

## Domain Contract

See [StyleGallery Domains](../../DOMAINS.md) for lifecycle, provenance, page membership, and staleness rules.

## IA Navigation

Parent: [Design Engineering](../index.md).
Next: [Specimen Brief](specimen-brief.md).
