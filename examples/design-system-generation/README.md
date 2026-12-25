---
type: Example Record
title: Design System Generation Trial
description: A fresh agent session followed only the domain documents to build two design systems and four screens.
---

# Design System Generation Trial

On 2026-12-25 a new Antigravity (`agy`) session received [the trial prompt](trial-prompt.txt), the six [Design System Generation](../../design-engineering/design-system-generation/index.md) documents, and the webpage generation workflow, and nothing else from this repository. Nobody gave it method instructions while it ran. The documents it read differ from the committed ones only in page frontmatter, added template sections, and the hub's scope lines.

| Product | Specimen | Value file | Derivation | Screens |
| --- | --- | --- | --- | --- |
| A, mobile plant care | [chosen sheet](a/images/02-specimen-2.jpg) | [tokens](a/tokens.json) | [table](a/derivation.md) | [1](a/screen-1.png), [2](a/screen-2.png) |
| B, desktop receiving | [chosen sheet](b/images/01-specimen-1.jpg) | [tokens](b/tokens.json) | [table](b/derivation.md) | [1](b/screen-1.png), [2](b/screen-2.png) |

## Limits

- Each product has five generated images, not about seven. The four event-state image edits failed with the image tool's quota error, so those states exist only in the scene tables and HTML.
- The builder checked its own tone match. An independent judgment is still open.
- Color and contrast, literal colors, and `px` use in the HTML were rechecked by script after the run. Usability was not tested.

The session's own list of unclear points in the documents is in [notes](notes.md).
