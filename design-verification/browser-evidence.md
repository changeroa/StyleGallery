---
type: Domain Guide
title: Browser Evidence And Verdicts
description: Judge pending, failure, recovery, and draft preservation in a real browser from screen, request, and storage records, and decide which evidence is admissible.
aliases: ["browser evidence", "e2e evidence", "screenshot evidence", "브라우저 증거", "브라우저 E2E 증거", "화면 증거", "증거 판정", "스크린샷 비교", "브라우저 증거와 판정"]
questions: ["What browser evidence proves pending, failure, and recovery behavior?", "실제 브라우저에서 처리 중·실패·복구와 시안 보존을 어떤 증거로 판정할까?"]
domain: design-verification
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-19
---

# Browser Evidence And Verdicts

Primary role: browser E2E evidence and verdict guide.

This page assumes the common verdict and evidence rules in [UI Verification](index.md) (scope and expected values, counting only executed checks as verification, the four verdicts, severity, and reporting) and does not repeat them. Do not judge from this page alone.

## Repository Boundary

This page owns judging pending, failure, and recovery from screen, request, and storage records obtained in a real browser. Evidence-admission rules for StyleGallery's own claims belong to [Visual QA evidence](../quality/evidence/visual-qa.md) in [Quality](../quality/index.md), and outcome checks for Showcase works belong to [Showcase QA](../showcase/QA.md). This page covers verification methods for product UI work and does not change reusable Layout pattern CSS or the StyleGallery repository's evidence-admission rules.

## Reusable Method

This document defines how to judge pending, failure, and recovery UI state changes and screen drift with real evidence when designing, running, or strengthening browser E2E tests. It separates the fact that work finished from the fact that the UI along the way was correct, and judges by connecting the expected state from requirements, the actual screen, and the request and storage results. Do not apply it to simple site browsing or general code review.

For a test-design request, write the criteria and scenarios; for a run request, collect real evidence; for a strengthening request, add the missing checks and the smallest reproduction harness they need.

### 1. Need: What must be understood or verified?

#### Correct baseline: was each action's expected state defined before running?

For each target action, record the following briefly.

As the starting condition, record user permissions, prepared data, the screen, and existing saved values. Actions and events include clicks and input, response arrival, failure, and reconnection. Define the guidance that must show while pending, the actions that must be locked, and the input and selections to keep; after completion, define the display and next action for success, failure, and undetermined outcome. Also define the previous form, loading, error, and completion messages that must disappear. As outcome evidence, define the saved values, request count and targets, the screen, and the records that link them.

Also check consistency among related values. If the selected count, per-target counts, and the create button label express the same concept, they must agree; if the selected count and the count that can be processed now are different concepts, check copy that distinguishes them. Do not hard-code one product's numbers or display rules onto another product.

### 2. Method: What evidence is gathered, and how?

#### Observing transitions: was the current state re-read before the next action?

After every important action, read the current screen again. Do not assume that coordinates or element references from the previous screen are still valid. Even when actions are batched, do not skip a state boundary that must be verified.

Confirm a flow whose pending state matters in this order.

1. Prepare to hold the response of the target request.
2. Act in the real UI.
3. Confirm that the request arrived and the UI entered that state.
4. Check pending copy, locking, input preservation, counts, and layout.
5. Release the response and confirm the next state.

Distinguish rendering that has settled from saving or creation that has completed. Without response control, judge only the range actually observed and leave intermediate states unverified.

Choose failure and recovery cases by the relevant risk. Distinguish rejection before save, response loss after a successful save, a stale response arriving late, and partial failure of only some targets. When reproducing response loss, also confirm evidence that the save succeeded, and in flows where re-fetch or reconnection after success matters, confirm that the saved result persists. Release held requests when finished.

#### Three kinds of evidence: were copy, screen, and saved result all confirmed?

First look at copy and state. Explicitly check the title, counts, selected values, button enablement, input preservation, focus, and removal of previous messages.

Next look at the actual screen. In the current viewport, check obstruction, clipping, off-screen placement, popovers, and the next button after an error. Do not judge that a user can see an element just because it exists in a full-page image or in the DOM.

Finally look at behavior and saved results. Perform the actual next action and confirm request targets, counts, and saved values. Do not conclude that saving succeeded from a success message alone.

Prefer ordinary clicks and keyboard operation. Do not pass a user path through forced clicks, script-dispatched events, or API substitution. If a diagnostic bypass is needed, record it separately from the original path's result.

Automated repeat checks combine explicit assertions (checks that confirm expected values), accessibility-structure comparison, and screen-image comparison as far as needed. Passing one kind does not replace another. A tool's visible verdict can differ from actually being seen. For example, Playwright's visible means having a size and not being `visibility:hidden`, so an element covered by another element, outside the viewport, or transparent can still pass. For elements users must see, separately check position within the viewport and obstruction, or capture and inspect that region.

#### Screen comparison: what is compared with what?

Comparisons come in two kinds. Comparing before, during, and after an action within the same run shows whether the required state transition happened. Comparing the same state in the current run with a screen previously reviewed as correct shows unexpected display or layout changes caused by code changes.

##### Preserving the chosen design

When implementing a chosen design or verifying follow-up changes, also confirm that the design and the product match. Take the exact variant and version or snapshot and the user's additional notes from the existing spec or issue, and instead of creating a new comparison document for every screen, link only the affected agreements to the existing run record.

Check four things when comparing. See whether agreements kept on purpose, such as menus, inputs, primary actions, and task steps, were dropped or changed by API wiring or follow-up fixes. See whether each actual difference links to an explicit product decision, and do not replace the baseline just because a screen is newer. Compare the chosen design and the product screen with the same role, data, state, and viewport. Confirm actual request, save, and recovery results separately, and do not pass on mock behavior or image agreement alone.

For each item, link the source of the agreement, the expected UI, and the observed UI with evidence. For pending and failure behavior absent from a static design, find the baseline in valid product requirements and do not guess. If there is no baseline or baselines conflict, leave that item unverified and continue the independent checks. Judge functional test passes and preservation of the chosen design separately.

##### Image comparison conditions and baseline images

For image comparison, keep the browser, OS, fonts, viewport, device scale factor, language, time, and test data as constant as possible, and record conditions that changed. Control variation irrelevant to the result, such as moving content or clocks, according to the verification purpose.

Take a screenshot only after the state under test is confirmed. When verifying a screen during a request, first confirm that the request is actually pending. Snapshot comparison can skip transient states while it stabilizes the screen, so check in-transition states separately, and do not conclude that a snapshot with animations disabled proves positional stability during real behavior.

Compare the page when whole-screen differences matter, and compare the region when only a specific area such as counts, a CTA, a popover, a toolbar, or a detail panel matters. Do not hide defects by masking key copy or buttons or by widening tolerance, and record the reason when excluding a volatile region.

Without a baseline image, first create a baseline candidate and do not report that the regression check passed on that alone. Do not update baseline images automatically or in bulk to remove unexpected differences. Update them only after reviewing whether the change is an intended design change and reviewing the diff, through the project's existing approval process, and keep reviewable change history for baseline images. This document does not add a separate user approval every time.

### 3. Verification and use: What was confirmed, and which decision does it inform?

#### Linking records: does every verdict have evidence attached?

For each scenario, state, viewport, and source version, link the expected value, observed value, images, and request records. Keep before-and-after screens and request records so the first failure can be investigated. In the final report, separate the range confirmed, the problems found, and the range left unverified with its reason.

If you built a new checking setup, follow "Regression tests and detection power" in step 3 of [Behavior Flow Test Design](behavior-flow-tests.md) and inject a defect on purpose to confirm that the check fails.

### References for tool implementation

Read the current documentation only when checking a tool's capabilities, and apply it to the tools available. This does not mean every operating rule in this document was directly verified by each source.

- [Playwright user-facing testing practices](https://playwright.dev/docs/best-practices)
- [Actionability and the definition of visible](https://playwright.dev/docs/actionability)
- [Accessibility structure comparison](https://playwright.dev/docs/aria-snapshots)
- [Screen image comparison and run environment](https://playwright.dev/docs/test-snapshots)
- [Request and response control](https://playwright.dev/docs/network)
- [Action, screen, and network traces](https://playwright.dev/docs/trace-viewer)
- [Chromatic baseline management](https://www.chromatic.com/docs/branching-and-baselines/)
- [Stryker: checking test detection power with intentional defects](https://stryker-mutator.io/docs/)

## Opinionated Guidance

The question order, tables, and example values on this page are this domain's practical proposals. Take the actual pass criteria from requirements, existing decisions, and agreed product behavior; when they conflict with these proposals, follow the product decision and note the difference in the report.

## Platform-Specific Guidance

The default target is web UI running in a browser. The default responsive range (1440×900 and 390×844 CSS px, plus light and dark pairs when supported) follows the common rules in [UI Verification](index.md). When a comparison with native platform conventions is needed, also read [Platform Guides](../platform-guides/index.md), and do not use a mobile-size check as proof of real-device keyboard or touch behavior.

## Unsupported Absolutes

A single screenshot, a clean console, or a passing E2E run does not prove behavior outside its observation scope. Evidence from before the last change, and records gathered only on retry, are not evidence of the first result.

## Verification Contract

Record each required check item from applying this page as pass, fail, unverified, or not applicable, and keep source-traced results separate from executed and observed results. Accept only verdict evidence produced after the target source was last modified. `scripts/validate-domains.mjs` checks this page's structure and membership.

## Source, License, And Attribution

Locally authored. Adapted to the repository's document conventions and translated into English from `references/browser-evidence.md` (2026-11-23 revision) of the `ui-verification` verification bundle maintained by the StyleGallery owner, written in Korean; the judgment criteria in the body are unchanged. External literature is summarized, not copied; per-source applicability is in [UI Verification Sources And Scope](sources.md). Documentation is licensed under [CC BY 4.0](../docs/LICENSE-CC-BY-4.0.txt).

## IA Navigation

Parent: [UI Verification](index.md).
Next: [Transition Stability Conditions](transition-stability.md).
