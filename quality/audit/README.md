---
type: Quality Reference
title: Audit Ledger
description: JSON ledger that tracks a principle-based design audit from violation to verified fix, and the command that reports its progress.
aliases: ["audit ledger","design audit progress","violation tracker","audit status command","heuristic evaluation ledger"]
questions: ["How do I track design audit violations through fix PRs to verification?","How do I check that a design audit covered every principle?"]
---

# Audit Ledger

Primary role: progress record for a design audit.

A design audit against HIG-derived principles and AI-slop patterns produces many findings. The ledger records each finding once and follows it to a verified fix, so progress is computed instead of re-described in every report.

## Audit Kit

Start with [Persona And Journey](persona-journey.md), define [Ideal States And Checks](ideal-state.md), and prioritize observations with the [Severity Scale](severity.md).

```sh
stylegallery audit init https://example.com --out ./audit
stylegallery audit check https://example.com --json --viewports 320,768,1440
stylegallery audit check ./index.html --json
stylegallery audit check https://example.com --profile content --timeout 180
```

`init` writes `audit.md` and `ledger.json` without overwriting existing files. The ledger pre-lists universal/adapt HIG principles and every slop catalog id with no violations triaged. Fill the product-specific assumptions and manual scenarios before claiming coverage.

`check` runs the shared showcase browser measurements and every machine-detectable [slop rule](../../design-verification/anti-patterns.md). JSON includes check ids, principle/slop ids, verdicts, and evidence. Review-only rules remain review questions, never machine failures. Use on a test instance: the dishonest-CTA rule activates controls and can trigger real actions. Third-party blocking is the offline test; it does not simulate a service-worker cache or a fully disconnected first visit.

`check` always ends. `--timeout <seconds>` (default 120, 10-3600) bounds the whole run, and each stage (every viewport pass, hash navigation, short viewport, offline, no-script, slop measurement, interactive states, CTA activation) receives a share of the remaining time. A stage that overruns has its browser contexts closed. The report then carries `timed_out: true`, `verdict: "partial"`, the checks that did finish, and `status: "timed_out"` on the rest. `stages` lists each stage's duration and outcome. Live pages are sampled: at most 24 controls are hovered and 8 calls to action are activated, and `evidence.skipped` records how many were sampled, hidden, or unreachable.

Before checking, the page is opened once. When its content never renders (an HTTP error status, a bot challenge, fewer than 80 characters of text and no media, or an empty `main` landmark), the report is `verdict: "blocked_or_empty"` with the reason and signals, and no check runs. Otherwise the page profile is resolved: `--profile landing|app|content`, or `auto` (the default) from the rendered signals. Each check carries a `severity` (`error`, or `warning` when the profile relaxes it; see [Page Profiles](../../design-verification/anti-patterns.md#page-profiles)) and a `status` of `pass`, `fail`, `warn`, `timed_out`, `skipped`, or `not_applicable`. Not-applicable checks have null pass and severity. `ok` is true only when every error-severity check passed and nothing timed out. `verdict` is `pass`, `fail`, `partial`, or `blocked_or_empty`.

`node scripts/test-audit-realsites.mjs` replays local reproductions of the 2026-10-19 run on 12 live homepages (`tests/fixtures/audit-realsites/`) and fails if a fixed false positive returns, a true violation stops failing, or a run overruns its budget. `node scripts/audit-realsites-live.mjs` re-runs the 12 live sites one at a time; it needs network access and is not part of CI.

Content-profile empty-screen checks require no rendered text or media, rather than applying the landing density floor. Transition speed with no positive-duration link or button samples is `status: "not_applicable"`, `pass: null`, and `severity: null`; the separate static-response check still runs. Unsettled hover and focus samples are recorded under `evidence.skipped`, not called unchanged. Completed local fixtures run twice and must produce identical statuses; live pages can change between runs and make no such guarantee.

The public MCP server exposes `audit_init`, `audit_check`, and `audit_status` separately from the frozen v1 knowledge interface. `audit_init` writes consumer-owned files; `audit_check` visits and interacts with its target; neither mutates governed knowledge.

## Ledger Structure

The schema is [`ledger.schema.json`](ledger.schema.json). One ledger covers one audited subject:

```txt
principle_id -> violations[] -> fix (PR) -> check_id -> status
```

- `principle_id`: an HIG universal principle id (`hig.<section>.<slug>`) or an AI-slop catalog id (`slop.<slug>`). A principle with an empty `violations` list is reported as having no violations triaged, so an unexamined principle stays visible.
- `violation_id`: unique across the ledger. Each violation names at least one screenshot path, a `severity` on the NN/g 0-4 scale (0 not a usability problem, 1 cosmetic, 2 minor, 3 major, 4 catastrophe), and `persona_refs` and `journey_refs` ids.
- `fix`: the pull request, as `pr_url`, `pr_number`, or both.
- `check_id`: the check that proves the fix, preferably one that has been shown to fail on the broken state.
- `status`: `open`, `fixing`, `fixed`, `verified`, or `wont_fix`. `fixing`, `fixed`, and `verified` require `fix`; `verified` also requires `check_id`; `wont_fix` requires a `note` with the reason.

## Progress Command

```sh
stylegallery audit status audit/ledger.json
stylegallery audit status audit/ledger.json --principles principles.json --json
```

The command validates the ledger against the schema and the unique-id rules, then prints counts per status and severity, percent verified over actionable violations (`wont_fix` excluded), and the principles with no violations triaged. With `--principles`, it also fails when an id from that list is missing from the ledger. The list may be an array of ids, an array of objects with `id` or `principle_id`, or an object with a `principles` array. Exit code 0 means a valid ledger and complete coverage.

## Boundaries

- A `verified` status records that a named check passed. It does not prove usability; screenshot diffs show rendered change, not usability ([Visual QA Evidence](../evidence/visual-qa.md)).
- The ledger holds no visual values and is not a Layout input.
- Severity is a reviewer judgment on the NN/g scale, not a measured quantity.

## IA Navigation

Parent: [Quality Gates](../index.md).
Next: [Visual Evidence Gate](../gates/visual-evidence.md).
