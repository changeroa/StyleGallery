---
type: Domain Guide
title: Emoji And Icon Anti-Patterns By Model
description: Observed cases of odd emoji and icon use in AI-made screens, grouped by model and by code versus image generation, with how to spot each anti-pattern, what to use instead, when emoji are fine, and unverified prompt lines.
aliases: ["emoji icons","AI emoji slop","icon anti-patterns","emoji by model","이모지 안티패턴","아이콘 안티패턴","모델별 이모지"]
questions: ["Why does an AI-made screen have emoji everywhere?","Which emoji and icon problems have been observed for GPT, Claude, and Gemini?","AI가 만든 화면의 이상한 이모지·아이콘은 어떻게 알아보고 무엇으로 바꾸나?"]
domain: design-verification
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-26
---

# Emoji And Icon Anti-Patterns By Model

Primary role: review reference for emoji and icon misuse in AI-made interfaces and images.

## Repository Boundary

This page records observed cases and review questions. It adds no detection rule or threshold; the machine rule stays `slop.emoji-icons` in the [AI-Slop UI Anti-Patterns](anti-patterns.md) catalog. It ships no icons and no third-party screenshots.

## Reusable Method

Name the information each emoji or icon is meant to carry, check the screen against the five anti-patterns, then keep it, replace it, or remove it. Check generated images the same way.

## How To Read The Cases

Each case is something one result shows. A handful of cases cannot say how often a model does this, how models compare, or what a model does by nature.

- A model and version are written only where the source states them. For commits, the source is the co-author line, which says the model took part, not that it chose every line.
- Whether the person asked for the emoji is not known unless the case says so.
- "Model unverified" (모델 미확인) means the source does not name a model.
- Every link below was opened on the checked date.

## Cases By Model

Claude, GPT, and Gemini each have a code-screen slot and an image-generation slot.

### Claude: code screens

| Source | Model and version | Published | Checked | What the source shows |
| --- | --- | --- | --- | --- |
| [doc-tools commit 8b0fc5a](https://github.com/major-NEELKAMAL/doc-tools/commit/8b0fc5a061b1) | Claude Opus 5.5 | 2026-12-15 | 2026-12-26 | Added buttons, links, and labels that each start with an emoji (`🔁 Change`, `✂️ Apply crop`, `🛡️ Privacy policy`). The commit title says adding emoji icons was the task. |
| [selim-academy commit 50f4bc9](https://github.com/elsayedselim09/selim-academy/commit/50f4bc916e14) | Claude Opus 5.5 | 2026-12-21 | 2026-12-26 | A redesign titled "unified SVG icons" whose added lines include quick-action chips and filter buttons that each start with an emoji. |
| [Hacker News comment 45872833](https://news.ycombinator.com/item?id=45872833) | Claude, version unverified (버전 미확인) | 2025-11-10 | 2026-12-26 | A commenter describes one posted site as having gradients and emoji, and attributes it to Claude Code from its commit co-author lines. |
| [Hacker News comment 44597780](https://news.ycombinator.com/item?id=44597780) | Claude, version unverified (버전 미확인) | 2025-07-17 | 2026-12-26 | A refresh button's self-drawn circular arrow had its arrowhead pointing at the center of the circle. This is a drawn icon, not an emoji. |

### Claude: image generation

Not applicable. Anthropic states that Claude [cannot generate or edit images](https://platform.claude.com/docs/en/build-with-claude/vision) (checked 2026-12-26). Images made through another tool from a Claude conversation belong to that tool's model.

### GPT: code screens

| Source | Model and version | Published | Checked | What the source shows |
| --- | --- | --- | --- | --- |
| [Deadlock-Bots commit ecea79f](https://github.com/EarlySalty/Deadlock-Bots/commit/ecea79f82275) | GPT 5.6 | 2026-07-14 | 2026-12-26 | A merge whose title says it adds audit log actions with emoji icons: the added action filter options starts with an emoji, and several options in a row share one (`📁` for three channel actions, `🔐` for three permission actions). |

### GPT: image generation

No verified case (확인한 사례 없음). Searched on 2026-12-26 in the OpenAI developer forum and Hacker News for: `image generation icons don't match labels`, `infographic wrong icons`, `infographic duplicate icons`, `image generation emoji in UI mockup`, `icons incorrect infographic image model`.

### Gemini: code screens

| Source | Model and version | Published | Checked | What the source shows |
| --- | --- | --- | --- | --- |
| [nexa-home-iot-commerce commit cb89e71](https://github.com/AlphaB135/nexa-home-iot-commerce/commit/cb89e7117d0b) | Gemini 3.5 Flash (Antigravity) | 2026-07-15 | 2026-12-26 | A badge beside a section heading starts with `🔥`, and the product card falls back to `🔌` for any product without its own drawing. |
| [govSim commit 69498a2](https://github.com/brbrainerd/govSim/commit/69498a2440b3) | Gemini 3.1 Pro | 2026-10-19 | 2026-12-26 | Replaces emoji with an SVG emblem component that maps several different emoji to one drawing (for example `⚖️`, `✂️`, `✍️`, and `📜` all become `scales`). |

### Gemini: image generation

No verified case (확인한 사례 없음). Searched on 2026-12-26 in the Google AI developer forum and Hacker News for: `image generation icons don't match labels`, `infographic wrong icons`, `infographic duplicate icons`, `image generation emoji in UI mockup`, `icons incorrect infographic image model`, and `Nano Banana icons wrong`.

### Other Models

No verified case (확인한 사례 없음) for a model outside these three. The searches above, run on 2026-12-26 with the same terms, were not aimed at other models.

### Model Unverified

| Source | Model and version | Published | Checked | What the source shows |
| --- | --- | --- | --- | --- |
| [pontoao commit e67014d](https://github.com/manpito/pontoao/commit/e67014d91c2b) | Model unverified (모델 미확인); authored by the Jules agent | 2026-10-20 | 2026-12-26 | Every side-menu item gets an emoji in the icon slot. The commit title says colored icons were the task. |
| [edem2627-aldea commit f8cd1fc](https://github.com/mimove/edem2627-aldea/commit/f8cd1fc96342) | Model unverified (모델 미확인); co-authored by Codex | 2026-12-26 | 2026-12-26 | Map signs in a game screen each start with an emoji. |
| [StyleGallery generation trial](../examples/design-system-generation/README.md) | Model unverified (모델 미확인) | 2026-12-25 | 2026-12-26 | Every plant has the same leaf icon, although the specimen and the screen reference vary it by plant. |

## Anti-Patterns

### Emoji in the icon slot

- **Spot it:** a navigation item, button, list marker, or card holds an emoji where the rest of the product would draw an icon.
- **Why it matters:** the emoji brings its own color and style, ignores the text color and theme, and is read aloud by its Unicode name unless hidden.
- **Use instead:** one icon set drawn with `currentColor`, or a plain text label when no icon adds meaning. Hide decorative icons from assistive technology.
- **Cases:** pontoao, nexa-home-iot-commerce.

### Emoji on every heading and button

- **Spot it:** most headings, buttons, or options start with an emoji, so none of them stands out.
- **Why it matters:** the marks compete with the labels and with the primary action.
- **Use instead:** text labels, with hierarchy from size, weight, and space. Keep an icon only where it helps a user find or tell apart an action.
- **Cases:** doc-tools, selim-academy, Deadlock-Bots, edem2627-aldea.

### Picture that does not fit the meaning

- **Spot it:** read the label with the picture covered, then the picture alone. They suggest different things, or the drawing itself is wrong.
- **Why it matters:** the user may act on the picture.
- **Use instead:** an established icon for that action, checked at its real size, or no icon.
- **Cases:** Hacker News comment 44597780. No external case of a mismatched emoji glyph was verified.

### The same icon for different items

- **Spot it:** items whose meaning differs carry one identical picture.
- **Why it matters:** the picture uses space and tells nothing apart.
- **Use instead:** a picture that varies with the data, or none.
- **Cases:** the StyleGallery generation trial (IYEN-201), where every plant has the same leaf; Deadlock-Bots; govSim.

### Emoji that look different on each operating system

- **Spot it:** compare the screen on Apple, Google, Microsoft, and Linux fonts, or on the devices the product supports.
- **Why it matters:** color, style, and sometimes legibility change, so the designed tone does not hold.
- **Use instead:** SVG icons shipped with the product.
- **Cases:** no external case was verified in which a screen shown to be AI-made differed by operating system. Reports of the problem itself, without that link, are under [Reference Material](#reference-material).

## When Emoji Are Fine

These uses must stay within [`slop.emoji-icons`](anti-patterns.md), which reports an error when two or more navigation items, buttons, links, headings, list items, or sibling cards are or start with an emoji, on every page profile.

| Anti-pattern | Acceptable use |
| --- | --- |
| Emoji in the icon slot | None as an icon. A slot that stands for an interface action or category needs a drawn icon. |
| Emoji on every heading and button | Emoji that users typed, shown inside running text, or a single mark that does not reach the rule's count. |
| Picture that does not fit the meaning | None. A wrong picture is wrong wherever it appears. |
| The same icon for different items | A repeated status mark is fine when the items share that status; a mark meant to tell items apart is not. |
| Emoji that look different on each operating system | Emoji that are the user's own content, where the platform's own rendering is expected. |

The rule as written also flags an emoji picker or reaction bar built from buttons. This page grants no exception to it.

## Prompt Lines

Unverified proposals (미검증 제안): none of these lines has been tested for effect. The cases do not show a difference between models that would justify different wording, so the lines are shared.

| Model | Code screens | Image generation |
| --- | --- | --- |
| Claude | Do not use emoji as icons or heading decoration; use one SVG icon set with `currentColor`, give different items different icons or none, and keep emoji only in user-written text. | None: Claude does not generate images. |
| GPT | Same line as Claude. | Common sentence (no model case): Draw no emoji; use one consistent icon style, make each icon match its label, and never repeat one icon for different items. |
| Gemini | Same line as Claude. | Common sentence (no model case): the GPT image line. |

## Reference Material

These give advice, generalize, or report a problem without showing an AI-made result. They are not counted as cases.

- [Hacker News comment 44514983](https://news.ycombinator.com/item?id=44514983) (2025-07-09): says several assistants add emoji when a prompt asks for something flashy.
- [Hacker News comment 48549181](https://news.ycombinator.com/item?id=48549181) (2026-06-16): suggests telling Claude to remove emoji; the writer says it is untested.
- [GitBuddy issue 31](https://github.com/Sandipxg/GitBuddy/issues/31) (2026-12-16): asks to replace emoji program icons because they render differently on every OS.
- [HA-Floorplanner issue 864](https://github.com/BuRnEd4AiM/HA-Floorplanner/issues/864) (2026-12-08): reports platform differences and theme mismatch for emoji icons.
- [momentmarkt issue 97](https://github.com/momentmarkt/momentmarkt/issues/97) (2026-04-25): reports inconsistent rendering across iOS and Android.

## Opinionated Guidance

When no drawing tells the reader more than the label does, leave the label alone.

## Platform-Specific Guidance

Emoji glyphs differ across Apple, Google, Microsoft, and Linux fonts, so judge an emoji on the platforms the product supports and not from one capture.

## Unsupported Absolutes

The cases do not show that any model uses emoji by nature, how often it does, or that one model is better than another. They do not show that every emoji in a product is a defect.

## Verification Contract

A reviewer opens each case link and compares it with its row. A case whose link does not open or does not show what the row says is removed. This page measures nothing about frequency.

## Source, License, And Attribution

Locally authored. The cases are linked and described in this page's words; no third-party capture, code, or text is copied.

## IA Navigation

Parent: [UI Verification](index.md).
Next: [AI-Slop UI Anti-Patterns](anti-patterns.md).
