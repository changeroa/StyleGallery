---
type: Domain Guide
title: UI State Guidance And Next Actions
description: Verify that the screen, the next action, and the data requests agree in each UI state, from not ready and waiting to no-result and failure.
aliases: ["state guidance review", "next action check", "prerequisite state", "state-to-request consistency", "빈 결과 상태", "빈 결과 상태 안내", "상태별 안내", "다음 행동", "선행조건 안내", "오류 상태 안내", "상태별 안내와 다음 행동"]
questions: ["How do I verify that the screen, next action, and requests agree in each UI state?", "빈 결과·대기·실패 상태마다 사용자에게 무엇을 보여 주고 어떤 다음 행동을 열어 둘까?"]
domain: ui-verification
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-19
---

# UI State Guidance And Next Actions

Primary role: state-to-screen design and review guide.

This page assumes the common verdict and evidence rules in [UI Verification](index.md) (scope and expected values, counting only executed checks as verification, the four verdicts, severity, and reporting) and does not repeat them. Do not judge from this page alone.

## Repository Boundary

This page judges whether the whole screen, the next actions, and the data requests agree in each state. The code paths that make a state wrong belong to [Client Runtime Defect Review](client-runtime-review.md), implementation patterns for state ownership and request races belong to [State Management](../design-engineering/state-management/index.md), and evidence patterns for empty results and error recovery belong to [Empty States And No Results](../design-engineering/evidence-patterns/empty-states.md) and [Loading, Progress, And Feedback](../design-engineering/loading-and-feedback.md). This page covers verification methods for product UI work and does not change reusable Layout pattern CSS or the StyleGallery repository's evidence-admission rules.

## Reusable Method

This document decides, when implementing or reviewing onboarding, permissions, prerequisite input, conditional features, or multi-step flows, whether the screen, the next action, and the data requests agree with each other in every state. A single correctly disabled button is not done if the surrounding screen and requests still assume the previous state. For an implementation request, reflect this review in the change and its verification; for a review request, deliver findings that have evidence. Do not apply it to simple style changes or general code review.

### 1. Need: What must be understood or verified?

#### Flow and actual state: who, under what condition, sees what to know they are done?

From the requirements, the source, and any provided screens, record who is trying to do what, under which entry condition, and what they see that tells them they are done. Decided product policy comes first; do not merge access permission, relationship checks, eligibility, and production readiness without confirmation, and do not expand them into separate approval steps. If you cannot see the source or the screens, separate confirmed facts from assumptions.

Find the evidence that determines the state. A value saved on the server and a draft being written, not yet fetched and a failed fetch, and no data and no permission to view data can all differ. Do not infer the cause from the HTTP status code alone; check the domain response and the actual call conditions.

Put only the main reachable states and risky combinations within the change scope into the table below. Include whichever apply: first entry, partial input, saving / save failed / saved, awaiting approval, ready but no results, existing results present, and real communication failure.

| State and evidence | Explanation shown to the user | Possible next actions | Required read/write requests | What must not appear or run | Next state and how to confirm it |
|---|---|---|---|---|---|

### 2. Representation: Which screen and requests express each state, and how is it confirmed?

#### Screen and action that fit the cause: what should the user do now?

If a prerequisite is not met, explain what must be prepared and where. If repeating the same request will not resolve it, do not offer retry as the solution.

While waiting on external processing, explain who handles it and whether the user has anything to do now. Do not create a button that asks for an approval the user cannot give.

Even a normal empty result needs a different next action depending on whether it is first use, a search with no results, or emptiness because the work is done.

When input validation fails, link each field to fix with its reason and keep the values already entered.

When an actual fetch or save fails, do not hide the failure. Offer retry when retry is valid, and check whether existing data or input can be kept.

Do not declare a state that is still unknown, meaning still being checked or failed to be checked, as not written, no permission, or no results.

Confirm that the primary action actually resolves the cause. The current state explanation, the action name, and the title and location of the destination screen must connect. Rewrite copy that forces users to interpret the internal permission model or API terms into the language of the user's task.

#### Whole screen and requests agree: does every area describe the same state?

Check not only the guidance text but also the title, banners, tabs, buttons, the header and pagination of an empty table, counts, loading, toasts, and cached errors together. Replace a meaningless table structure with an empty state, but do not remove valid search, filters, or browsing of existing results. Also check whether the same guidance and primary button are duplicated across areas.

When implementing, trace in order the state's evidence, request conditions, response handling, cache, and rendering.

- Separate work that requires a prerequisite from independent read work. Even if new creation is impossible, viewing or downloading existing results may be allowed, so do not block every request for a page or target at once.
- Do not run unnecessary fetches, automatic retries, or polling for work whose condition is confirmed unmet. Keep readiness checks and valid requests for existing data.
- Decide which event re-checks and switches the screen after a successful save or a permission change. Choose among tab switch, focus, subscription, or polling according to existing requirements and cost; do not impose a fixed interval.
- Check that switching targets or a late response does not leave another target's results or a past error on screen, and judge per target when several targets are mixed. The code path that produces this result is judged under UI-02 in [Client Runtime Defect Review](client-runtime-review.md).
- Disabling does not replace server validation. Route duplicate submissions or already-processed applications to an existing-status check or a continue path according to the actual result, and do not turn a conflict response into success unconditionally.

### 3. Verification and use: What was confirmed, and which decision does it inform?

#### A first-time user's task: is there a step where they get stuck?

Walk the changed flow one step at a time, apply the four questions in step 2 "Screen and flow observation" of [Krug Usability Review](usability-review.md), and fix with screen, code, or observation evidence wherever any step fails them. Within the change scope, also check that the primary action is reachable by keyboard, that errors are linked to their inputs, and that dynamic state changes and the position after navigation are noticeable.

Read [Moderated Usability Testing](usability-user-testing.md) and propose a neutral task only when term understanding or navigation success is uncertain.

#### Verification: were both what must appear and what must not appear confirmed?

Choose tests by the risk of the change. Confirm rendering and request behavior of the main states and important transitions with component or integration tests, and confirm whole-screen contradictions and task completion on a real screen where possible. Do not stop at snapshots or text matching.

- Confirm together that the correct guidance and next action appear and that inappropriate errors, retries, or requests do not.
- Confirm that filling a prerequisite, a failed save, and after a successful save are distinguishable.
- Confirm that the policy holds after the condition changes, on refresh, on direct entry, and when moving to another target.
- Confirm that existing results, several partially ready targets, and real outages are not wrongly blocked or hidden by the change.

Read [UI State Regression Cases](state-design-cases.md) only when choosing scenarios or verifying regressions. Do not use it as a fixed full checklist.

Report results briefly in the order state, evidence, user impact, fix, verification result.

#### Connecting to the work contract

If a harness work contract already exists, link the chosen main scenarios to that requirement's verification and record the starting state, user action, screen and request results, re-entry result, and evidence. In flows that edit an existing object, confirm that the fetch, edit, and save target IDs carry through. This document does not force a separate contract or a full E2E suite, and task success is not judged by test counts or deployed-asset agreement alone.

## Opinionated Guidance

The question order, tables, and example values on this page are this domain's practical proposals. Take the actual pass criteria from requirements, existing decisions, and agreed product behavior; when they conflict with these proposals, follow the product decision and note the difference in the report.

## Platform-Specific Guidance

The default target is web UI running in a browser. The default responsive range (1440×900 and 390×844 CSS px, plus light and dark pairs when supported) follows the common rules in [UI Verification](index.md). When a comparison with native platform conventions is needed, also read [Platform Guides](../platform-guides/index.md), and do not use a mobile-size check as proof of real-device keyboard or touch behavior.

## Unsupported Absolutes

"Incomplete setup is never an error," "an empty table always removes search and filters," and "every state combination must be executed" are unsupported absolutes. The state table holds only the main states reachable within the change scope.

## Verification Contract

Record each required check item from applying this page as pass, fail, unverified, or not applicable, and keep source-traced results separate from executed and observed results. Accept only verdict evidence produced after the target source was last modified. `scripts/validate-domains.mjs` checks this page's structure and membership.

## Source, License, And Attribution

Locally authored. Adapted to the repository's document conventions and translated into English from `references/state-design.md` (2026-11-23 revision) of the `ui-verification` verification bundle maintained by the StyleGallery owner, written in Korean; the judgment criteria in the body are unchanged. External literature is summarized, not copied; per-source applicability is in [UI Verification Sources And Scope](sources.md). Documentation is licensed under [CC BY 4.0](../docs/LICENSE-CC-BY-4.0.txt).

## IA Navigation

Parent: [UI Verification](index.md).
Next: [UI State Regression Cases](state-design-cases.md).
