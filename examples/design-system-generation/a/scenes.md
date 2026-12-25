---
type: Example Record
title: "Product A Scene Tables"
description: "Raw output of the design system generation trial."
---

# Scene Set & UI State Plan — Product A (초록일지)

Reference specimen: `images/01-warm-soft.jpg` | Viewport: `390×844 CSS px` | Pattern stack: `scroll-body-shell`, `stack`, `cluster`, `card-grid` (single-column mobile stack).

## UI State Table (`state-design.md`)

| State and evidence | Explanation shown to the user | Possible next actions | Required read/write requests | What must not appear or run | Next state and how to confirm it |
| --- | --- | --- | --- | --- | --- |
| Screen 1 — Ordinary filled (`오늘의 돌봄`, 4 items: 1 overdue, 2 due today, 1 completed; sample data) | Header shows date, summary counts (`전체 4`, `미룬 돌봄 1`, `완료 1`), and overdue warning on `몬스테라 알보` | Complete individual plant care, switch filter tab, open plant detail (`screen-2`), complete all remaining care | Read today's care list; write care log on tap | No empty-state illustration, no error toast, no unrequested polling | Tapping `물주기 완료` updates item to completed and decrements remaining count |
| Screen 1 — Filtered (`미룬 돌봄 1` tab selected; sample data) | Tab `미룬 돌봄 1` is selected (weight + accent edge); shows only overdue plant (`몬스테라 알보 · 물주기 연체 2일째`) | Tap `물주기 완료` to resolve overdue task, switch back to `전체 4` | Client-side filter on loaded list (no refetch) | Non-overdue cards must not appear; no unnecessary network fetch | Completing the overdue item clears the overdue count to 0 |
| Screen 1 — All done (empty remaining; built in code) | Clear completion message (`오늘 예정된 돌봄을 모두 마쳤어요`) | View completed items (`완료` tab) or browse plant detail | None | Do not show overdue error banner or disabled primary action without explanation | Switching to `완료` shows completed log |
| Screen 2 — Ordinary filled (`식물 상세 및 관리 기록`, sample data: `몬스테라 알보`) | Shows current moisture/overdue status, 7-day schedule, recent care history, and care log form | Submit new care record, adjust interval/date/memo, return to `오늘의 돌봄` | Read plant detail & history; write new care record on submit | No validation errors before user edits/submits | Saving prepends new record to history and clears overdue banner |
| Screen 2 — Input validation error (`마지막 물 준 날짜` invalid format / empty required field) | Field border switches to `error` (`#C24932`), inline error text explains exact fix (`YYYY.MM.DD 형식으로 입력해 주세요`), entered values stay intact | Correct invalid field and resubmit | None (blocked before write request) | Do not clear valid fields, do not fire write request, do not show server-failure banner | Entering valid date clears error and enables save |
| Screen 2 — Save failure (built in code / documented) | Banner explains save failed and keeps entered form values | Retry save (`다시 저장`) | Retry write on explicit click | Do not discard user input or claim saved | Successful retry updates history |

## Scene Set Table (`webpage-generation-workflow.md`)

All data below is **sample data**.

| Scene and viewport | What happened | What changes | What stays | What disappears | Rule used |
| --- | --- | --- | --- | --- | --- |
| `04-screen-1-base` (`390×844`) | Base ordinary filled state of `오늘의 돌봄` | Full mobile screen layout built from `01-warm-soft.jpg` tone | 7 color roles, type hierarchy, 6/8/18px radii, 1px borders, flat fills (`shadow: none`), 1.5px outline icons | Specimen sheet framing and non-screen blocks | Reference Reuse step 2 |
| `05-screen-1-overdue-filter` (`390×844`) | User tapped `미룬 돌봄 1` filter tab (Event axis) | `미룬 돌봄 1` tab becomes selected (accent border + bold), only `몬스테라 알보` overdue card shows with expanded care prompt | Top header, date, segmented tab bar structure, bottom navigation bar, visual tokens | Due-today (`테이블야자`, `스킨답서스`) and completed (`올리브나무`) cards | Event axis edit from `04-screen-1-base` |
| `06-screen-2-base` (`390×844`) | Base ordinary filled state of `식물 상세 및 관리 기록` for `몬스테라 알보` | Screen content switches to back header, plant status card, care-log form, and recent history list | All 7 color roles, type scale, corner radii, 1px borders, outline icon style, flat elevation | Screen 1 list and filter tabs | Reference Reuse step 2 |
| `07-screen-2-validation-error` (`390×844`) | User entered `2026.00.99` in `마지막 물 준 날짜` and tapped `기록 저장하기` (Event axis) | Date input outline turns `error` (`#C24932`), inline error text appears below input, existing memo text stays preserved | Back header, plant status summary, watering interval input, memo text, history section below | Default muted outline on date input | Event axis edit from `06-screen-2-base` |

*Note on omitted scenes & generation status:* A refetching/loading scene is omitted for Screen 1 filtering because tab filtering operates on already-loaded daily care data (`webpage-generation-workflow.md` rule). Time-axis loading and extreme long-text stress states are handled and verified in HTML/CSS code. Generated images achieved: 5 total for Product A (`01-warm-soft.jpg`, `02-quiet-editorial.jpg`, `03-fresh-tactile.jpg`, `04-screen-1-base.jpg`, `05-screen-1-overdue-filter.jpg`). Generation of `06-screen-2-base` and `07-screen-2-validation-error` was halted after the built-in `image-generator` model returned `HTTP 429 RESOURCE_EXHAUSTED (resets after 4h41m)` on Product B's `06-screen-2-base`; per `reference-reuse.md`, `screen-2.html` was built strictly from `tokens.json`, the chosen specimen `images/01-warm-soft.jpg`, `images/04-screen-1-base.jpg`, and the scene/state tables above.

## Reference Reuse & Tone Verification (`reference-reuse.md`)

Compared `screen-1.png` (`390×844`) and `screen-2.png` (`390×844`) directly beside `images/01-warm-soft.jpg`:

| Check | `screen-1.png` | `screen-2.png` | Notes |
| --- | --- | --- | --- |
| Color roles | **pass** | **pass** | Exact 7 roles from `tokens.json`; `accent` (`#436950`) used only for primary CTA and active selection; `error` (`#C24932`) only for overdue status/validation; zero 8th tint colors. |
| Type hierarchy | **pass** | **pass** | Title (`24px/700`), heading (`18px/600`), body (`16px/400`), label (`14px/600`), caption (`14px/400`) preserve specimen order and contrast. |
| Corner radius | **pass** | **pass** | Controls/badges use `6px` (`radius[0]`), cards/containers use `8px` (`radius[1]`). |
| Border and shadow | **pass** | **pass** | Flat (`shadow: none`); cards separated by `1px` `border` (`#E3DACD`); inputs and secondary buttons outlined with `1px` `muted` (`#687368`, ≥4.5:1). |
| Icon style | **pass** | **pass** | Uniform geometric inline SVG outline icons (`strokeWidth: 1.5`, `round` cap/join). |
| No clipped text / no control overflow | **pass** | **pass** | Verified visually at `390×844`; zero un-tokenized visual literals outside `:root`. |
| Independent (non-builder) tone judgment | **unverified** | **unverified** | Autonomous single-agent run; no external reviewer available. |
