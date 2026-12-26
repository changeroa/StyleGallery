---
type: Domain Guide
title: Gestalt Visual Perception
description: Decide which gestalt cues make elements read as one unit, what reads as foreground, and what draws the eye.
aliases: ["visual perception","gestalt grouping","figure and ground","preattentive emphasis","시지각","게슈탈트"]
questions: ["What on this screen looks like one group, what comes forward, and why?","이 화면에서 무엇이 한 덩어리로, 무엇이 앞으로 보이며, 그 까닭은 무엇인가?"]
domain: visual-design
lifecycle: experimental
provenance_kind: local
---

# Gestalt Visual Perception

Primary role: visual perception guide for grouping, depth, emphasis, and memory load.

Question to answer: **What on this screen looks like one group, what comes forward, and why?**

## Repository Boundary

This page owns why elements look grouped, forward, or urgent. It links to the owners of related decisions and does not restate them:

- Color contrast values: [Dark-Mode Contrast](../design-verification/evidence-patterns/dark-mode-contrast.md).
- Grouping form controls with `fieldset`: [Persistent Form Labels](../product-design/evidence-patterns/form-labels.md).
- Platform grouping principles: [HIG Universal Principles](../platform-guides/hig-universal-principles.md).
- Scanning checks during a review: [Heuristic Usability Review](../design-verification/usability-review.md).
- Building spacing in CSS: [Layout](../layout/index.md).
- Deciding arrangement: [Composition](composition.md).

## Reusable Method

Each decision marks its statements. **Book** is a claim found in the cited chapter, restated in our words. **Our judgment** is a choice this repository made; it has not been tested on screens or users. A sentence under Fits when, Does not fit when, If misused, or Check that carries no label is our judgment.

Gestalt is a framework that organizes observed phenomena; it is not an explanation of their cause. **Book:** Jeff Johnson, *Designing with the Mind in Mind*, 2nd edition, 2014, chapter 2.

### 1. Choose The Grouping Signal

- **Decide:** which signal says that items belong together. **Book:** proximity, similarity, a shared border, and a connecting line each make items read as one group. **Our judgment:** use one signal as the main one and escalate in this order: spacing, alignment, faint fill, border, rule.
- **Fits when:** relationship is meaning, as in forms, lists, and settings.
- **Does not fit when:** signals say different things. **Book:** some signals overpower others (Healy, chapter 1).
- **If misused:** a label reads as belonging to the field below it; card borders multiply until the grouping disappears.
- **Check:** replace the wording with gray bars, ask someone to draw the groups, and compare with the real groups. At 320px width and 200% enlargement, measure that space inside a group stays smaller than space between groups.
- **Basis:** **Book:** Johnson, chapter 2; Stephen Few, in *The Encyclopedia of Human-Computer Interaction*, 2nd edition (year unverified), section 35.3; Kieran Healy, *Data Visualization: A Practical Introduction*, 2nd edition web manuscript (year unverified), chapter 1; Patrick J. Lynch and Sarah Horton, *Web Style Guide*, 4th edition, 2016, chapter 8. **Our judgment:** the escalation order.

### 2. Separate Front From Back

- **Decide:** what sits in front and what stays as background. **Book:** small and overlapping things appear in front, and the gap between elements also becomes a shape.
- **Fits when:** the previous screen must remain as context, as with dialogs and menus.
- **Does not fit when:** the new task is long and the previous screen is not needed. **Our judgment:** open a new screen instead of layering.
- **If misused:** the stripes between cards are seen before the cards; the screen behind competes with the dialog.
- **Check:** blur the screen heavily and see which mass reads as the front.
- **Basis:** **Book:** Johnson, chapter 2; *Web Style Guide*, chapter 8; Rune Madsen, *Programming Design Systems*, web edition (year unverified), "Figure and ground."

### 3. Spend Emphasis Sparingly

- **Decide:** what must be seen at a glance. **Book:** a single differing attribute is noticed immediately, before the eye scans item by item. **Our judgment:** write down what must be noticed and reserve that attribute for it.
- **Fits when:** errors, deadlines, and new notifications.
- **Does not fit when:** everything on the screen is urgent. **Book:** if everything is emphasized, nothing is (*Web Style Guide*, chapter 8).
- **If misused:** badges, discount prices, and errors share one red and the real error is missed.
- **Check:** show the screen for five seconds and ask what is urgent. Ask again with real data that carries twelve badges.
- **Basis:** **Book:** Healy, chapter 1; Few, section 35.3; *Web Style Guide*, chapter 8; Claus O. Wilke, *Fundamentals of Data Visualization*, 2019, chapters 4 and 20. **Our judgment:** reserving an attribute.

### 4. Reduce What Must Be Remembered

- **Decide:** what has to be compared side by side. **Book:** working memory is small, so keep the things being compared visible together. **Our judgment:** reduce recall and eye travel, which is a different goal from reducing the number of elements.
- **Fits when:** plan comparison and multi-step forms.
- **Does not fit when:** it is read as "less is always easier." **Book:** an experiment found the most stripped-down chart harder to read (Healy, chapter 1).
- **If misused:** plans are split into tabs and the reader has to memorize the previous price.
- **Check:** count returns to a previous view and values copied wrongly.
- **Basis:** **Book:** Few, section 35.3; Wilke, chapter 20; Healy, chapter 1.

## Opinionated Guidance

Start with spacing and alignment and add a container only when they fail to carry the group. This order is our judgment.

## Platform-Specific Guidance

Grouping by proximity changes when content reflows: check the narrow layout and enlargement separately. See [Platform Guides](../platform-guides/index.md) for platform grouping conventions.

## Unsupported Absolutes

No signal wins in every context. Naming a Gestalt principle does not prove that readers see the intended group. Fewer elements do not prove less effort.

## Verification Contract

A use of this page succeeds when the intended groups, the front layer, and the one urgent item are written down and the checks above reproduce them on the built screen. These checks are proposals; this page records no executed study.

## Source, License, And Attribution

Locally authored synthesis. The cited works were read selectively, only in the chapters or sections named, and no sentence, table, or figure from them is reproduced. Addresses: [Johnson chapter 2](https://www.oreilly.com/library/view/designing-with-the/9780124079144/xhtml/CHP002.html), [HCI encyclopedia](https://ixdf.org/literature/book/the-encyclopedia-of-human-computer-interaction-2nd-ed), [Healy](https://socviz.co/), [Web Style Guide](https://webstyleguide.com/), [Madsen](https://programmingdesignsystems.com/), [Wilke](https://clauswilke.com/dataviz/). Colin Ware's work on perception was not read; this page reaches it only through Few and Healy.

## IA Navigation

Parent: [Visual Design](index.md).
Next: [Composition](composition.md).
