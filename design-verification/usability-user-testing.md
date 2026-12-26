---
type: Domain Guide
title: Moderated Usability Testing
description: Propose or run small moderated usability tests with neutral tasks when terminology understanding or navigation success is uncertain.
aliases: ["moderated usability test", "user testing", "neutral task", "실제 사용자 테스트", "사용성 테스트", "중립 과업", "진행형 사용성 테스트"]
questions: ["When should a heuristic review become a real user test, and how do I write a neutral task?", "용어 이해나 탐색 성공이 불확실할 때 실제 사용자 테스트를 어떻게 제안할까?"]
domain: design-verification
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-19
---

# Moderated Usability Testing

Primary role: user test proposal and moderation guide.

This page assumes the common verdict and evidence rules in [UI Verification](index.md) (scope and expected values, counting only executed checks as verification, the four verdicts, severity, and reporting) and does not repeat them. Do not judge from this page alone.

## Repository Boundary

This page owns only proposing and running real user tests. When only a heuristic review was requested, do not start recruiting, contacting, recording, or scheduling participants; leave a test proposal in the report. This page covers verification methods for product UI work and does not change reusable Layout pattern CSS or the StyleGallery repository's evidence-admission rules.

## Reusable Method

Use this document to check with real users problems that are hard to decide from screen observation alone — for example, which of two phrasings is easier to understand, whether the first action can be found, or which side of a team's design debate actually works. An agent's screen review and browser verification do not count as user research, so do not call them real user testing.

### 1. Determining the Need: What Must Be Understood or Verified?

#### Is a Test Needed: Is This a Question Observation Cannot Answer?

Focus groups can explore needs, opinions, and value propositions, but they do not replace a usability test that observes task performance one person at a time. Rather than waiting for a large end-stage study, plan small iterative tests from an early stage. The book's low-cost iterative approach recommends 3–4 people per round, but adjust it to the product's risk and the research goal, and do not use it as a sample size for statistical proof. Do not delay to find a perfect representative participant; note the differences from the target user and interpret the results according to those conditions.

If only a heuristic review was requested, do not start participant recruitment, contact, recording, or test scheduling; leave it in the report as a test proposal. When asked to moderate a test itself, open the latest moderation script and observer materials from [the author's test material collection](https://sensible.com/download-files/) to confirm the required procedure, and do not copy those files into the skill for distribution.

### 2. Choosing the Method: What Evidence Will Be Gathered by What Method?

#### Moderation: How Do You Observe Without Giving Away the Answer?

1. Define the target users and meaningful tasks. You can start at any stage: competitor product, sketch, wireframe, prototype, or live screen. Do not give UI labels or click paths as if they were the right answer. Write “Please move next week's reservation to a different day and confirm the change,” and do not put the correct path into the task wording the way “Click the settings tab” does.
2. Have them explain what they think they can do on a screen they are seeing for the first time. Without hints that steer progress, observe the first choice and the expected result.
3. Have them think aloud while performing the task. The moderator listens neutrally and does not teach the path; only when the participant stops, use a non-leading question such as “What are you thinking right now?” Take assistive technology and the usage environment into account.
4. Record which wording they stopped at, what they expected incorrectly, what the first plausible path was, and whether help or going back was needed. Observers also each write down only a few of the most severe problems.
5. Distinguish observed behavior, participant statements, and the team's interpretation. Quote participant statements only when an actual record exists. Do not turn a new feature request directly into a requirement; identify the task that was blocked behind that request.

### 3. Verification and Use: What Was Confirmed and Which Decision Will It Inform?

#### Synthesis and Retesting: What Gets Fixed First and How Do You Look Again?

Immediately after the session, agree with the observers starting from the most severe problems. Do not let easy minor fixes push out a major problem, and before adding explanation, first consider solutions that remove unnecessary elements or make the choice clear. If users notice the problem right away, recover quickly without help, and there is no dissatisfaction or follow-on risk, the priority can be lowered. Otherwise, do not dismiss the problem because they eventually succeeded.

If changes were made, retest with the same tasks and conditions when possible. If re-recruitment or another run is not possible, leave a re-verification plan and the unverified scope. Do not generalize a small number of qualitative observations into success rates or preferences for the entire user population.

## Opinionated Guidance

The question order, tables, and example values on this page are this domain's practical proposals. Take the actual pass criteria from requirements, existing decisions, and agreed product behavior; when they conflict with these proposals, follow the product decision and note the difference in the report.

## Platform-Specific Guidance

The default target is web UI running in a browser. The default responsive range (1440×900 and 390×844 CSS px, plus light and dark pairs when supported) follows the common rules in [UI Verification](index.md). When a comparison with native platform conventions is needed, also read [Platform Guides](../platform-guides/index.md), and do not use a mobile-size check as proof of real-device keyboard or touch behavior.

## Unsupported Absolutes

Do not generalize the results of a small test into proportions of the whole user population. Do not record a task where the moderator gave away the right path as independent navigation success.

## Verification Contract

Record each required check item from applying this page as pass, fail, unverified, or not applicable, and keep source-traced results separate from executed and observed results. Accept only verdict evidence produced after the target source was last modified. `scripts/validate-domains.mjs` checks this page's structure and membership.

## Source, License, And Attribution

Locally authored. Adapted to the repository's document conventions and translated into English from `references/usability-user-testing.md` (2026-11-23 revision) of the `ui-verification` verification bundle maintained by the StyleGallery owner, written in Korean; the judgment criteria in the body are unchanged. External literature is summarized, not copied; per-source applicability is in [UI Verification Sources And Scope](sources.md). Documentation is licensed under [CC BY 4.0](../docs/LICENSE-CC-BY-4.0.txt).

## IA Navigation

Parent: [UI Verification](index.md).
Next: [UI Verification Sources And Scope](sources.md).
