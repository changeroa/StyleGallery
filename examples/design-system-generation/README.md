---
type: Example Record
title: Design System Generation Trial
description: A fresh agent session followed the provided method documents to build two design systems and four screens.
---

# Design System Generation Trial

On 2026-12-26 (KST) a new Antigravity (`agy`) session received [the trial prompt](trial-prompt.txt), the six [Design System Generation](../../design-engineering/design-system-generation/index.md) documents at commit `4c7b2f1`, the webpage generation workflow, and the UI state design page. It had nothing else from this repository, and nobody gave it method instructions while it ran.

| Product | Specimen | Value file | Derivation | Screens |
| --- | --- | --- | --- | --- |
| A, mobile plant care | [chosen sheet](a/images/01-warm-soft.jpg) | [tokens](a/tokens.json) | [table](a/derivation.md) | [1](a/screen-1.png), [2](a/screen-2.png) |
| B, desktop receiving | [chosen sheet](b/images/03-quiet-precision.jpg) | [tokens](b/tokens.json) | [table](b/derivation.md) | [1](b/screen-1.png), [2](b/screen-2.png) |

## Limits

- Each product has five generated images, not about seven. The image tool's quota ran out at the eleventh image, so both second screens were built from the value file, the chosen sheet, and the first screen reference without their own reference image.
- The session could not judge tone independently and marked that check `unverified`. Usability was not tested.
- Product A's screens draw every plant with the same leaf icon, although the specimen and the screen reference vary it by plant.
- After the trial, the documents were changed where the session found rules that disagree: the focus outline as a Layout constraint, one reference image per screen, the disabled button in the specimen prompt, and the file for a generation error. No value derivation rule changed, and these edits have not been tried.

The session's own list of unclear points in the documents is in [notes](notes.md). Points not fixed above remain open.
