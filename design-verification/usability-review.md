---
type: Domain Guide
title: Krug Usability Review
description: Review where users scanning a screen must stop and think before their first choice, using principles adapted from Steve Krug, as a heuristic review rather than user research.
aliases: ["usability review", "heuristic review", "dont make me think", "사용성 리뷰", "휴리스틱 리뷰", "Krug 원칙", "첫 선택", "훑어보기"]
questions: ["Where does a screen make users stop and think before their first choice?", "사용자가 화면을 훑어보고 첫 선택을 하는 데 불필요한 생각이 드는 곳은 어디인가?"]
domain: design-verification
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-19
---

# Krug Usability Review

Primary role: heuristic usability review procedure.

This page assumes the common verdict and evidence rules in [UI Verification](index.md) (scope and expected values, counting only executed checks as verification, the four verdicts, severity, and reporting) and does not repeat them. Do not judge from this page alone.

## Repository Boundary

This page is an expert heuristic review procedure. Real user observation belongs to [Moderated Usability Testing](usability-user-testing.md), and quality criteria for design claims belong to [HCI evaluation](../quality/evidence/hci-evaluation.md) in [Quality](../quality/index.md). This page covers verification methods for product UI work and does not change reusable Layout pattern CSS or the StyleGallery repository's evidence-admission rules.

## Reusable Method

This document is used to look at a real UI, URL, screenshots, or design mockups with Steve Krug's Don't Make Me Think principles and find the unnecessary thinking users spend to understand a screen and choose the next action. Users often scan a page instead of reading it closely, press the first plausible choice instead of comparing every option, and proceed without fully understanding how things work. Do not use it when only a book summary, pixel-difference comparison, functional testing, or accessibility certification is requested.

Write each finding as a chain: the cue on the screen, the question the user must resolve, the task impact, a concrete fix, and the confirmation condition. The procedure below is this bundle's operating standard, not an official scoring sheet made by the author.

### 1. Need: What must be understood or verified?

#### Scope and input: which user and which task are reviewed?

Learn the user goal, target screens, user type, and device from the conversation. If missing information does not block progress, write the assumption in one line and proceed; if there is no URL or screen material at all, ask only for the target.

The basic unit is the user's task. Define it like "change the date of an existing reservation and confirm the result," and do not treat opening every menu as a task. If the scope is wide, start with representative tasks, but do not drop the requested screens or flows.

Respect the existing product's users, terminology, brand, and design system. Do not remove the density or comparison information that a professional work tool needs merely because it looks complex.

| Input | Inspection scope | What to leave as unconfirmed |
| --- | --- | --- |
| Real URL or running app | Screens and allowed interactions, before and after states | Flows, permissions, and devices not visited |
| Screenshots or static mockups | Visible copy, layout, hierarchy, visual state | Click results, hidden content, actual focus and save behavior |
| Code only | Obtain a runnable screen, or raise implementation concerns | Any pass verdict on a screen before seeing it rendered |

### 2. Method: What evidence is gathered, and how?

#### Screen and flow observation: what does a first-time viewer press first?

1. Start from the first visible screen. Before reading code or searching hidden DOM, record the identity of the service and page, the current location, and the prominent next action. Do not assume users can discover features a developer knows about. When reviewing navigation, also check one deep page entered without passing through home.
2. Write down the first plausible choice, then operate it. From the label and visual cues a scanning user would likely press first, write the expected result and compare it with the actual result. Do not conclude that an element present in the DOM is also discoverable on screen.
3. Follow the task and its recovery. Look at entry, selection or input, completion confirmation, and related error and recovery states, and also check the cost when the first choice misses and the cues for going back. If there is search, filtering, or a form, include the empty results and validation errors the task needs.
4. Record the screen conditions. Note the URL or screen name, role, data state, viewport, and any needed reproduction steps.
5. Keep the evidence. Link the screenshot actually seen to each finding and describe the location. Separate the first screen from the relevant part, and do not judge text size or legibility from a single shrunken full-page image. If only existing material is available, note the attached image number and region.

At each step, ask the following four questions. Other documents in this domain also use these questions when following a first-time user's task.

1. Can the user tell what to do now?
2. Can the user find where to perform that action?
3. Can the user predict from the name and description whether it will produce the desired result?
4. After acting, can the user tell whether they progressed or failed?

#### Judgment criteria: which cue on the screen demands thought?

Do not force every criterion into a problem; report only items that connect to a screen cue and the task.

| Lens | What to check on the screen | Fix direction |
| --- | --- | --- |
| Instant understanding | Can users tell at a glance what it is and how to use it? If it is new or complex, is it explained by short copy, names, and layout alone? | Make it self-evident where possible, otherwise understandable quickly with minimal explanation. Prefer clear names over clever ones. |
| Scanning | Is importance reflected in prominence, are related items grouped, and is containment shown by visual nesting? Can users tell which areas to ignore and which to read? | Align emphasis, grouping, headings, and spacing with the real relationships, and reduce decoration, dividers, and repeated emphasis that do not serve the task. |
| Conventions and learning cost | Is there a reason to abandon a familiar convention? Is the new way understood without explanation, or worth more than its learning cost? | Prefer existing conventions; when innovation is needed, keep the value of existing cues and confirm with real users. |
| Operability | Can clickable things be told apart from information just by looking? Can icons, labels, and states predict the action and its scope? | Use explicit labels and consistent cues, and do not defer discovery to hover or trial and error. |
| Choices and information scent | Does the first plausible choice match the user's goal? Must users interpret internal abbreviations, product names, or categories? Does confidence that this is the right path persist after choosing? | Distinguish choices in the user's language and connect the next screen's title and state to the preceding label. Make the result of a wrong choice and its recovery predictable. |
| Burden of copy | Does content-free welcome or self-praise copy, or long instructions nobody reads, hide the core? | Cut copy aggressively and replace instructions with self-explanatory UI. Keep substantive content such as articles and reports, and information on cost, constraints, and recovery. |
| Location and wayfinding | On deep pages too, can users tell the site or product, page name, main sections, current location, and search or the way back? Do the entry label and the destination page name match? | Make persistent navigation and current-location signals consistent, and use breadcrumbs as a secondary aid. Review down to the lower levels on real screens. |
| Home and first start | Does a first-time visitor know what is offered, what they can do, and where to start? Do search, browse, sign-up, and sign-in entry points look like entry points? | Surface identity, core value, scope of offering, and starting points first, and prioritize so promotions do not cover the big picture. |
| Care and trust | Are prices, constraints, outages, or support paths hidden, or is unnecessary effort demanded for the service's convenience? Does a failure lose earlier effort? | Disclose conditions before the decision, keep input, and provide real help and honest state and recovery. |
| Personal data and exchange value | Is every required and optional input really needed for the task? Do users know what they get for giving the information? | Reduce both required and optional fields, and explain the reason for collection and the user's benefit close by. |

##### Extra checks by page type

- Home and landing: check whether identity, value offered, main content and features, target users, differentiators, and starting points come across in the first impression. If the proposition is not self-evident, give clear explanatory cues, and do not paper over it with a vague slogan or mission statement. Each time an item is added to home, weigh the cost to the overall hierarchy and the core starting points.
- Deep pages and navigation: as in the book's trunk test, cover home and check on an arbitrary lower page whether users can find the site or product identity, page name, main sections, local navigation, current location, and search or a way back. This does not mean every item is always required; check whether the wayfinding cues the current task needs remain independently.
- Forms, sign-up, and support: check that only needed information is requested, that formats are not over-enforced, that cost, constraints, outages, and contact methods are not hidden, and that input and recovery paths remain after an error. Confirm that help and FAQ cover real questions and are current.

Check mobile and accessibility for whether they block the task. Look for clipping, overlap, fixed elements covering content, small touch targets, hard-to-read text, and states distinguished by color alone. If a runnable environment exists, also check meaningful headings and the start of link text, DOM reading order, form label association, alt text, skip-to-content, text zoom, and whether the task can be done and recovered with the keyboard alone. Do not conclude accessibility compliance, contrast ratios, or real touch-target sizes from screenshots or automated checks alone; when quantitative criteria or certification are requested, verify the relevant standard and assistive technology separately.

##### Misjudgments to avoid

- Do not treat click count as an absolute criterion. Look at choice uncertainty, confidence while progressing, burden of repeated work, and real delay. Several clear choices can beat one ambiguous choice.
- Do not assume users read every line of copy, make the optimal choice, or understand exactly how a feature works.
- Do not judge that a user who succeeded through an unintended path used it wrongly. Distinguish whether that path causes inefficiency, error risk, missed feature discovery, or loss of control.
- Scrolling, long pages, many buttons, icons, and information density are not defects in themselves. There must be a concrete cue that obstructs the goal.
- Do not turn the book's historical examples or a specific layout or word count into fixed rules for every product. Prefer the existing design system and current platform conventions.
- Do not treat animation, strong visuals, or branding as defects in themselves. Judge whether they slow or hide the core task, or whether the experience itself is the product's value.
- Do not argue for or against a pattern based on team taste or an average user. Turn the debate into a question about a specific user, task, copy, and context, and resolve it with a small real user test if needed.
- Do not stop at "looks dated" or "make it cleaner." Do not count preferences that concern only prettiness as defects with a severity.
- Do not report that an agent answered within a few seconds as a measure of human comprehension speed.

### 3. Verification and use: What was confirmed, and which decision does it inform?

#### Evidence status and priority: how well is this finding confirmed?

"Both buttons say 'Continue' with no distinguishing explanation" is an observation; "users may confuse confirming the reservation with saving a draft" is an interpretation. Attach an evidence status to every finding.

Screen observation means a visual problem was directly confirmed on a specific screen and condition. Behavior reproduced means the operation and its result were confirmed and the reproduction steps recorded. Needs verification means there is a concern but the related state or user behavior was not confirmed; in that case propose a verification method and keep it distinct from confirmed defects.

Present the highest-impact problems first and describe the size of the fix separately. Do not invent an unfounded total score or pass threshold.

#### Choosing alternatives and handing off to implementation: how is a chosen design passed on?

Apply this only when a comparison of alternatives is requested or a design choice must be settled before implementation. Do not require mockups or separate approval for every simple review.

- Compare the current screen and the proposal with the same task, role, data, and state. Rather than filling a quota of alternatives, explain how differences in layout, copy, and actions change the user's burden.
- If interaction matters to the choice and producing mockups is within the requested scope, build a preview that can be checked with existing components and the runtime environment. Record the link or run path and the implemented states, and distinguish static screens, mock behavior, and real wiring. Producing a mockup is not permission to publish externally or deploy to production.
- Link the variant and version or snapshot the user chose, the statements that justified the choice, and additional notes to apply first, to the existing spec or issue. Briefly record what changes and which menus, inputs, next actions, and task steps stay. Choosing a mockup alone does not mean a policy change or removal of existing features was agreed.
- After implementation, confirming that the chosen baseline and the real screen match follows "Screen comparison" in step 2 of [Browser Evidence And Verdicts](browser-evidence.md), and the usability judgment of the mockup is kept separate from verifying real saves, requests, and recovery.

#### Deliverable and re-verification: what is left, in what format?

Answer in the user's language. First summarize the problem that most obstructs the task, and briefly note the observation scope and important assumptions. Do not force a large report format onto a small review.

```markdown
#### F01 · [Severity] Concrete problem
- Location and conditions: screen, user role, viewport, related state
- Evidence [screen observation / behavior reproduced / needs verification]: screenshot link or attachment number and region, needed reproduction steps
- Observation: what was actually seen or reproduced
- User burden: possible questions and task impact, separated from observed facts
- Principle: the related judgment criterion
- Suggested fix: the specific copy, layout, emphasis, or state to change
- Confirmation condition: what must differ under the same task and conditions
```

Instead of "improve the save button," propose something like "give the draft save and the external publish buttons distinct names, and show the publish scope before running it." If the real behavior is unknown, do not settle the copy; state the confirmation needed alongside it. End with the items to fix first and the unverified scope.

After a fix, look again under the same task, role, data conditions, and viewport, compare with the original evidence, and update each finding's status to resolved, partly resolved, unresolved, or cannot re-verify. Improvements in screen cues can be confirmed visually, but whether people understand better is confirmed by real user testing. Check additionally only the adjacent states affected by the fix.

Read [Moderated Usability Testing](usability-user-testing.md) only when a problem remains that screen observation alone cannot settle.

## Opinionated Guidance

The question order, tables, and example values on this page are this domain's practical proposals. Take the actual pass criteria from requirements, existing decisions, and agreed product behavior; when they conflict with these proposals, follow the product decision and note the difference in the report.

## Platform-Specific Guidance

The default target is web UI running in a browser. The default responsive range (1440×900 and 390×844 CSS px, plus light and dark pairs when supported) follows the common rules in [UI Verification](index.md). When a comparison with native platform conventions is needed, also read [Platform Guides](../platform-guides/index.md), and do not use a mobile-size check as proof of real-device keyboard or touch behavior.

## Unsupported Absolutes

This review is not the author's official procedure or a certification, and it must not report user remarks, success rates, or conversion rates as if observed. Do not confirm click count by itself as a usability metric.

## Verification Contract

Record each required check item from applying this page as pass, fail, unverified, or not applicable, and keep source-traced results separate from executed and observed results. Accept only verdict evidence produced after the target source was last modified. `scripts/validate-domains.mjs` checks this page's structure and membership.

## Source, License, And Attribution

Locally authored. Adapted to the repository's document conventions and translated into English from `references/usability-review.md` (2026-11-23 revision) of the `ui-verification` verification bundle maintained by the StyleGallery owner, written in Korean; the judgment criteria in the body are unchanged. External literature is summarized, not copied; per-source applicability is in [UI Verification Sources And Scope](sources.md). Documentation is licensed under [CC BY 4.0](../docs/LICENSE-CC-BY-4.0.txt).

## IA Navigation

Parent: [UI Verification](index.md).
Next: [Moderated Usability Testing](usability-user-testing.md).
