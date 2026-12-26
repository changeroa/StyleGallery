---
type: Domain Guide
title: Client Runtime Defect Review
description: Code-review rules UI-01 to UI-08 for request state mapping, async races, component lifetime, form events, DOM interaction, storage/SSR/navigation, value conversion, and API wiring.
aliases: ["frontend code review", "async race review", "stale response", "client runtime bug", "클라이언트 실행 결함", "프론트엔드 코드 리뷰", "비동기 경쟁", "응답 역전", "폼 이벤트 결함", "클라이언트 실행 결함 리뷰"]
questions: ["Which client code paths can make the UI show a wrong result?", "요청 순서·컴포넌트 수명·폼 이벤트 때문에 클라이언트 결과가 틀어질 수 있는가?"]
domain: design-verification
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-21
---

# Client Runtime Defect Review

Primary role: frontend code review rule set (UI-01 to UI-08).

This page assumes the common verdict and evidence rules in [UI Verification](index.md) (scope and expected values, counting only executed checks as verification, the four verdicts, severity, and reporting) and does not repeat them. Do not judge from this page alone.

## Repository Boundary

This page owns only the code paths (mechanisms) that produce wrong client results. Per-state copy and next actions belong to [UI State Guidance And Next Actions](state-design.md), real screen observation belongs to [Browser Evidence And Verdicts](browser-evidence.md), and solution patterns belong to State Management patterns such as [Latest Request Wins](../design-engineering/state-management/patterns/latest-request-wins.md). This page covers verification methods for product UI work and does not change reusable Layout pattern CSS or the StyleGallery repository's evidence-admission rules.

## Reusable Method

This document is used to find runtime defects in frontend source code and failures at the client–server boundary through code review. Targets are async races, component lifecycle, form events, browser storage, SSR/navigation, value conversion, and API connections. What this document owns is the mechanism, that is, finding code paths that can produce incorrect client results. Per-state copy and next actions, screen usability, and browser E2E observation are owned by other documents in the bundle. The original review-frontend skill mixed mechanisms with state design and screen inspection; this document inherits only the mechanisms from it.

### 1. Determining Necessity: What do we need to understand or verify?

#### Determining Scope and Evidence: Which revision and which path do we trace?

Fix the source revision and trace actual user actions through event handlers, local state, requests, responses, and rendering results. Before making a claim, read the upper-level guards and the actual framework and runtime settings. Paths that could not be accessed and paths that were not executed are recorded as such.

Before recommending a finding or fix that depends on runtime behavior, confirm primary sources for the relevant framework/platform version, and separately judge whether the defect actually holds and whether the fix can be applied as is.

If a runtime defect is suspected, browser verification may be needed, and such defects may surface during UX review. In that case, share the evidence and keep one finding per root cause.

### 2. Determining Method: What evidence do we obtain, and by what method?

#### Applying Rules: Which mechanism makes the result wrong?

##### UI-01: Request State Handling

Track state updates caused by request start, completion, rejection, and cancellation. Check whether completion belongs to the current operation, whether errors are mechanically turned into empty success or success remains from an earlier failure. Check re-entrant clicks and submission guards against actual API effects. Point out the assignment or branch that produces the failure, and hand off to [State-Specific Guidance and Next Actions](state-design.md) whether copy and next actions fit the product state.

##### UI-02: Async Races and Optimistic Writes

Where reachable, construct the sequence input A, input B, response B, response A. Check identity guards, abort handling, and cache keys, including account, tenant, and route changes. See whether optimistic rollback overwrites later edits or confirmed operations. Aborting a request does not prove the server produced no effect. Do not demand a specific cancellation API; read the existing guards.

##### UI-03: Component Lifecycle and Derived State

Examine effect dependencies and cleanup, timers, subscriptions, and listeners, stale closures, unstable keys, and state that persists when ownership changes. Trace synchronization among server data, local drafts, and derived values. You must explain an actual incorrect result or resource-lifetime problem, and do not call repeated rendering itself a defect. Distinguish framework behavior that occurs only in development mode from production behavior.

##### UI-04: Form Events and Input Serialization

Within the supported scope, trace default submit, Enter, click, composition input, paste, and autofill paths. Check duplicate event firing, input loss, controlled/uncontrolled switching, empty values, null, omitted values, and how server errors update field state. Check whether disabled/read-only and native form semantics match the intended events. Field explanations and recovery choices shown to the user are the UX side's responsibility, and client validation cannot substitute for server authorization checks.

##### UI-05: DOM Interaction Mechanisms

Check whether semantic elements and event handling can break keyboard activation, focus movement and restoration, dialog lifecycle, and dynamic status announcements. Trace refs and focus targets through conditional rendering and unmounting. Some defects can be confirmed from static source, but actual screen reader behavior, visible focus, and accessibility conformance cannot be proven. Screen and interaction verification is divided with [Browser Evidence and Judgment](browser-evidence.md) and [Usability Review](usability-review.md), and their full checklists are not repeated.

##### UI-06: Browser Storage, SSR, and Navigation

Check browser API availability and exceptions, storage denial and quota exceedance, and initial-value differences between server and client and hydration. Trace refresh, deep links, back/forward, session changes in other tabs, and reconnection through to the actual state owner. Confirm framework/platform version behavior from primary sources. Do not invent unsupported environments and turn them into contract requirements.

When a change alters markup together with its stylesheet or script, check whether a returning visitor can receive the new HTML with an old cached asset. Compare the `Cache-Control` headers of the document and of each asset. During `max-age` a browser can reuse the stored file without asking, and `stale-while-revalidate` lets it keep serving the old file for a further stated period while it refetches in the background. If an asset keeps the same URL across releases, this mix is reachable even when both files are correct on the server.

The usual fix is a URL that changes with the file's content, such as a build-time content hash. A hand-maintained version needs a check that fails when the file changes and the version does not. Versioning fixes new HTML with an old asset; it does not stop already cached HTML from requesting the old URL, so decide whether that URL must keep working. Reproduce the case by loading the new HTML with the previous asset at each layout state. A test in a fresh browser profile cannot show it.

##### UI-07: Value Conversion at the Client Boundary

Trace how dates and time zones, locales, numeric units, and identifiers transform between display values, draft state, storage, and API payloads. Do not assume the string shown on screen round-trips; check the parser and serializer. Where the contract requires it, preserve absence of a value distinctly from 0 or empty input. Translation quality and line breaking on screen are outside this rule's scope.

##### UI-08: API Connections and Failure Propagation

Check whether the handler calls the intended actual endpoint with the current resource identifier and credentials, maps the actual response and error contracts, and invalidates or refreshes the correct cache. Check response body parsing, download and object URL lifetimes, and whether the mock response is reachable in production as well. Security permissions and backend guarantees are agreed with the server-side review, and UI controls are not assumed to enforce them.

### 3. Verification and Use: What was confirmed, and what decision should it inform?

#### Evidence and Counter-Evidence: Is there any code that could overturn this claim?

Record actual identifiers and locations, runtime owners, triggers, events, requests, responses, and state changes in order, the broken contract, and the result visible to the user. Check places that could refute the claim, such as request guards, loaders, error boundaries, browser wrappers, and component primitives.

Distinguish what was traced from source (SOURCE_TRACED) from what was executed (EXECUTED). In browser evidence, record actual role, state, and browser conditions, and do not use source review as if it were screen observation. A reproducible regression test must fail because of the missing guard or wrong transition; a failure due to an unrelated timeout does not count as reproduction. A mock that responds only in order cannot prove an async race.

#### Writing Results: Is the form one a verifier can judge?

Write findings as unconfirmed candidates, and if context needed for judgment is missing, state that fact as well so the person verifying can decide. Each finding includes counter-evidence, conditions for the fix, and a proposed test. Even when there are no findings, record the paths examined, safeguards confirmed, and remaining scope. Findings specific to UX or the screen are not inserted into rule IDs UI-01 through UI-08.

### References

- [React effects and cleanup](https://react.dev/reference/react/useEffect)
- [HTML form control infrastructure](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html)
- [W3C accessibility guidance](https://www.w3.org/WAI/WCAG22/quickref/)
- [HTTP Caching, RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html) and [stale-while-revalidate, RFC 5861](https://www.rfc-editor.org/rfc/rfc5861.html)
- [MDN HTTP caching guide, cache busting](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)

## Opinionated Guidance

The question order, tables, and example values on this page are this domain's practical proposals. Take the actual pass criteria from requirements, existing decisions, and agreed product behavior; when they conflict with these proposals, follow the product decision and note the difference in the report.

## Platform-Specific Guidance

The default target is web UI running in a browser. The default responsive range (1440×900 and 390×844 CSS px, plus light and dark pairs when supported) follows the common rules in [UI Verification](index.md). When a comparison with native platform conventions is needed, also read [Platform Guides](../platform-guides/index.md), and do not use a mobile-size check as proof of real-device keyboard or touch behavior.

## Unsupported Absolutes

Do not confirm repeated rendering itself, development-only behavior, or the absence of a specific cancellation API as defects. Aborting a request does not prove the server had no effect, and client validation does not replace server permission checks.

## Verification Contract

Record each required check item from applying this page as pass, fail, unverified, or not applicable, and keep source-traced results separate from executed and observed results. Accept only verdict evidence produced after the target source was last modified. `scripts/validate-domains.mjs` checks this page's structure and membership.

## Source, License, And Attribution

Locally authored. Adapted to the repository's document conventions and translated into English from `references/client-runtime-review.md` (2026-11-23 revision) of the `ui-verification` verification bundle maintained by the StyleGallery owner, written in Korean. The judgment criteria from that source are unchanged; the cached-asset check in UI-06 was added in this repository on 2026-12-21 from the linked HTTP caching sources. External literature is summarized, not copied; per-source applicability is in [UI Verification Sources And Scope](sources.md). Documentation is licensed under [CC BY 4.0](../docs/LICENSE-CC-BY-4.0.txt).

## IA Navigation

Parent: [UI Verification](index.md).
Next: [Behavior Flow Test Design](behavior-flow-tests.md).
