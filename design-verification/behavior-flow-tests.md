---
type: Domain Guide
title: Behavior Flow Test Design
description: Design and run tests for continued, interrupted, retried, and concurrent behavior flows, with verdict criteria recorded before execution and a check that the test catches the defect.
aliases: ["flow test design", "retry test", "interruption test", "race condition test", "행동 흐름 테스트", "재시도 테스트", "중단 흐름 테스트", "연속 시나리오", "행동 흐름 테스트 설계"]
questions: ["How do I design tests for flows that continue, stop, and retry?", "이어지고 중단되고 재시도되는 기능의 테스트를 어떻게 설계할까?"]
domain: design-verification
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-19
---

# Behavior Flow Test Design

Primary role: test design workflow.

This page assumes the common verdict and evidence rules in [UI Verification](index.md) (scope and expected values, counting only executed checks as verification, the four verdicts, severity, and reporting) and does not repeat them. Do not judge from this page alone.

## Repository Boundary

This page owns the design and execution of behavior flow tests and confirming that the tests catch defects. Race judgments from a code-review perspective belong to UI-02 in [Client Runtime Defect Review](client-runtime-review.md), and what must remain on screen belongs to [Transition Stability Conditions](transition-stability.md). This page covers verification methods for product UI work and does not change reusable Layout pattern CSS or the StyleGallery repository's evidence-admission rules.

## Reusable Method

Use this document when designing and executing tests for features in which multiple actions and state changes occur in sequence, to verify that expected results and consistency are maintained even when individual actions continue, are interrupted, or are retried. Test scope is limited to the requested feature and the flows directly affected by it.

### 1. Determining the Need: What Must Be Understood or Verified?

#### Expected Behavior and Scope: What Are We Trying to Prove?

Identify, from requirements, existing decisions, implementation, and tests, the outcome the user is trying to achieve, the main actions and the states that change as a result of those actions, the party that owns each state and how long it is retained, the boundaries where external systems, asynchronous processing, or persistence intervene, and the expected behavior on failure, interruption, or retry.

#### Expanding Sequential Scenarios: At Which Boundaries Is It Prone to Break?

First define a representative happy path, then find the boundaries in that flow where errors are likely and select relevant variants.

From an ordering perspective, examine cases where an earlier operation completes late or processing order is reversed. From a repetition perspective, examine duplicate execution, retries, and revisiting the same target; from an interruption perspective, cancellation, leaving, termination, and connection loss; from a recovery perspective, reconnection, restart, and restoration to a saved state; and from a concurrency perspective, cases where multiple operations, users, or clients change the same state. Target change is when the account, item, condition, or context changes during an operation, and partial failure is when only some steps succeed, a success response is lost, or follow-up processing fails. Boundary data includes empty values, reaching a limit, deleted items, and permission changes.

Apply variants only when they are relevant to the feature, and address data loss, processing the wrong target, duplicate side effects, and unrecoverable risk first.

#### Recording Verdict Criteria Up Front: What Is Decided Before Execution?

Before writing test code or operating tools, define the initial conditions, the order of actions and external events, how to reproduce conditions such as delays, failures, and concurrent execution, the behavior that must be observed during processing, the final result and disallowed side effects, and the evidence used to judge execution results.

Also write down the relevant invariants. For example:

- A result applies only to the corresponding request, target, and version.
- A stale result does not overwrite the latest state.
- Retries do not produce disallowed duplicate side effects.
- Unconfirmed, failed, and empty results are not confused with one another.
- User input and already-confirmed data are preserved according to the defined rules.
- The completion report matches the actual storage and processing result.
- Interrupted operations can be restarted or recovered.

### 2. Choosing the Method: What Evidence Is Obtained by Which Method?

#### Choosing the Test Layer: Which Layer Can Catch This Defect?

Logic tests handle transition rules, calculations, validation, and conflict resolution; integration tests handle calls between components, persistence, and external system contracts. Interaction and end-to-end tests handle sequential operations that start from real entry points. Verify detailed conditions at the fast, stable lower layers, and confirm major flows with real components connected. Do not claim that static output inspection verified runtime changes. Rather than repeating existing tests, fill in missing boundaries and connections. Tool selection and execution follow the project's existing guidelines.

#### Controlling Conditions and Observing: Are You Watching the Process Too?

Where possible, explicitly control timing, response order, and failure points. An example of verifying the effect of a stale result is the following sequence.

1. Start operation A and hold its completion.
2. Change the conditions and start operation B.
3. Complete B and check the result.
4. Complete A late.
5. Verify that the defined freshness rules and side-effect conditions are maintained.

Applied to target switching, it works like this. If the user has switched to a different target (account, project, etc.), do not display a late response for the previous target as data for the current target. If selection must be reset when switching, specify that behavior in the transition conditions of the new target screen. When testing concurrent requests, confirm the start of each of the two requests, complete the responses in the intended order, and check that only data matching the currently queried target is reflected on screen. Checking only whether the last response is displayed on screen misses overwrites by stale responses.

Observe during processing any problem that could be missed by looking only at the final result, and if necessary check outputs, events, requests, and stored results as well. Also check that there are no related errors. If the conditions needed to reproduce cannot be created, leave the item unverified.

### 3. Verification and Use: What Was Confirmed and What Judgment Will It Inform?

#### Regression Tests and Detection Power: Does This Test Fail When a Defect Is Present?

If a fix is in scope, create a minimal reproduction test that exposes the cause, verify failure before the fix and passing after the fix where possible, and then verify the affected connected flows. Do not cover up failures with accidental success or a simple rerun.

When creating a new check system or reinforcing a recurring omission, deliberately inject a small relevant defect into an isolated test environment and confirm that the check fails. Do not force this into the full E2E run every time. Examples of defects to inject include a count mismatch, an invisible button, an off-screen popover, a duplicate request during processing, an error message left after success, a selection overwritten by a late response, and a toolbar shift during re-query. Each defect must fail in the check intended to catch it for the right reason, and an unrelated server error or timeout does not count as successful detection. After reverting the defect, also confirm a normal run, and record the results of the normal run, defect run, and recovery run separately.

#### Reporting: What Remains for Each Scenario?

Attach the common verdict to each scenario and record the verification target and environment/version, the main scenarios executed and their results, the location of reproduction tests or execution evidence, the scope of mocking and observation and important unverified items, and the problems found and decisions remaining.

## Opinionated Guidance

The question order, tables, and example values on this page are this domain's practical proposals. Take the actual pass criteria from requirements, existing decisions, and agreed product behavior; when they conflict with these proposals, follow the product decision and note the difference in the report.

## Platform-Specific Guidance

The default target is web UI running in a browser. The default responsive range (1440×900 and 390×844 CSS px, plus light and dark pairs when supported) follows the common rules in [UI Verification](index.md). When a comparison with native platform conventions is needed, also read [Platform Guides](../platform-guides/index.md), and do not use a mobile-size check as proof of real-device keyboard or touch behavior.

## Unsupported Absolutes

Test counts, coverage numbers, and the fact that a tool was used do not prove flow consistency. A mock that answers only in order cannot prove an async race.

## Verification Contract

Record each required check item from applying this page as pass, fail, unverified, or not applicable, and keep source-traced results separate from executed and observed results. Accept only verdict evidence produced after the target source was last modified. `scripts/validate-domains.mjs` checks this page's structure and membership.

## Source, License, And Attribution

Locally authored. Adapted to the repository's document conventions and translated into English from `references/behavior-flow-tests.md` (2026-11-23 revision) of the `ui-verification` verification bundle maintained by the StyleGallery owner, written in Korean; the judgment criteria in the body are unchanged. External literature is summarized, not copied; per-source applicability is in [UI Verification Sources And Scope](sources.md). Documentation is licensed under [CC BY 4.0](../docs/LICENSE-CC-BY-4.0.txt).

## IA Navigation

Parent: [UI Verification](index.md).
Next: [Browser Evidence And Verdicts](browser-evidence.md).
