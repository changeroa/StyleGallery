---
type: Domain Guide
title: Composition
description: Turn a decided priority into size, position, space, and grid, and know when to break the rule.
aliases: ["composition","grid breaking","visual balance","rhythm and density","구성","화면 구성"]
questions: ["How does a decided priority become size, position, space, and grid, and when do you break the rule?","정해진 중요도를 크기·자리·여백·격자로 어떻게 바꾸고, 언제 규칙을 어기는가?"]
domain: visual-design
lifecycle: experimental
provenance_kind: local
---

# Composition

Primary role: visual composition guide from decided priority to arrangement.

Question to answer: **How does a decided priority become size, position, space, and grid, and when do you break the rule?**

## Repository Boundary

This page owns how an already decided priority becomes visible. It links to the owners of related decisions and does not restate them:

- Grid and flex declarations, scroll ownership, and pattern choice: [Layout Decision Tree](../guides/decision-tree.md), [Layout Brief Template](../guides/layout-brief.md), [Layout Pattern Catalog](../CATALOG.md).
- Deciding the priority itself: [Design Decision Sequence](../product-design/design-decision-sequence.md).
- The pass condition before making images: [Harmony Evaluation](../quality/gates/harmony-evaluation.md).
- Detecting lopsided screens and monotonous rhythm: [generated-screen tells](../design-verification/anti-patterns.md).
- Density values for Korean commerce pages: [Korean Service Direction](directions/korean-service.md).

Grouping and emphasis as perception belong to [Gestalt Visual Perception](visual-perception.md).

## Reusable Method

Each decision marks its statements. **Book** is a claim found in the cited chapter, restated in our words. **Our judgment** is a choice this repository made; it has not been tested on screens or users. A sentence under Fits when, Does not fit when, If misused, or Check that carries no label is our judgment. Sources disagree more here than elsewhere, so read the condition with each rule.

### 1. Show Rank As A Visible Difference

- **Decide:** what is first, second, and later on screen. **Book:** differences in size, weight, color, and position read as importance, and it helps to begin by changing one attribute per level.
- **Fits when:** a screen with one decision has one focal point.
- **Does not fit when:** a dashboard serves several tasks. **Our judgment:** give each region one focal point. **Book:** when the rank itself is undecided, drawing cannot fix it (*Web Style Guide*, chapter 8).
- **If misused:** two primary buttons compete; text looks like a heading but a screen reader announces plain text.
- **Check:** ask what three things were seen first and compare with the written rank. Compare with the heading structure.
- **Basis:** **Book:** Patrick J. Lynch and Sarah Horton, *Web Style Guide*, 4th edition, 2016, chapters 8 and 9; Alex Hass, *Graphic Design and Print Production Fundamentals* (BCcampus), 2015, section 3.3; Andy Clarke, *Art Direction for the Web*, 2019, chapter 6.

### 2. Choose A Grid And Break It

- **Decide:** the number of columns and what may leave the grid. **Book:** the grid comes from the content: one column for long text, several for several kinds of content, modules for varied pieces. **Our judgment:** repeated work follows convention and alignment, narrative pages may offset, and a break happens in one place and clearly.
- **Fits when:** content has recurring relationships.
- **Does not fit when:** cards would be invented to fill empty cells.
- **If misused:** a few pixels of offset read as a mistake; on a narrow screen secondary text comes before the body.
- **Check:** **Book:** design for the worst case (Boulton, chapter 24). **Our judgment:** break it with the longest title, a missing image, 200% text, and 320px width.
- **Basis:** **Book:** Mark Boulton, *Designing for the Web*, 2009, chapters 23 and 24; Hass, section 3.4; Rune Madsen, *Programming Design Systems*, web edition (year unverified), geometric composition; Clarke, chapter 6; *Web Style Guide*, chapter 8. **Our judgment:** the conditions that separate convention from offset.

### 3. Balance The Page

- **Decide:** symmetrical or asymmetrical. **Book:** symmetry reads calm and asymmetry reads energetic; simple content suits symmetry and varied content suits asymmetry. **Our judgment:** balance the pull on the eye, which equal pixel widths do not guarantee.
- **Fits when:** the content type is known.
- **Does not fit when:** symmetry is used as a beauty score. **Book:** on real web pages that relationship was weak (Tractinsky, section 19.2.1).
- **If misused:** one side is empty for no reason.
- **Check:** blur the screen and see whether the first-priority item sits near the center of weight or the starting point. Repeat with real photos and text.
- **Basis:** **Book:** Clarke, chapter 6; Hass, section 3.4; Noam Tractinsky, in *The Encyclopedia of Human-Computer Interaction*, 2nd edition (year unverified), section 19.2.1.

### 4. Leave Looking Room And Crop

- **Decide:** where a person or movement faces and how each image may be cropped. **Book:** space on the side a subject faces leads the eye there. **Our judgment:** record a crop anchor for every image.
- **Fits when:** photos of people or products sit beside text.
- **Does not fit when:** it is treated as a fixed gaze map. The chapters read for this page do not support F-shaped or similar maps.
- **If misused:** on a narrow screen the subject looks off the page; mirroring the image flips letters and logos.
- **Check:** place the crops for each width side by side.
- **Basis:** **Book:** Boulton, chapter 21; Madsen, composition; *Web Style Guide*, chapter 8. **Our judgment:** the recorded crop anchor.

### 5. Set Rhythm And Density

- **Decide:** what repeats and how much is visible at once. **Our judgment:** repeat components and spacing while varying section length and openings. Density means the number of judgments that can be compared on one screen, which smaller type does not by itself increase.
- **Fits when:** repeated comparison work is dense and first-time understanding is looser.
- **Does not fit when:** spacing habits from another market are copied unchanged; see the Korean density values linked above.
- **If misused:** a table gains space and a comparison splits across two screens.
- **Check:** run the same task at two densities and compare scrolling, mistaken presses, and time. Keep pointer targets at least 24 by 24 CSS px, or meet one of the exceptions in WCAG 2.2 success criterion 2.5.8 (Target Size, Minimum, Level AA).
- **Basis:** **Book:** Hass, sections 3.3 and 3.4; *Web Style Guide*, chapter 8. **Our judgment:** both rules under Decide.

## Opinionated Guidance

Settle the rank in words before drawing, and change one attribute at a time until it reads. This order is our judgment.

## Platform-Specific Guidance

Narrow screens need their own reading order, and a complex arrangement may not survive them. See [Platform Guides](../platform-guides/index.md) for platform conventions.

## Unsupported Absolutes

The golden ratio is not used as a basis for any decision here; the sources dispute it. No grid, symmetry, or density is correct for every task.

## Verification Contract

A use of this page succeeds when the written rank matches what a viewer reports seeing first and the arrangement survives long text, missing images, enlarged text, and narrow width. These checks are proposals; this page records no executed study.

## Source, License, And Attribution

Locally authored synthesis. The cited works were read selectively, only in the chapters or sections named, and no sentence, table, or figure from them is reproduced. Addresses: [Web Style Guide](https://webstyleguide.com/), [BCcampus textbook](https://opentextbc.ca/graphicdesign/), [Clarke](https://www.smashingmagazine.com/printed-books/art-direction-for-the-web/), [Boulton](https://designingfortheweb.co.uk/), [Madsen](https://programmingdesignsystems.com/), [HCI encyclopedia](https://ixdf.org/literature/book/the-encyclopedia-of-human-computer-interaction-2nd-ed).

## IA Navigation

Parent: [Visual Design](index.md).
Next: [Data And Evidence Display](evidence-patterns/data-display.md).
