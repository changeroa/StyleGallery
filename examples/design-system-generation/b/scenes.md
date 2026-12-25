---
type: Example Record
title: "Scene Set Plan — Product B (입고데스크, 1440x900 Desktop Web Tool)"
description: "Raw output of the design system generation trial."
---

# Scene Set Plan — Product B (입고데스크, 1440x900 Desktop Web Tool)

> Note: `../ui-verification/state-design.md` referenced by `guides/webpage-generation-workflow.md` is not included in this workspace, so state names below follow the four axes defined directly in `guides/webpage-generation-workflow.md` (Base, Time axis, Event axis, Extremes). All PO numbers, license plates, carriers, and item counts below are **sample data**.

## Agreed Product Behavior Rules (Settled Before Drawing)

- **Count rule**: Status filter tab counts (`전체 14`, `대기 8`, `검수중 3`, `이상 1`, `완료 2` — sum = 14) must match the sum of rows across statuses; KPI cards at top summarize today's shift totals consistently.
- **Filter & search rule**: Selecting a status tab filters the shipment queue locally without page reload (so no refetching spinner occurs); typing in the search box matches PO number, vehicle number, or carrier name. Clicking `초기화` resets both the search string and status tab to `전체`.
- **Reconciliation & validation rule (Screen 2)**: Each line item compares expected quantity (`예정 수량`) against scanned/entered received quantity (`실입고 수량`). When `실입고 수량 != 예정 수량`, the row displays a `수량 불일치` error state and requires a non-empty discrepancy reason (`부족/파손 사유`) before `입고 확정` can succeed.
- **Color role rule**: Strictly use the 7 normalized tokens (`background`, `surface`, `text`, `muted`, `accent`, `border`, `error`). No extra pastel pink/yellow status tints: normal statuses use `background`/`surface` + `border` + `text`/`muted`; discrepancy/damage statuses use `error` text and `1px` `error` border on `surface`; primary actions use `accent` fill with `surface` (`#FFFFFF`) text.

---

## Screen 1: 입고 대기 목록 및 도크 현황 (Incoming Shipment Queue)

- **Use case & pattern stack**: Desktop operations dashboard + list-detail (`scroll-body-shell` / `page-grid` with top utility bar, 4-card KPI strip, main 8-column queue table + `340px` right-hand dock summary inspector). Scroll owner: document/workspace body.
- **Layout constraints (recorded separately from tokens)**: Viewport `1440x900` CSS px; top header height `56px`; main grid `1fr 340px` with `24px` gutter; table row height `48px`; controls height `36px`; tabular numerals (`font-variant-numeric: tabular-nums`) on all PO, dock, and quantity columns.

| Scene and viewport | What happened | What changes | What stays | What disappears | Rule used |
| --- | --- | --- | --- | --- | --- |
| **Base** (`1440x900`, generated as `images/04-screen-1-base.jpg` from specimen `01-specimen-1.jpg`) | Mid-shift view of today's incoming queue with 14 total shipments (sample data): top navigation (`입고데스크`, `입고 대기 목록` active, `검수 작업`, `도크 현황`), 4 KPI summary cards (`전체 예정 14건`, `도크 대기 8건`, `검수 진행 3건`, `수량 이상 1건`), filter tabs + search bar + `새 입고 등록` secondary CTA, dense 8-column table (6 visible rows including Dock #03 `수량 불일치` error row and Dock #01/#04 `검수 시작` primary actions), and right-hand selected dock summary card (`도크 #04 - 입고 요약`, sample data). | Initial baseline desktop workspace. | All color roles (`#F8F9FB`, `#FFFFFF`, `#10182B`, `#637388`, `#204ED9`, `#7B90AD`, `#DB2728`), type hierarchy, `0/2/4px` tight corners, `1px` solid borders, `shadow: none`, and `2px` outline icons from `01-specimen-1.jpg`. | None (baseline). | Base state; incoming queue rows and primary `검수 시작` / `오류 확인` actions hold primary visual weight. |
| **Time axis — Scrolled / Live Sync** (planned, not separately generated) | Clerk scrolls queue table down to inspect later docks (`도크 #07`..`#12`) while timestamp updates (`최근 동기화: 14:22`). | Lower rows scroll into view; caption timestamp updates. | Top utility bar, KPI strip, filter bar, right-hand inspector frame. | Earlier rows scroll above table fold. | Normal scroll without unnamed nested scroll traps. |
| **Event axis — Filtered to Discrepancy** (`1440x900`, generated as `images/05-screen-1-event.jpg` edited from `04-screen-1-base.jpg`) | Shift lead clicks the `이상 1` status filter tab and selects Dock #03 (`PO-2026-0826`, sample data) to inspect the shortage. | Active filter tab switches from `전체 14` to `이상 1`; queue table displays only the 1 matching row (`도크 #03 · PO-2026-0826 · 수량 불일치`) plus an active filter clear button (`필터 초기화`); right-hand summary panel updates to `도크 #03 - 수량 불일치 상세` showing expected `1,600 EA` vs received `1,588 EA` (`-12 EA`) with primary `검수 화면 열기` button. | Top navigation bar, 4 KPI cards, table column header structure, outer margins, all color roles, borders, typography, and `4px` corners. | Non-discrepancy rows (`도크 #01`, `#02`, `#04`, `#05`, `#06`) disappear from the filtered table. | Event axis (filter + select); local filtering with explicit clear action and consistent counts (`이상 1` = 1 visible row). |
| **Extremes — No Results & Long Vendor Name** (planned, verified in CSS) | Search query matches 0 shipments, or carrier name exceeds 20 Korean characters. | Table body shows a structured empty state (`검색 조건에 맞는 입고 건이 없습니다.`) with `검색 초기화` secondary button; long carrier names truncate/wrap cleanly without breaking column alignment. | Header, KPI strip, table header row, inspector frame. | Data rows during empty match. | Extremes: zero results and long text stress. |

---

## Screen 2: 입고 검수 및 수량 대조 (Shipment Receiving & Inspection)

- **Use case & pattern stack**: Structured form + tabular verification workspace (`page-grid` with top header + breadcrumb, shipment metadata summary bar, left `1fr` line-item quantity reconciliation table with inline numeric inputs, right `380px` discrepancy log & confirmation panel). Scroll owner: document scroll.
- **Layout constraints (recorded separately from tokens)**: Viewport `1440x900` CSS px; top header height `56px`; 2-column body `1fr 380px` with `24px` gutter; numeric input width `96px`, height `36px`; tabular numerals across all SKU and quantity cells.

| Scene and viewport | What happened | What changes | What stays | What disappears | Rule used |
| --- | --- | --- | --- | --- | --- |
| **Base** (`1440x900`, generated as `images/06-screen-2-base.jpg` from specimen `01-specimen-1.jpg`) | Clerk opened `PO-2026-0826` (`도크 #03`, `롯데글로벌`, `인천 88바 5542`, sample data) to reconcile 5 SKU line items. | Header with breadcrumb (`입고 대기 목록 > PO-2026-0826 검수`), shipment metadata bar (dock, carrier, vehicle, barcode scan input in focused state), main 6-column reconciliation table (SKU, 품목명, 로케이션, 예정 수량, 실입고 수량 input, 판정 status — 4 matched items and 1 item with `-12 EA` shortage), and right-hand confirmation panel showing totals (`예정 1,600 EA / 실입고 1,588 EA / 차이 -12 EA`), discrepancy reason input, and primary `입고 확정` + secondary `임시 저장` buttons. | All color roles, type hierarchy, `0/2/4px` radii, `1px` borders, `shadow: none`, and `2px` outline icons from `01-specimen-1.jpg`. | None (baseline). | Base state; expected vs received reconciliation and confirmation controls dominate. |
| **Time axis — Draft Saved** (planned, verified in HTML) | Clerk clicks `임시 저장` mid-inspection. | Inline status caption in footer updates to `임시 저장됨 · 14:25`. | Table inputs, shipment header, right-hand panel layout. | Unsaved indicator badge. | Time axis (settled draft state). |
| **Event axis — Validation Error on Submit** (`1440x900`, generated as `images/07-screen-2-event.jpg` edited from `06-screen-2-base.jpg`) | Clerk clicks `입고 확정` while SKU `SKU-4410` has `-12 EA` shortage (`388 / 400 EA`) without filling in the required shortage/damage reason. | Shortage/damage reason input switches to `error` (`#DB2728`) border with inline error message (`수량 불일치(-12 EA) 사유를 입력해야 입고 확정이 가능합니다.`); a top-of-panel `1px` error-bordered alert strip summarizes the blocking issue; SKU `SKU-4410` quantity input shows `error` border. | Top navigation bar, shipment metadata bar, all 4 matched rows (`일치`), total counters, table headers, button layout, and all design tokens. | Neutral helper hint under the reason field is replaced by the explicit validation error message. | Event axis (validation failure blocking invalid submission). |
| **Extremes — Very Many Line Items & Zero Discrepancy** (planned, verified in CSS) | Shipment has 40+ line items or all quantities match with `0 EA` variance. | Reconciliation table extends cleanly in normal document scroll; when variance is `0 EA`, discrepancy reason field becomes optional/disabled and `입고 확정` submits without warning. | Header, summary bar, right-hand confirmation structure. | Discrepancy warning alert when variance is 0. | Extremes: many items and optional field omission. |

---

## Reference Generation Outcomes & Defects Not Copied

- `images/04-screen-1-base.jpg` (`prompts/04-screen-1-base.txt`): **Generated** with chosen specimen `images/01-specimen-1.jpg` attached via `ImagePaths` (`16:9` aspect ratio, closest supported to `16:10`).
  - *Visible defects not copied into `screen-1.html`*: Extra pale pink tint inside the `수량 불일치` badge and extra pale blue/gray fills behind status chips (all replaced in code using only the 7 normalized tokens: `--color-surface`/`--color-background` with `1px` `--color-error`/`--color-accent`/`--color-border` outlines).
- `images/05-screen-1-event.jpg` (`prompts/05-screen-1-event.txt`): **Not generated** — prompt was sent with `04-screen-1-base.jpg` attached, but `generate_image` returned HTTP 503 `UNAVAILABLE` (server capacity exhausted after 10 images across both products). Interactive `이상 1` filtering, search reset, and Dock #03 inspector switching were built directly in `screen-1.html` from the scene table and `tokens.json`.
- `images/06-screen-2-base.jpg` (`prompts/06-screen-2-base.txt`): **Generated** with chosen specimen `images/01-specimen-1.jpg` attached via `ImagePaths` (`16:9` aspect ratio).
  - *Visible defects not copied into `screen-2.html`*: Extra pale green fill behind `일치` badges, pale pink fill behind `부족 -12`, soft blue glow halo around focused barcode input, and minor Korean glyph glitches (`파렛트`, `부족`, `필수`). Built cleanly with crisp `1px` borders, `shadow: none`, and exact 7 tokens.
- `images/07-screen-2-event.jpg` (`prompts/07-screen-2-event.txt`): **Not generated** — prompt was sent with `06-screen-2-base.jpg` attached, but `generate_image` returned HTTP 429 `RESOURCE_EXHAUSTED`. Interactive live quantity recalculation and submit validation error alert were built directly in `screen-2.html` from the scene table and `tokens.json`.

## Five-Item Tone Judgment (Built Captures vs Chosen Specimen `images/01-specimen-1.jpg`)

> Note: Per `reference-reuse.md`, an independent reviewer should confirm this when shipping; recorded here as builder self-verification after comparing `screen-1.png` and `screen-2.png` directly against `images/01-specimen-1.jpg`.

| Item | `screen-1.png` (입고 대기 목록 및 도크 현황) | `screen-2.png` (입고 검수 및 수량 대조) | Match? |
| --- | --- | --- | --- |
| Color roles | Cool `#F8F9FB` canvas, `#FFFFFF` panels, `#10182B` ink, `#637388` muted labels, `#204ED9` restricted to active nav/filter tab, selected row indicator, and primary `검수 시작` actions; `#DB2728` strictly on `수량 이상 1건`, `수량 불일치` badge, and `오류 확인` button. Zero extra tints. | Same 7 roles: `#204ED9` on active nav, focused barcode scan input, and primary `입고 확정` CTA; `#DB2728` strictly on SKU-4410 discrepancy input/badge and `-12 EA` total diff. | Match |
| Type hierarchy | Bold `26px` display page title and KPI figures, `20px` brand, `18px` inspector heading, `16px` body, `14px` tabular rows/labels matching Block 02 hierarchy. | Same scale and tabular numeral alignment across PO title, panel headings, reconciliation table, and right-hand summary. | Match |
| Corner radius | Tight `4px` panels, buttons, and search input; `2px` compact status badges; `0px` table dividers — exact match to Block 07/08. | Tight `4px` panels, inputs, buttons, and alert box; `2px` dock pill and 판정 badges; `0px` table row lines. | Match |
| Border and shadow | Completely flat (`shadow: none`), crisp `1px` solid `#7B90AD` structural borders across KPI cards, queue panel, table rows, and inspector. | Flat (`shadow: none`), uniform `1px` solid borders separating scan toolbar, 5-row table, inputs, and confirmation panel. | Match |
| Icon style | All icons (box brand mark, bell, plus, search, warning triangle, barcode) use uniform `2px` round-cap outline SVGs matching Block 06. | All icons (box brand mark, user, barcode, alert triangle) share exact `2px` round/round outline stroke. | Match |

