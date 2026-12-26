---
type: Domain Guide
title: Transition Stability Conditions
description: Define what must change, stay, and disappear during refresh, error, and selection transitions: layout, selection, input, focus, scroll, and text rendering.
aliases: ["layout shift", "preserve selection", "focus retention", "scroll retention", "레이아웃 이동", "한국어 줄바꿈"]
questions: ["What must stay on screen while data refreshes or state changes?"]
domain: design-verification
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-19
---

# Transition Stability Conditions

Primary role: transition preservation contract guide.

This page assumes the common verdict and evidence rules in [UI Verification](index.md) (scope and expected values, counting only executed checks as verification, the four verdicts, severity, and reporting) and does not repeat them. Do not judge from this page alone.

## Repository Boundary

This page covers only what must remain on screen as a result of a race or an update. The code that creates races belongs to [Client Runtime Defect Review](client-runtime-review.md), timing and interruption of movement belong to [Interruption And Retargeting](../design-engineering/motion/interruption-and-retargeting.md) in [Motion](../design-engineering/motion/index.md), and reusable layout structure belongs to [Layout](../layout/index.md). This page covers verification methods for product UI work and does not change reusable Layout pattern CSS or the StyleGallery repository's evidence-admission rules.

## Reusable Method

This document is used to decide and check what must stay and what must disappear while a screen goes through state transitions such as loading, refetching, errors, selection changes, or opening a sidebar. The targets are layout, selection, input, focus, scroll, and text rendering. The cause of races where a late response overwrites the screen belongs to UI-02 in [Client Runtime Defect Review](client-runtime-review.md) and to [Behavior Flow Test Design](behavior-flow-tests.md); per-state guidance copy and next actions belong to [UI State Guidance And Next Actions](state-design.md); browser evidence verdicts for pending, failure, and recovery belong to [Browser Evidence And Verdicts](browser-evidence.md).

### 1. Need: What must be understood or verified?

#### States and transitions: what changes, and when?

Confirm the user actions and asynchronous events that actually happen in the changed area. Identify the states that affect the screen, such as initial loading, data shown, empty result, error, refetch, and selection change, and define the conditions for entering and leaving each.

Split state into four kinds and confirm the owner and lifetime of each. Data received from the server decides the content to show and the query target it belongs to; request state shows the progress of obtaining data, such as loading, refetching, or error. The user's selection and input are the current work context, and view state decides the interface configuration, such as an open sidebar, the selected tab, or a visible modal. These states can coexist on one screen. Previous data and selection may stay when a refetch starts, and input being written may need to stay after an error, so confirm each state's responsibility and reset timing from the actual requirements. Do not bundle states that change independently into one value and cause unnecessary resets.

When the query target changes, new data must not mix into the previous target's screen, and a selection that disappeared or is no longer valid must be handled in a defined way. Do not list states unrelated to the change, and use a state transition table or state machine only when you need to find missing or conflicting transitions.

#### Defining preservation conditions: what changes, what stays, what disappears?

For each transition, separate the regions that must change, the regions that must stay, and what must disappear.

| What to check in a transition | Question to ask | Value that can be verified |
| --- | --- | --- |
| Shared layout | Do the header, toolbar, or sidebar get pushed by a refetch or an error display? | Element position and size |
| Content area | Does the height change abruptly and unnecessarily when the loading display and real data swap? | Container size, surrounding element positions |
| Selection and work context | After a data update, do the user's selected item and the content being written stay? | Selected ID, input value, displayed content |
| Focus | After an update or list reordering, does input focus stay where expected? | Active element, accessibility state |
| Scroll | Does an item update or a detail-panel switch unexpectedly move the reading position? | Document and inner scroll positions |
| What must disappear | After completion or success, do the previous loading display, error message, previous completion message, or previous form remain? | Presence and visibility of those elements |
| Text rendering | After data or width changes, is text clipped, overlapping, or awkwardly line-broken in Korean? | Text-area overflow, line count, capture |
| Responsive screen | When the screen width changes, do core controls stay usable and content not overlap? | Bounds, visibility, horizontal overflow |

Do not apply this table to every screen wholesale. Pick the conditions that matter in actual user work and decide which transitions they apply to.

Treat the following as text-rendering defects: clipped characters or clipped descenders; overlap at large text sizes or 200% zoom; only a particle or ending falling to the next line (for example `핵심 자료 / 도`, where the particle "도" is stranded); a short subject phrase split from its predicate (for example `두 강은 / 끝에서 만난다`, "the two rivers / meet at the end"); a connective or auxiliary expression broken in the middle (for example `쓸 수 / 있지만`, "can / be used, but"); and a source string in parentheses broken across lines. Truncation and line breaks must be designed behavior.

#### Judging intended change: does this movement match the requirements?

Movement caused by an explicit user action or by a change in the screen's meaning is allowed. When the user expands a sidebar, the content width may change; in that case verify that the expanded sidebar width and the body layout fall within the designed range, and check separately whether input or selection is reset in the process.

While refetching the same list, keeping the existing results and showing progress separately can better preserve the work context. When data must be hidden immediately for security, or when the query target itself changed, the existing content may have to stop showing, so decide by the actual data lifetime and access conditions.

When data first appears on an empty screen, a height change may be necessary. In that case review whether the core controls and surrounding layout stay stable and whether the needed space can be reserved in advance. For content whose size is hard to predict, such as long titles or images, confirm that line breaking, maximum size, aspect ratio, and space reservation match the requirements.

### 2. Method: What evidence is gathered, and how?

#### Tolerance: how close counts as the same?

Whether coordinates or sizes must stay exactly the same is decided by the screen structure and the state transition contract. Write an exact pixel condition for regions that need it, and write a justified tolerance for regions where font rendering or responsive layout allows small differences. Do not apply the same tolerance to every element.

Measure in the same viewport, scroll position, and display state, and also confirm the element or container that serves as the coordinate reference. In transitions where the screen size changes, verify the layout rules that must hold at the new size instead of matching the previous coordinates. Even when the position is the same at the start and end of a transition, it may have moved and come back in between, so measure important work areas during the transition too.

#### Choosing the verification method: what evidence is needed?

Verify state and data consistency with state transition tests, and verify preservation of position, size, focus, and scroll by comparing actual values in the browser. Compare the visual result of key screens with screenshots only for the needed states, and follow "Screen comparison" in step 2 of [Browser Evidence And Verdicts](browser-evidence.md) for comparison conditions and baseline management. Control responses to check the state before the request, while pending, and after completion or failure, and add fast selection changes, empty data, long content, and screen-size changes according to the real defect risk and change scope.

Read [Transition Stability Test Methods](transition-stability-tests.md) only when test techniques and example code are needed.

### 3. Verification and use: What was confirmed, and which decision does it inform?

#### Verify and fix: which conditions were met?

Run the relevant transitions and check both behavior and preservation conditions. On failure, determine which event changed which state and which element or user state was affected, fix the cause, and verify the same transition again. Keep conditions worth automating as regression tests, and do not widen verification to whole screens unrelated to the change.

Work that changes shared layout or state ownership checks several transitions on the related screens. Work that changes the copy or color of a single element can be verified mainly by the visual result of the changed screen. If you fixed an asynchronous data flow, review errors and query-target changes first.

The deliverable reflects the state transitions implemented or fixed, the conditions to preserve in them, and the verification run with its results. Record a state transition table and verification criteria in a document only when the preservation conditions are complex or later implementation needs them.

#### Example condition

When the list is refreshed while the current document is selected in a document list, the same document must stay selected as long as the selection is valid, even though the list data is updated. During the request, the vertical position of the editing toolbar must stay the same; after the response, the user's work area must not collapse on its own, and the refetch indicator must disappear. This example only shows how to write conditions; the actual items and preservation scope come from the project's code and requirements.

## Opinionated Guidance

The question order, tables, and example values on this page are this domain's practical proposals. Take the actual pass criteria from requirements, existing decisions, and agreed product behavior; when they conflict with these proposals, follow the product decision and note the difference in the report.

## Platform-Specific Guidance

The default target is web UI running in a browser. The default responsive range (1440×900 and 390×844 CSS px, plus light and dark pairs when supported) follows the common rules in [UI Verification](index.md). When a comparison with native platform conventions is needed, also read [Platform Guides](../platform-guides/index.md), and do not use a mobile-size check as proof of real-device keyboard or touch behavior.

## Unsupported Absolutes

Do not apply the same tolerance to every element or the preservation table to every screen. Identical start and end coordinates do not mean there was no movement in between.

## Verification Contract

Record each required check item from applying this page as pass, fail, unverified, or not applicable, and keep source-traced results separate from executed and observed results. Accept only verdict evidence produced after the target source was last modified. `scripts/validate-domains.mjs` checks this page's structure and membership.

## Source, License, And Attribution

Locally authored. Adapted to the repository's document conventions and translated into English from `references/transition-stability.md` (2026-11-23 revision) of the `ui-verification` verification bundle maintained by the StyleGallery owner, written in Korean; the judgment criteria in the body are unchanged. External literature is summarized, not copied; per-source applicability is in [UI Verification Sources And Scope](sources.md). Documentation is licensed under [CC BY 4.0](../docs/LICENSE-CC-BY-4.0.txt).

## IA Navigation

Parent: [UI Verification](index.md).
Next: [Transition Stability Test Methods](transition-stability-tests.md).
