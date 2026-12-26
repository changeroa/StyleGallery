---
type: Domain Guide
title: UI Verification Sources And Scope
description: Which literature (Carbon, GOV.UK, NN/g, Steve Krug) the UI Verification criteria come from, how far each applies, and how to resolve conflicts between them.
aliases: ["ui verification sources", "carbon empty states", "gov.uk error message", "nn/g heuristics", "근거 문헌", "적용 범위", "UI 검증 근거", "근거 문헌과 적용 범위"]
questions: ["Which sources back the UI verification criteria and how far do they apply?", "UI 검증 기준은 어떤 문헌에서 왔고 어디까지 적용되는가?"]
domain: design-verification
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-19
---

# UI Verification Sources And Scope

Primary role: source and applicability reference.

This page assumes the common verdict and evidence rules in [UI Verification](index.md) (scope and expected values, counting only executed checks as verification, the four verdicts, severity, and reporting) and does not repeat them. Do not judge from this page alone.

## Repository Boundary

Read this page only to explain where the criteria come from and how far they apply, or when criteria conflict. It is a summary and does not replace the originals. This page covers verification methods for product UI work and does not change reusable Layout pattern CSS or the StyleGallery repository's evidence-admission rules.

## Reusable Method

This document is used to explain which literature this domain's judgment criteria come from and how far they apply, or when criteria conflict. What follows is a summary and its applicability; it does not replace the originals. Links for checking tool capabilities are in each document's references section.

### 1. Basis for state guidance: which literature is followed, and how far?

The bodies of the five documents below were checked on 2026-09-21. This does not mean every linked sub-document was read.

IBM Carbon's Empty states (https://carbondesignsystem.com/patterns/empty-states-pattern/) presents a pattern that designs the reason for an empty screen and a context-appropriate next action, and has an empty table replace even its header and footer. Do not widen it into a rule that search and filters with real function must always be removed. Carbon also lists the needs-setup state under its error-management types, so do not claim that "incomplete setup is never an error according to the literature." What matters is an explanation and resolution path that fit the cause.

The GOV.UK Design System's Error message (https://design-system.service.gov.uk/components/error-message/) is guidance for the input-validation error component. It keeps the user's answers, links the message to the input to fix, and does not make eligibility, permission, or service problems look like input mistakes. Do not read this guidance as forbidding all outage notices or as hiding errors, and do not mechanically apply its detailed English phrasing rules to Korean copy.

Jakob Nielsen and NN/g's 10 Usability Heuristics (https://www.nngroup.com/articles/ten-usability-heuristics/) are used as review lenses: communicating status, the user's language, control and recovery, consistency, error prevention, reducing memory load, efficiency for different skill levels, cutting unnecessary information, understanding and recovering from errors, and task-focused help. They are not an implementation spec that adds ten features to every screen.

NN/g's Cognitive Walkthroughs (https://www.nngroup.com/articles/cognitive-walkthroughs/) review, step by step from the perspective of an unfamiliar user doing a concrete task, whether an action is needed, whether it is discovered, whether its result is predictable, and its feedback. It is an expert review and is not the same as evidence of real user behavior. Do not mandate a heavy procedure for familiar, simple operations.

The GOV.UK Service Manual's Using moderated usability testing (https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing) observes actual or likely users performing realistic tasks, does not hint at answers in the task or have the moderator teach the path, and considers assistive technology and the usage environment.

Per-state request contracts, verifying that there are no unnecessary calls, distinguishing saved readiness from drafts, reviewing cache and response races, and per-target condition judgment are not direct instructions from the literature above. They are this domain's engineering application to prevent mismatches between screen and behavior in real products. Required fields, approval steps, refresh timing, and access policy for existing data are decided by the product's own requirements.

### 2. Basis for the usability review: what was taken from Krug's book?

The usability review is an independent practical review procedure based on Steve Krug's book, not an official skill or certification scheme of the author.

- [O'Reilly's *Don't Make Me Think!: A Common Sense Approach to Web Usability, Second Edition*](https://learning.oreilly.com/library/view/dont-make-me/0321344758/): the Introduction and chapters 1 to 12 were read with legitimate access and compared with the existing procedure. No original text was copied; only actionable principles were summarized.
- [The author's book page](https://sensible.com/dont-make-me-think/): used to check the scope of the Revisited edition and later editions.
- [The Revisited table of contents published by the author](https://sensible.com/downloads/DMMT-Revisited-TableOfContents.pdf): checks the topic structure of mobile coverage and later editions. The table of contents alone does not prove detailed claims or numeric criteria.
- [The sample chapter 4 published by the author](https://sensible.com/downloads/DMMT-Revisited-sample-chapter.pdf): confirms from public material the principle of looking at the difficulty and uncertainty of choices rather than click counts.
- [The author's testing materials](https://sensible.com/download-files/): check the current moderator script and observer materials when designing real user tests.

The key points reflected from each chapter are as follows.

- Chapter 1: make pages self-evident where possible, otherwise at least quickly self-explanatory, and remove unnecessary questions.
- Chapter 2: users scan rather than read closely, take the first plausible choice rather than the optimal one, and proceed by trial and error rather than full understanding.
- Chapter 3: check a hierarchy that shows importance, grouping, and containment, familiar conventions, clearly defined areas, click cues, and low visual noise.
- Chapter 4: look at the clarity of each choice, confidence while progressing, and the cost of a wrong choice rather than click counts.
- Chapter 5: cut content-free welcome and self-praise copy and long instructions, and prefer self-explanatory UI.
- Chapter 6: look at persistent navigation, page names, current location, search, and independent wayfinding for lower levels and deep pages.
- Chapter 7: home and landing screens must explain, within the big picture, identity, value, scope of offering, starting points, and the search, sign-up, and sign-in entry points relevant to the product.
- Chapter 8: turn personal and professional tastes, conflicts among stakeholders, and average-user assumptions into observable questions about a specific user, task, and context, and settle debates with small tests.
- Chapter 9: distinguish focus groups from usability tests, and prefer small, early, repeated observation over large, last-minute studies.
- Chapter 10: look at whether hidden costs or support, unnecessary effort, and fake care drain users' goodwill, and regain trust with honest help and recovery.
- Chapter 11: accessibility is a precondition of usability. Distinguish automated checks from real access, and check semantic structure, labels, alt text, skip links, keyboard, and reading order.
- Chapter 12: rather than meeting a boss's or stakeholder's risky demand with an absolute ban, find the purpose behind it, offer a better alternative, and decide with real testing. Excessive personal-data requests and visual showmanship are cases that apply this principle.

Historical examples from the second edition, such as specific sites, Flash, image maps, and exact placement or word counts, are not fixed rules for current products; apply the principles according to current platform conventions and accessibility standards. The default viewports, the four severity levels, the finding format, the evidence statuses, and the re-verification procedure are operating choices made by this domain and are not presented as direct quotations from the book, an official scoring sheet, or a validated conversion-improvement formula.

For requests to compare specific sentences or chapter content of the book exactly, re-check the legitimately provided original and explain only the range checked. Do not include long original passages or reconstructions that substitute for the book.

## Opinionated Guidance

The question order, tables, and example values on this page are this domain's practical proposals. Take the actual pass criteria from requirements, existing decisions, and agreed product behavior; when they conflict with these proposals, follow the product decision and note the difference in the report.

## Platform-Specific Guidance

The default target is web UI running in a browser. The default responsive range (1440×900 and 390×844 CSS px, plus light and dark pairs when supported) follows the common rules in [UI Verification](index.md). When a comparison with native platform conventions is needed, also read [Platform Guides](../platform-guides/index.md), and do not use a mobile-size check as proof of real-device keyboard or touch behavior.

## Unsupported Absolutes

Do not cite these summaries as direct instructions from the literature. This domain's engineering application (request contracts, cache and race review, and similar) is this domain's judgment, not the literature's.

## Verification Contract

Record each required check item from applying this page as pass, fail, unverified, or not applicable, and keep source-traced results separate from executed and observed results. Accept only verdict evidence produced after the target source was last modified. `scripts/validate-domains.mjs` checks this page's structure and membership.

## Source, License, And Attribution

Locally authored. Adapted to the repository's document conventions and translated into English from `references/sources.md` (2026-11-23 revision) of the `ui-verification` verification bundle maintained by the StyleGallery owner, written in Korean; the judgment criteria in the body are unchanged. External literature is summarized, not copied; per-source applicability is in [UI Verification Sources And Scope](sources.md). Documentation is licensed under [CC BY 4.0](../docs/LICENSE-CC-BY-4.0.txt).

## IA Navigation

Parent: [UI Verification](index.md).
Next: [StyleGallery Domains](../DOMAINS.md).
