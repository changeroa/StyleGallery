---
type: Domain Guide
title: Data And Evidence Display
description: Choose a table, chart, or sentence for a figure and show it without misleading.
aliases: ["data display","chart choice","honest axis","uncertainty display","데이터 표현","증거 표현"]
questions: ["What question must the reader answer with this figure, and which form shows the answer without misleading?","이 수치로 사용자가 답할 질문은 무엇이고, 어떤 꼴이 그 답을 속이지 않고 보이는가?"]
domain: visual-design
lifecycle: experimental
provenance_kind: local
---

# Data And Evidence Display

Primary role: form and honesty guide for figures and evidence.

Question to answer: **What question must the reader answer with this figure, and which form shows the answer without misleading?**

## Repository Boundary

This page owns the choice of form and the honesty of the display. It links to the owners of related decisions and does not restate them:

- Table sorting, header cells, and `aria-sort`: [Data Table Interaction](data-tables.md).
- Panel arrangement: [Dashboard Recipe](../../recipes/dashboard.md).
- Chart accessibility principles: [HIG Universal Principles](../../platform-guides/hig-universal-principles.md).
- States of an uncertain request: [Loading, Progress, And Feedback](../../design-engineering/loading-and-feedback.md).

## Reusable Method

Each decision marks its statements. **Book** is a claim found in the cited chapter, restated in our words. **Our judgment** is a choice this repository made; it has not been tested on screens or users. A sentence under Fits when, Does not fit when, If misused, or Check that carries no label is our judgment. The three main authors support different parts, so several decisions rest on one book.

### 1. Choose The Form

- **Decide:** table, chart, or sentence. **Book:** tables are strong for exact values and lookup; charts are strong for trends, exceptions, and comparing groups. **Our judgment:** write the question in one sentence first.
- **Fits when:** the question can be written as one sentence.
- **Does not fit when:** there is a single number, where **our judgment** prefers text; or there are two questions, which need two figures.
- **If misused:** readers of the chart keep pressing download.
- **Check:** have someone answer from the figure alone and record time and wrong answers.
- **Basis:** **Book:** Stephen Few, in *The Encyclopedia of Human-Computer Interaction*, 2nd edition (year unverified), chapter 35, introduction and section 35.2. One book. **Our judgment:** question first.

### 2. Keep Axes And Areas Honest

- **Decide:** where the axis starts and what the filled area means. **Book:** filled area must be proportional to the value, so bars start at zero.
- **Fits when:** bars and filled areas.
- **Does not fit when:** the mark is a point or a line. **Book:** points and lines are read by position and do not require zero, and for a small change, plot the difference instead of cutting the axis (Wilke, chapter 17).
- **If misused:** a 2% rise in sales looks doubled.
- **Check:** compare the ratio of bar lengths with the ratio of values. Cover the numbers and ask how many times larger one looks.
- **Basis:** **Book:** Claus O. Wilke, *Fundamentals of Data Visualization*, 2019, chapter 17 (one book for the bar rule); Kieran Healy, *Data Visualization: A Practical Introduction*, 2nd edition web manuscript (year unverified), chapter 1, showing that a sound axis can still mislead.

### 3. State What Was Counted

- **Decide:** what appears next to the figure. **Our judgment:** what was counted, the denominator, the period, the time of the last update, and what is missing.
- **Fits when:** any metric used for a decision.
- **Does not fit when:** the number is decoration; remove the number instead.
- **If misused:** a "churn spike" is really a change of denominator.
- **Check:** ask a first-time reader to state the denominator and the period.
- **Basis:** **Our judgment:** the list. The prompt for it is a case in Healy, chapter 1.

### 4. Label The Data Directly

- **Decide:** where names go. **Book:** prefer direct labels to a legend, and repeat color with shape or label.
- **Fits when:** there are few groups and room for names.
- **Does not fit when:** there are fifty names. **Book:** label only what you discuss and give the rest in a table (Wilke, chapter 19).
- **If misused:** **Book:** a reader with color vision deficiency cannot tell the lines apart (Wilke, chapters 19 and 20). **Our judgment:** labels overlap on a phone.
- **Check:** grayscale, a color vision simulation, and WCAG 1.4.1.
- **Basis:** **Book:** Wilke, chapters 19 and 20; Healy, chapter 1, on stacked bars.

### 5. Show Uncertainty

- **Decide:** how a value that can be wrong is written. **Book:** a single point is read as an exact value; a frequency such as "1 in 10" or a range reads better. **Our judgment:** draw unknown differently from zero.
- **Fits when:** forecasts, estimates, and results produced by AI.
- **Does not fit when:** the probability would not change the decision (**our judgment**).
- **If misused:** "arrives 14:07" is read as a promise.
- **Check:** ask whether it can be wrong and by how much.
- **Basis:** **Book:** Wilke, chapter 16. One book.

### 6. Decide How Much To Strip Away

- **Decide:** what decoration stays. **Our judgment:** strip a screen that is read every day; a figure seen once and meant to be remembered may use imagery tied to its subject. Do not use 3D.
- **Fits when:** how often the screen is read is known.
- **Does not fit when:** removal is treated as always right.
- **If misused:** **Book:** an axis is so faint that the points float (Wilke, chapter 23).
- **Check:** remove elements one at a time and find where answers slow down.
- **Basis:** **Book:** Few, chapter 35; Wilke, chapter 23; Healy, chapter 1. These disagree with each other. **Our judgment:** the conditions.

## Opinionated Guidance

Write the reader's question, then the denominator and period, before choosing any chart. This order is our judgment.

## Platform-Specific Guidance

On narrow screens direct labels collide first; label the selected series and keep the values available in a table. See [Platform Guides](../../platform-guides/index.md) for platform chart conventions.

## Unsupported Absolutes

A chart is not always better than a table. A zero baseline does not make a figure honest by itself. Removing decoration does not prove faster reading.

## Verification Contract

A use of this page succeeds when the question, the counted basis, and the uncertainty are written down and a reader answers the question correctly from the display. These checks are proposals; this page records no executed study.

## Source, License, And Attribution

Locally authored synthesis. The cited works were read selectively, only in the chapters or sections named, and no sentence, table, or figure from them is reproduced. Addresses: [HCI encyclopedia](https://ixdf.org/literature/book/the-encyclopedia-of-human-computer-interaction-2nd-ed), [Wilke](https://clauswilke.com/dataviz/), [Healy](https://socviz.co/).

## IA Navigation

Parent: [Visual Design](../index.md).
Next: [Data Table Interaction](data-tables.md).
