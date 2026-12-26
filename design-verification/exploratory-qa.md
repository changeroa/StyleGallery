---
type: Domain Guide
title: Exploratory UX QA And HAR Reports
description: Explore a whole service journey as a first-time user, capture HAR and screen evidence, and report findings with verdicts and severities.
aliases: ["exploratory qa", "har report", "first-time user journey", "탐색형 QA", "탐색형 UX QA", "HAR 보고", "처음 쓰는 사용자", "서비스 여정 탐색", "탐색형 UX QA와 HAR 보고"]
questions: ["How do I explore a service as a first-time user and report with HAR evidence?", "처음 쓰는 사용자로서 서비스 전체 여정을 탐색하고 HAR와 화면 증거로 보고하려면?"]
domain: design-verification
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-19
---

# Exploratory UX QA And HAR Reports

Primary role: exploratory QA and reporting workflow.

This page assumes the common verdict and evidence rules in [UI Verification](index.md) (scope and expected values, counting only executed checks as verification, the four verdicts, severity, and reporting) and does not repeat them. Do not judge from this page alone.

## Repository Boundary

This page owns broad journey exploration and the report format. Individual judgment criteria follow the relevant document (state guidance, browser evidence, transition stability, usability review). This page covers verification methods for product UI work and does not change reusable Layout pattern CSS or the StyleGallery repository's evidence-admission rules.

## Reusable Method

This document is used to explore a service's screens and core journeys broadly from a first-time user's perspective in a real browser with a URL and a QA account, and to write a reproducible report that links HAR and screen evidence. Do not apply it to simple design opinions, pixel comparison, or code-change requests.

### 1. Need: What must be understood or verified?

#### Role and goal: what is the exploration looking for?

The verifier acts both as an ordinary user using this service for the first time and as a UX QA owner verifying user journeys and interactions, logs in with the provided QA account, and explores the journeys that account can reach broadly and deeply. Beyond whether features work, look for the inconvenience, confusion, anxiety, and unnecessary effort users meet while they look at a screen, decide, click, wait, make mistakes, and return to earlier work. Investigate not only functional errors but also layout shift, missing state indication, ambiguous copy, visual hierarchy, input burden, work recovery, and missing feedback.

Throughout the exploration, ask whether a first-time user can understand the current situation, choose the next action, and be sure their action was processed correctly from this screen alone.

Only investigate; unless separately asked, do not fix product code or implement designs.

As access information, confirm the service URL, the QA account (or a safe credential-delivery path), the test environment, and the allowed scope. If the environment or permissions are unclear, first investigate what can be confirmed, and ask only when essential information such as login details is truly missing.

#### Preparation and journey map: what is recorded, and which journeys are walked?

##### Starting the recording

If possible, start HAR recording before login so the network record runs continuously from login to the end of exploration. Also record the test date and time zone, target environment and browser, screen size and scale, the QA account's role and confirmable access scope, the baseline network conditions, and any test conditions applied separately.

Explore first on a normal desktop screen, also check the main journeys on a narrow desktop screen, and check mobile sizes if mobile use is supported or important for the service. Record the screen sizes actually used in the report.

##### Screen and journey list

After login, explore the reachable menus, tabs, lists, detail screens, buttons, more menus, modals, drawers, settings, and help to build a map. Keep the screen list and the user journeys separate, and define a journey by the goal it starts with and the result it reaches. Examples include logging in and understanding what to do now, finding an item in a list and checking its details, creating or editing an item and confirming the saved result, confirming or scheduling work and checking its current status, leaving work in progress and coming back to continue it, and understanding why work failed and retrying. Apply an example only when the service actually has it, and do not assume features that do not exist or admin features you cannot access.

Give each journey an ID such as J01 or J02 and record the user goal, entry point, main actions and branches, the end state judged as success, preconditions and needed test data, and the common verdicts. Do not stop at the prominent primary buttons; also include secondary actions, collapsed menus, and cancel, back, and re-entry paths.

#### Inspection scope: which kinds of problems are searched for?

Use the items below as a checklist but do not limit yourself to them. Read the document in parentheses when an item needs more judgment criteria.

- A. Current state and work status: can the selected target, work step, saved/processing/completed/failed status, remaining work, and deadline be understood at a glance? Must users move between screens or rely on memory to know their progress?
- B. Loading, waiting, and progress: during initial loading, partial loading, upload, generation, saving, and refresh, can users tell what is in progress? Are there unexplained spinners, screens that look frozen, or displays that look fully complete when only part is done?
- C. Layout shift and visual stability: do images, fonts, data, banners, validation messages, or skeleton transitions suddenly move body text or buttons? Does the target the user meant to press move, does scroll jump, or do modals and toasts cover key information? Record the observed movement and the actual inconvenience. ([Transition Stability Conditions](transition-stability.md))
- D. Clarity of actions and clickability: are primary and secondary buttons distinguishable? Do clickable elements look clickable, and are there elements that look clickable but do not respond? Can users predict the result from the button label, and can they tell why something is disabled and how to enable it? ([Krug Usability Review](usability-review.md))
- E. Distinguishing success, failure, and empty states: are no data, no search results, loading, no permission, and error distinguished from each other, and does each guide the next action? Does an error never look like an empty or success screen? ([UI State Guidance And Next Actions](state-design.md))
- F. Input and validation: are format, required status, and limits explained before acting? Do errors appear near the relevant field with a specific way to fix them? Does input remain after a failure, without forcing users to re-enter the same information?
- G. Save, confirm, cancel, and recovery: are the meanings of draft save, save, confirm, schedule, and complete distinguished, and can users tell whether an action can be undone? Do unsaved changes vanish silently, does a cancelled action get applied, or does something saved disappear again?
- H. Navigation and context preservation: when going back or returning from a detail screen, do the search query, filters, page, scroll position, and selected target remain appropriately? Can users easily tell where they are and how to go back, and do they avoid passing through unnecessary steps for the same result?
- I. Information structure, copy, and consistency: is important information buried under less important information? Are status names, button names, date and time formats, and error expressions consistent? Must users guess meaning because of internal terms or ambiguous wording? For time-sensitive features such as deadlines or reservations, can users understand the reference time?
- J. Responsiveness and basic accessibility: on small screens, are there clipping, overlap, horizontal scroll, or buttons and modals off screen? Are states distinguished by color alone, are click targets small, is contrast low, or is focus invisible? Mouse exploration is the default, but also check basic keyboard actions such as Tab, Enter, and Escape on key inputs and modals.
- K. User-visible performance: how do delays after clicks, repeated loading, input lag, delayed state updates, and scroll stutter affect actual work? Do not conclude a UX problem or duplicate processing just because requests are many or repeated; separate the visible symptom from the guessed technical cause.

### 2. Method: What evidence is gathered, and how?

#### Exploration principles: are you looking at the screen and operating the real UI?

The default is to observe the screen in a real browser, click with the mouse, type into inputs, and scroll. Work through paths an ordinary user can discover on screen, and do not skip the user flow with direct URL entry, direct API calls, or database edits. Verifying revisits to an already discovered screen or deep-link behavior is the exception.

The DOM or accessibility tree can help find elements or support observation, but do not judge that visual UX was confirmed by reading only text or the DOM. Confirm layout, readability, overlap, clipping, feedback, and state changes on the actually rendered screen. Do not rate a screen as fine because you can explain it with development knowledge or internal implementation; rate it by whether users can learn that information from the screen.

Do not judge that a journey succeeded just because a button was pressed. Confirm that the expected result appears on screen and, where needed, that it persists after refresh or a revisit.

#### Exploration procedure: what does each of three passes look at?

##### Pass 1: view the whole flow like a first-time user

On each screen, before acting, check whether the screen's purpose and current location are clear, whether the most important information and next action stand out, whether what to do now can be told apart from what is already done, and whether the result of pressing a button can be predicted. Record the points where you had to wander through several menus, rely on memory, or guess to interpret the screen.

##### Pass 2: complete the main journeys to the end

Observe each action in segments: before the action, right after the click, while processing, success or failure, and a later revisit. Do not click quickly in a row and look only at the final screen; check the feedback right after the click, the changes while waiting, and the display at completion. If the tools support it, supplement short transition states with video or a browser trace.

In particular, check whether an indication that the action was received appears immediately, whether users can click again or move to another screen while processing, whether something looks complete before it is, whether the next action and the place to confirm the result are clear after completion, and whether lists, details, badges, and counts show the same state.

##### Pass 3: mistakes, interruptions, and returns

Within the allowed test scope, check empty input, invalid formats, long input, and boundary values; cancel, back, closing modals, and re-entering the same screen; leaving before saving, refreshing, and revisiting after saving; repeated clicks, duplicate submission, and other actions while processing; no search results, filter combinations, and filter reset; data variations such as long lists, long titles, and image load failures; and fixing, retrying, and recovering after an error. Add slow networks, temporary offline, session expiry, and partial request failure when the tools and environment support them and they can be reproduced safely. Distinguish deliberately induced failures from problems that arose naturally in the default environment.

#### HAR and screen evidence: do the network record and the screen connect?

Do not explain UX problems with HAR alone; connect network records with screen observation.

Record HAR from before login so it covers the main journeys without gaps. If the file grows large, split it by journey but note any missing segment. Link the journey ID, start and end times, and HAR file name, and record, as far as possible, the time, method, path, status code, and duration of requests related to a problem. When exploration ends, export the HAR properly and confirm that the file exists and contains the expected request segments.

For screen evidence, capture key screens and important state transitions, and keep before-and-after captures for layout shift, loading, and state mismatches where possible. Put the journey ID or problem ID in screenshot file names, and link the relevant moment in any video or trace. Do not claim that a single still image fully proves a phenomenon it cannot prove.

Sensitive information can appear not only in HAR headers but also in URLs, request bodies, and response bodies, so check all of them. Mask it in shared HAR files and reports, and if the original is needed, handle it separately from shared artifacts with restricted access. Apply the same principle to screenshots and traces.

If the tools do not support HAR, video, or specific network conditions, state what could not be collected and supplement with the evidence available. Do not call a network summary a HAR file.

#### Test data: which data may be used, and how far?

Where possible, use identifiable QA data you created yourself, and in principle delete, cancel, or reset only QA data you created. Explore within the current QA account's access scope. When finished, check the data you created and any remaining reservations or jobs, and record what you cleaned up and what you left.

### 3. Verification and use: What was confirmed, and which decision does it inform?

#### Finding format: can someone else read it and reproduce it?

```markdown
#### UX-001. [Title that states the problem the user experiences concretely]
- Category: functional error / usability problem / visual problem / accessibility problem, etc.
- Severity: critical harm / blocking / major friction / minor friction
- Journey and location: journey ID, screen, URL path, related element
- Conditions: data state, screen size, network conditions, etc.
- Reproduction steps: the actions actually performed, numbered in order
- Observed result: what appeared on screen and how
- Expected user experience: what the user should be able to know or do
- User impact: confusion, re-checking, work delay, mis-operation, data loss, etc.
- Reproducibility: reproduced / intermittent / observed once / needs more verification
- Evidence: screenshot, video, trace, HAR file and the relevant time or request
- Suspected cause: only when needed, separated from observed facts
- Improvement suggestion: a concrete direction that reduces that inconvenience
- Fix confirmation criterion: which action and screen, after the fix, would show it is resolved
```

#### Final report: can the owner fix it from this alone?

Write the report in this order.

1. Key summary: summarize the main obstacles and the problem to fix first, and separate functional failures from problems that work but are hard to use.
2. Exploration scope and coverage: give the list of discovered screens and journeys, and tabulate for each journey, with common verdicts, normal completion, loading and processing, empty state, input validation / error / retry, cancel / back / leave, refresh and re-entry, narrow screen or mobile, and related evidence.
3. Problem list and details: after a summary table by severity and affected journeys, write each problem in the format above.
4. Recurring UX patterns: group problems common to several journeys, such as missing state indication, confusion about what saving means, context loss, or unstable layout.
5. Unconfirmed items and limits: state concretely what remains because of access permissions, test data, external execution limits, tool constraints, or failure to reproduce.
6. Evidence and test data summary: list the paths or links of the HAR, screenshots, video, and traces actually produced, their mapping to journeys, and the QA data created and cleaned up and any remaining work.

Finish after performing the discovered core journeys to their end states and checking the main branches and UX states. If time or tool limits arise, handle core journeys and high-impact problems first and leave the rest unverified, and do not conclude that every journey is problem-free by including ranges you did not check. The goal is for the owner to understand from this report alone where and why users struggle, how to reproduce it, and what change would resolve it.

## Opinionated Guidance

The question order, tables, and example values on this page are this domain's practical proposals. Take the actual pass criteria from requirements, existing decisions, and agreed product behavior; when they conflict with these proposals, follow the product decision and note the difference in the report.

## Platform-Specific Guidance

The default target is web UI running in a browser. The default responsive range (1440×900 and 390×844 CSS px, plus light and dark pairs when supported) follows the common rules in [UI Verification](index.md). When a comparison with native platform conventions is needed, also read [Platform Guides](../platform-guides/index.md), and do not use a mobile-size check as proof of real-device keyboard or touch behavior.

## Unsupported Absolutes

A wide exploration scope does not mean every state was verified. Do not write unmeasured numbers, actions not performed, or real user reactions as if they were observed.

## Verification Contract

Record each required check item from applying this page as pass, fail, unverified, or not applicable, and keep source-traced results separate from executed and observed results. Accept only verdict evidence produced after the target source was last modified. `scripts/validate-domains.mjs` checks this page's structure and membership.

## Source, License, And Attribution

Locally authored. Adapted to the repository's document conventions and translated into English from `references/exploratory-qa.md` (2026-11-23 revision) of the `ui-verification` verification bundle maintained by the StyleGallery owner, written in Korean; the judgment criteria in the body are unchanged. External literature is summarized, not copied; per-source applicability is in [UI Verification Sources And Scope](sources.md). Documentation is licensed under [CC BY 4.0](../docs/LICENSE-CC-BY-4.0.txt).

## IA Navigation

Parent: [UI Verification](index.md).
Next: [Krug Usability Review](usability-review.md).
