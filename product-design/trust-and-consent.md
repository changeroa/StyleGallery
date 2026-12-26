---
type: Domain Guide
title: Trust And Consent
description: Keep an offer something users would choose knowing the facts and can take back.
aliases: ["trust","consent","deceptive patterns","dark patterns","신뢰와 윤리","눈속임 설계"]
questions: ["Would users choose this offer if they knew the whole situation, and can they undo it?","이 제안은 사용자가 사정을 다 알았어도 고를 것이고, 물릴 수 있는가?"]
domain: product-design
lifecycle: experimental
provenance_kind: local
---

# Trust And Consent

Primary role: product design guide for trust, persuasion, friction, and harm.

Question to answer: **Would users choose this offer if they knew the whole situation, and can they undo it?**

## Repository Boundary

This page owns whether an offer is honest and reversible. It links to the owners of related decisions and does not restate them:

- Building undo: [Delete With Undo](../design-engineering/state-management/recipes/delete-undo.md).
- Wording of errors and empty screens: [Error Messages And Recovery Summaries](evidence-patterns/error-recovery.md), [Empty States And No Results](evidence-patterns/empty-states.md).
- Privacy and notification principles: [HIG Universal Principles](../platform-guides/hig-universal-principles.md).
- The checks made during a review: [Heuristic Usability Review](../design-verification/usability-review.md).
- Honesty in brand studies: [Brand Studies](../visual-design/brand-studies.md).

This page gives no legal requirements and makes no claim of legal or accessibility conformance. Ask the owner of those judgments.

## Reusable Method

Each decision marks its statements. **Book** is a claim found in the cited chapter, restated in our words. **Our judgment** is a choice this repository made; it has not been tested on screens or users. A sentence under Fits when, Does not fit when, If misused, or Check that carries no label is our judgment. The line between persuasion and deception rests heavily on one book.

### 1. Separate Trust From Trustworthiness

- **Decide:** what evidence the screen offers. **Our judgment:** give users something to check, and answer the total price, how to cancel, and whom to contact at the point where worry rises.
- **Fits when:** payment, personal data, and actions that cannot be undone.
- **Does not fit when:** color or badges are used to raise trust. **Book:** few studies have tested rules such as "finance means blue" (Cyr, chapter 38).
- **If misused:** eight certification logos and no way to learn how refunds work.
- **Check:** stop just before payment and ask what the total is and how to take it back.
- **Basis:** **Book:** Dianne Cyr, in *The Encyclopedia of Human-Computer Interaction*, 2nd edition (year unverified), chapter 38. One book. **Our judgment:** how it is applied.

### 2. Separate Persuasion From Deception

- **Decide:** whether the offer informs or manipulates. **Book:** lying, leaving out or obscuring so that people believe something false, pushing through emotion, and fair persuasion are different things. **Our judgment:** ask four questions: is it true, does refusing carry equal weight, would the user have chosen it knowing everything, and can it be reversed.
- **Fits when:** consent, sign-up and cancellation, scarcity messages, and defaults.
- **Does not fit when:** a single bright line is expected. **Book:** a taxonomy is a map, not a verdict (Brignull, chapter 13).
- **If misused:** "Agree to all" is a large button and refusal is gray text on a second screen.
- **Check:** list the steps and time for joining and for leaving side by side. After five seconds ask where refusal is. Compare any remaining quantity with real stock.
- **Basis:** **Book:** Harry Brignull, *Deceptive Patterns*, 2023, chapters 6, 12, 13, and 15. One book. **Our judgment:** the four questions.

### 3. Ask Whom The Friction Serves

- **Decide:** where to slow the user down. **Our judgment:** slowing is not harmful in itself.
- **Fits when:** confirming before a large sum is sent.
- **Does not fit when:** it makes cancellation hard. A preselected paid insurance is fast and still harmful.
- **If misused:** cancellation is possible only by telephone.
- **Check:** write next to each step who benefits from it.
- **Basis:** **Our judgment.** No book read for this page supports it.

### 4. Look For Harm In Advance

- **Decide:** who can be hurt, how the team would learn of it, and who can stop it. **Our judgment:** pair each growth metric with a harm metric.
- **Fits when:** features touching money, safety, reputation, or discrimination.
- **Does not fit when:** an incident is blamed on one screen. **Book:** incidents arise when several gaps line up (Shariat and Savard Saucier, chapter 1).
- **If misused:** **Book:** the deceptive variant can win an A/B test (Brignull, chapter 6). **Our judgment:** without a harm metric it is reported as a success.
- **Check:** read cancellation and refund reasons every quarter. See whether any feature was ever stopped.
- **Basis:** **Book:** Jonathan Shariat and Cynthia Savard Saucier, *Tragic Design*, 2017, chapter 1; Brignull, chapters 6 and 12; Sasha Costanza-Chock, *Design Justice*, 2020, chapter 2. **Our judgment:** the paired metric.

## Opinionated Guidance

Give refusal and cancellation the same size and a path no longer than acceptance, and preselect nothing that costs money. This is our judgment.

## Platform-Specific Guidance

Platforms set their own rules for permission requests, subscriptions, and purchases. Check [Platform Guides](../platform-guides/index.md) and the platform's current documents.

## Unsupported Absolutes

Friction is not always bad and fewer steps are not always good. Passing these questions does not prove that users trust the product or that a design is lawful.

## Verification Contract

A use of this page succeeds when the four questions have recorded answers, the join and leave paths are written side by side, and a person responsible for stopping the feature is named. These checks are proposals; this page records no executed study.

## Source, License, And Attribution

Locally authored synthesis. The cited works were read selectively, only in the chapters or sections named, and no sentence, table, or figure from them is reproduced. Addresses: [HCI encyclopedia](https://ixdf.org/literature/book/the-encyclopedia-of-human-computer-interaction-2nd-ed), [Deceptive Patterns](https://deceptive.design/book/contents/), [Tragic Design chapter 1](https://www.oreilly.com/library/view/tragic-design/9781491923603/ch01.html), [Design Justice chapter 2](https://designjustice.mitpress.mit.edu/pub/cfohnud7).

## IA Navigation

Parent: [Product Design](index.md).
Next: [Design Decision Sequence](design-decision-sequence.md).
