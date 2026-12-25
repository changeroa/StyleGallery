---
type: Example Record
title: "Product B Scene Tables"
description: "Raw output of the design system generation trial."
---

# Scene Set & UI State Plan — Product B (입고데스크)

Reference specimen: `images/03-quiet-precision.jpg` | Viewport: `1440×900 CSS px` | Pattern stack: `scroll-body-shell`, `split-nav`, `page-grid`, `cluster`, dense data table.

## UI State Table (`state-design.md`)

| State and evidence | Explanation shown to the user | Possible next actions | Required read/write requests | What must not appear or run | Next state and how to confirm it |
| --- | --- | --- | --- | --- | --- |
| Screen 1 — Ordinary filled (`입고 대기 목록`, 12 shipments today: 5 waiting, 4 inspecting, 3 on hold; sample data) | Top bar shows shift/date, summary metrics (`전체 12`, `대기 5`, `검수중 4`, `보류 3`), table rows with dock, vehicle, waybill, cargo, qty, status, and action button | Search by waybill/plate, filter by status tab or dock, start/resume inspection (`검수 시작` → `screen-2`), view selected dock summary | Read today's shipment queue | No empty-table message, no error banner, no extra rainbow status fills | Clicking `검수 시작` opens `screen-2` with matching shipment ID |
| Screen 1 — Filtered (`보류 (3)` tab selected; sample data) | `보류 (3)` tab shows active `accent` underline + bold weight; table shows only the 3 held shipments with `보류` `error`-outlined status and hold reason | Open detail (`상세 확인`) to resolve discrepancy, clear filter back to `전체 (12)` | Client-side filter on loaded shift list (no refetch) | Waiting/inspecting rows must not appear; search & dock filters stay usable | Clearing filter restores all 12 rows |
| Screen 1 — Search no results (built in code) | Replaces table rows with clear no-results message while keeping search input and filters visible | Reset search/filter (`필터 초기화`) | None | Do not remove search bar or claim no shipments exist today | Clicking `필터 초기화` restores full queue |
| Screen 2 — Ordinary filled (`입고 품목 검수`, shipment `INV-20240901`, Dock 02; sample data) | Shows shipment metadata, barcode scan input, 4 line items with expected qty vs actual qty inputs, discrepancy reason dropdown, and right-hand confirmation summary | Scan barcode, edit received quantities, select discrepancy reason if mismatched, save draft (`임시 저장`), confirm receiving (`입고 확정`) | Read shipment line items; write draft or confirm receiving | No field error outlines before validation; disabled confirm action only if prerequisites fail with explanation | Clicking `입고 확정` validates counts and marks shipment completed |
| Screen 2 — Validation error (discrepancy without reason on item 2: expected `24 PLT`, received `22 PLT`, reason unselected) | Row 2 reason select and qty field show `error` (`#C43332`) outline + inline message (`예정 수량과 2 PLT 차이: 사유를 선택하세요`); top summary explains 1 unresolved discrepancy; `입고 확정` disabled with reason | Select discrepancy reason (`파손`, `누락`, `오배송`) or correct received quantity | None (blocked before write request) | Do not clear other rows' entered quantities; do not submit conflicting data | Selecting a reason clears the row error and enables `입고 확정` |

## Scene Set Table (`webpage-generation-workflow.md`)

All data below is **sample data**.

| Scene and viewport | What happened | What changes | What stays | What disappears | Rule used |
| --- | --- | --- | --- | --- | --- |
| `04-screen-1-base` (`1440×900`) | Base ordinary filled state of `입고 대기 목록` | Full 1440×900 desktop workspace built from `03-quiet-precision.jpg` tone | 7 color roles, type hierarchy, 4/6/12px radii, 1px borders, flat fills (`shadow: none`), 2px outline icons | Specimen sheet framing and non-screen blocks | Reference Reuse step 2 |
| `05-screen-1-hold-filter` (`1440×900`) | User clicked `보류 (3)` status tab (Event axis) | `보류 (3)` tab gets active `accent` underline + bold weight; table narrows to 3 held shipments (`INV-20240905`, `INV-20240909`, `INV-20240911`) with `error` outline status badges and `상세 확인` actions; count updates to `1 - 3 / 보류 3건` | Top navigation bar, KPI summary strip, search input, dock select, sidebar/dock panel, visual tokens | Waiting (`대기`) and inspecting (`검수중`) rows | Event axis edit from `04-screen-1-base` |
| `06-screen-2-base` (`1440×900`) | Base ordinary filled state of `입고 품목 검수` for `INV-20240901` | Main workspace switches to breadcrumb back link, shipment header, barcode scan field, dense SKU inspection table (4 items), and right-hand summary panel with `입고 확정` primary CTA | Top bar structure, all 7 color roles, 4/6/12px radii, 1px crisp borders, flat fills, 2px outline icons | Screen 1 queue table and status tabs | Reference Reuse step 2 |
| `07-screen-2-discrepancy-error` (`1440×900`) | Clerk entered `22` instead of expected `24` on SKU #2 without picking a discrepancy reason and clicked `입고 확정` (Event axis) | Row 2 reason select and input show `error` (`#C43332`) border + inline message (`차이 수량(-2 PLT) 사유를 선택하세요`); right summary panel displays error notice and disabled `입고 확정` button (`background` fill, `border` outline, `muted` text) | Top bar, shipment header, barcode input, rows 1, 3, 4 entered counts, all other summary totals | Active filled `accent` state of `입고 확정` button | Event axis edit from `06-screen-2-base` |

*Note on omitted scenes & generation status:* A refetching scene for tab filtering is omitted because shift shipment rows are already held client-side. Empty search and long-text stress checks are implemented and verified directly in code. Generated images achieved: 5 total for Product B (`01-crisp-dense.jpg`, `02-industrial-highcontrast.jpg`, `03-quiet-precision.jpg`, `04-screen-1-base.jpg`, `05-screen-1-hold-filter.jpg`). Prompt `prompts/06-screen-2-base.txt` was sent and failed with `HTTP 429 RESOURCE_EXHAUSTED (resets after 4h41m9s)` (recorded in `prompts/06-screen-2-base.error.txt`); `07-screen-2-discrepancy-error` was halted due to the same quota exhaustion. Per `reference-reuse.md`, `screen-2.html` was built strictly from `tokens.json`, the chosen specimen `images/03-quiet-precision.jpg`, `images/04-screen-1-base.jpg`, and the scene/state tables above.

## Reference Reuse & Tone Verification (`reference-reuse.md`)

Compared `screen-1.png` (`1440×900`) and `screen-2.png` (`1440×900`) directly beside `images/03-quiet-precision.jpg`:

| Check | `screen-1.png` | `screen-2.png` | Notes |
| --- | --- | --- | --- |
| Color roles | **pass** | **pass** | Exact 7 roles from `tokens.json`; `accent` (`#1A365B`) used only for primary actions and active selection; `error` (`#C43332`) only for hold/discrepancy alerts; zero rainbow or extra tint fills. |
| Type hierarchy | **pass** | **pass** | Display (`32px/700`), title (`24px/700`), heading (`18px/600`), body (`16px/400`), label (`16px/600`), caption (`16px/400` muted) maintain clear hierarchy without clipping. |
| Corner radius | **pass** | **pass** | Buttons/status tags use `4px` (`radius[0]`), inputs/selects use `6px` (`radius[1]`), workspace panels/KPI cards use `12px` (`radius[2]`). |
| Border and shadow | **pass** | **pass** | Flat (`shadow: none`); panels and table rows separated by `1px` `border` (`#D4D7DE`); inputs, selects, and secondary buttons outlined with `1px` `muted` (`#5E676E`, ≥5.3:1). |
| Icon style | **pass** | **pass** | Uniform geometric inline SVG outline icons (`strokeWidth: 2`, `round` cap/join). |
| No clipped text / no control overflow | **pass** | **pass** | Verified visually at `1440×900` (initial capture caught an unhidden `.empty-state` and search/barcode icon overlap, both fixed and re-captured); zero un-tokenized visual literals outside `:root`. |
| Independent (non-builder) tone judgment | **unverified** | **unverified** | Autonomous single-agent run; no external reviewer available. |
