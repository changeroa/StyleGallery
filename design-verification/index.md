# Design Verification

Primary role: Design Verification domain hub.

Korean label: UI 검증. This domain chooses which UI verification to run when a frontend screen is built, changed, or reviewed, and applies the verdict and evidence rules common to every verification. This page is the domain's single entry point. Decide first which question the request must answer, and read only the documents it needs. The common rules on this page apply unchanged to every document in the domain. The documents do not repeat these rules, so do not judge from a single document alone.

## Scope Boundary

In scope: per-state guidance and next actions, client runtime defect code review, test design for continued, interrupted, and retried flows, browser E2E evidence verdicts, checks that layout, selection, input, focus, and scroll are preserved during state transitions, exploratory QA from a first-time user's perspective with HAR reports, usability review with Krug's principles, and the verdict, evidence, severity, and reporting rules common to all of these.

Out of scope: reusable Layout pattern CSS and layout structure (Layout), timing, interruption, and review of movement (Motion), solution patterns for state ownership and request races (Design Engineering State Management), evidence-admission rules for StyleGallery's own claims (Quality), outcome checks for Showcase works (Showcase QA), backend work with no screen, and simple site browsing.

## Start Here

| Question to answer | Document to read |
| --- | --- |
| For states such as not ready, waiting, empty result, and failure, what should the user see and which next action should stay open? | [UI State Guidance And Next Actions](state-design.md) |
| Which scenarios and easy-to-miss counterexamples should verify state regressions? | [UI State Regression Cases](state-design-cases.md) |
| Can request order, component lifetime, form events, storage and SSR, value conversion, or API wiring make the client result wrong? | [Client Runtime Defect Review](client-runtime-review.md) |
| How are tests designed for features that continue, stop, and retry, and how do you confirm the tests catch the defect? | [Behavior Flow Test Design](behavior-flow-tests.md) |
| What evidence in a real browser decides pending, failure, recovery, and preservation of the chosen design? | [Browser Evidence And Verdicts](browser-evidence.md) |
| While state changes, which of layout, selection, input, focus, scroll, and text rendering must stay and which must disappear? | [Transition Stability Conditions](transition-stability.md) |
| Which test code checks that position, focus, and scroll are preserved while a response is held? | [Transition Stability Test Methods](transition-stability-tests.md) |
| How do you explore a whole service journey as a first-time user and report it with HAR and screen evidence? | [Exploratory UX QA And HAR Reports](exploratory-qa.md) |
| Where does a user who scans a screen, understands it, and makes a first choice have to stop and think unnecessarily? | [Krug Usability Review](usability-review.md) |
| Is a real user test needed because term understanding or navigation success is uncertain? | [Moderated Usability Testing](usability-user-testing.md) |
| Which literature do the criteria come from, and how far do they apply? | [UI Verification Sources And Scope](sources.md) |

Do not read every document just because there is UI code. When one task spans several questions, read those documents together, but judge each problem once, in the document where its cause lives.

## Common Verification Rules

The common rules below apply unchanged to every document in this domain. The documents do not repeat them, so do not judge from a single document alone.

### 1. Need: Which question must this work answer?

Look at the request and the scope of the change and pick only the questions above that actually need an answer.

#### Scope and expected values

Verify the requested flow and the states affected by the change first. Do not force a whole-service check or execution of every state combination on a small fix; choose representative and boundary conditions based on the actual code paths and user impact.

Take expected values from requirements, existing decisions, and agreed product behavior. Do not treat the current implementation or a screen just captured as the right answer, and separate stated requirements, behavior observed in the implementation, and inference. When a product rule is unclear, hold the verdict for that item and continue the checks that can be confirmed independently. Ask for confirmation only on important decisions that change the pass criteria, and proceed on the rest with the assumption recorded. Do not invent preservation, recovery, or duplicate-prevention requirements the feature does not have and then confirm them as defects.

### 2. Method: Which document and method produce the evidence?

The boundaries between documents are as follows. Whether per-state copy and next actions are right belongs to the state guidance document, and the code paths that make that state wrong belong to the client runtime defect document. Response reordering and async races belong to UI-02 in code review and to the behavior flow document in test design, while the transition stability document covers only what must remain on screen as a result of the race. Judging pending, failure, and recovery from the real screen and request and save records belongs to the browser evidence document. Exploratory QA owns broad journey exploration and the report format, and its individual judgment criteria follow the relevant document.

#### Count only what was executed as verification

Write source-traced results and results actually executed and observed separately. If you wrote only documents or test code, do not report execution verification as done, and do not assume you ran mobile screens, network control, or screen comparison that the tools do not support. Do not write as if you obtained files you did not create, screens you did not capture, or actions you did not perform, and do not invent line numbers or pass records.

A check that passed on a mocked response or dependency does not prove the real behavior of that dependency. Check a flow that passed on mocks once more under real data conditions, and if you could not, leave that part unverified. When verification starts, confirm whether the screen shows test data or real account data, note it in the report, and do not mix results from the two in one verdict.

Do not pass something only because a test tool was used or no error occurred. Do not claim a stronger guarantee than the test's observation scope.

#### Do not manipulate waits or criteria

Do not guess timing by waiting a fixed duration; wait for an observable event or state that shows the condition under test has been reached. Do not lengthen waits, widen tolerances, or change locators or expected values to make a test pass. Before adjusting a check to an unexpected UI change, first confirm it is the same target, action, and result. Do not change the product's expected behavior or pass criteria for test convenience.

#### Default range of screen sizes and themes

For responsive web with no specified device, check desktop 1440×900 and narrow mobile 390×844 CSS px by default, and if the product supports dark mode, check light and dark as a pair. These are representative values, not certification values for every device. If any size or theme in the default range was not checked, state in the report what was skipped and why, and exclude the skipped conditions from the verified scope. A mobile-size check does not prove real-device keyboard and touch behavior, and only the conditions actually run go into the results.

When the change affects responsive layout, the default pair is not enough. Add 320 CSS px, the width used by WCAG 2.2 [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) for vertically scrolling content, and both sides of each width where the layout changes. Check that no control extends past the viewport edge as well as that the page does not scroll sideways, and look at the capture: an overflow check can pass while a control is cut off.

#### Safety boundary

This domain is verification guidance; it grants no authority to install or run tools, change code, file external issues, deploy, or send external messages. A review request extends to findings and suggested fixes, and changes are made within the approved scope only when implementation was requested.

Run actions with external effects, such as publishing, scheduled publishing, email, SMS, payment, deletion, or changing a real user's permissions, only in a scope isolated for testing or explicitly allowed. For a final step that is not allowed, observe up to the step before it and leave the result unverified. Do not modify or delete other people's data or work, and do not attempt permission bypasses. Do not inject defects into production systems. Clean up test servers, tabs, data, and held requests you created after keeping the needed evidence, and do not terminate resources belonging to other work.

Remove or mask passwords, tokens, cookies, auth headers, and personal information in evidence and reports.

#### Browser tools

Browser operation follows the work environment's instructions and the tools the user specified. If a skill or document specifies a tool, read its current guidance first, and handle installation, update, and login problems through that tool's procedure. Do not copy commands or APIs into this domain's documents and freeze them. Reuse existing tests, response-control harnesses, and run records first when they exist.

### 3. Verification and use: What was confirmed, and which decision does it inform?

#### Four verdicts

Record each required check item as one of pass, fail, unverified, or not applicable.

Pass means the condition was reproduced and the expected behavior was confirmed with actual observed values and evidence. Fail means a result different from the expected behavior was confirmed; if even one required item fails, the scenario fails.

Unverified means the needed condition or observation could not be obtained. State whether it was blocked by permission, environment, or the safety boundary, not done in time, or only partly confirmed. Even with no failures, do not raise the whole to pass while a required item is unverified.

Not applicable means the item does not apply to this screen or flow. State why it does not apply, and do not classify unconfirmed items as not applicable.

Do not treat a state you cannot reproduce as normal. Record automated test passes and real browser results separately.

#### Accept only evidence from after the last change

Screens, captures, and records used for a verdict must be made after the target source was last modified; regenerate older evidence. Success on retry does not erase the first failure, and if you recovered through refresh, re-login, or an alternative path, record each result. Do not present records collected only on retry as evidence of the first failure. On failure, keep the initial condition, event order, expected value, actual result, and screens and request records before and after the action. Use the existing record format for results but keep missing required evidence recognizable, and do not reconstruct results from conversation memory alone.

#### Separate observation from interpretation

Write separately what was actually seen, inferences about user impact, and hypotheses about technical cause. If no real user research was done, call the review a heuristic review, and do not write as if user remarks, success rates, or conversion rates were observed. Do not invent unmeasured numbers or movement amounts. Do not end with "slow," "confusing," or "not intuitive"; explain what appeared after which action and what the user cannot know.

#### Count one cause once

Group problems from the same cause that show up across several screens or from several documents' perspectives into one finding, and gather the locations and representative evidence. Do not force together problems with different causes or user impact. Do not set a target number of problems, and do not raise personal taste to a defect.

#### Severity

Set severity by impact on the current task and write it separately from fix difficulty. If impact is uncertain, state it conditionally.

Critical harm is data loss or wrong real processing that happened or is imminent; when found, stop the related risky actions and report first. Blocking means the core task cannot be completed, or it causes hard-to-reverse wrong results or serious mis-operation, with little practical workaround. Major friction means completion is possible but meaningful wrong choices, re-entry, repeated actions, re-checking, workarounds, or delay occur. Minor friction is a local interpretation or navigation burden, or a readability, consistency, or micro-interaction problem, where the task can continue.

#### Report: what was confirmed, and what remains?

In the report, separate the verification target and environment and version, the data kind (test data or real account data), the screen sizes and themes checked, the scenarios run with per-item verdicts, evidence locations, the mocking and observation scope, unverified items with reasons, and remaining decisions. Distinguish implementation, testing, and deployment. Declare completion only within the verified scope, and if no problem was found, write that no evidence-backed problem was found within the observed scope. Do not say devices or states you did not check passed.

Do not force a separate analysis document on a simple fix. When explaining to users, describe the cause and the needed action in familiar words, and add the meaning of technical terms only where needed.

Read [UI Verification Sources And Scope](sources.md) only to explain the applicability of the sources or when criteria conflict.

## Related Checks

- [Consumer Migration Readiness](consumer-migration-readiness.md)
- [State verification matrix](state-management/verification.md)
- [Dark Mode Contrast](evidence-patterns/dark-mode-contrast.md)
- [AI-Slop UI Anti-Patterns](anti-patterns.md)
- [Emoji And Icon Anti-Patterns By Model](emoji-icon-anti-patterns.md)
- [Motion Review Workflow](motion/review-workflow.md)
- [Motion Usability Anti-Patterns](motion/usability-anti-patterns.md)

## How Design Verification Relates To Other Domains

- [Design Engineering](../design-engineering/index.md) defines the state and feedback contracts and solution patterns a product must keep. UI Verification judges whether those contracts held on the real screen and in requests. For example, when [Loading, Progress, And Feedback](../design-engineering/loading-and-feedback.md) and [State Management Verification Matrix](state-management/verification.md) define what to keep, this domain defines which evidence separates pass from fail.
- [Motion](../design-engineering/motion/index.md) owns the timing and review of movement. Transition stability looks only at what remains on screen as a result of movement.
- [Quality](../quality/index.md) covers the evidence used for claims in StyleGallery's own documents. This domain covers verification of product work that uses StyleGallery and does not change the repository's evidence grades.
- The repository's [example verification records](../examples/domain-interactions/verification.md) are real records this domain's verdict method can be applied to.

These pages are experimental. The criteria are practical proposals, not measured outcomes.

## Domain Contract

See [StyleGallery Domains](../DOMAINS.md) for lifecycle, provenance, page membership, and staleness rules.

## IA Navigation

Parent: [StyleGallery](../index.md).
Next: [UI State Guidance And Next Actions](state-design.md).
