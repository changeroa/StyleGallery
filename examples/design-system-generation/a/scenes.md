---
type: Example Record
title: "Scene Set Plan — Product A (잎새, 390x844 Mobile App)"
description: "Raw output of the design system generation trial."
---

# Scene Set Plan — Product A (잎새, 390x844 Mobile App)

> Note: `../ui-verification/state-design.md` referenced by `guides/webpage-generation-workflow.md` is not included in this workspace, so state names below follow the four axes defined directly in `guides/webpage-generation-workflow.md` (Base, Time axis, Event axis, Extremes). All plant names, watering dates, and volumes below are **sample data**.

## Agreed Product Behavior Rules (Settled Before Drawing)

- **Count rule**: The top progress count (`전체 5개 중 3개 완료`) counts only plants scheduled for care today (overdue + due today); completed tasks increment the numerator immediately and move to the completed section below.
- **Filter/tab rule**: Bottom navigation switches between top-level views (`홈`, `내 식물`, `일정`, `설정`); tapping a plant card opens Screen 2 (`식물 상세 및 상태 기록`).
- **Clear/validation rule**: Submitting a care log on Screen 2 requires selecting a care type (`물주기`, `분무`, `영양제`, `이상 기록`) and entering at least 2 characters when `이상 기록` is chosen; clearing the input resets the error banner on next valid input.
- **Color role rule**: Strictly use the 7 normalized tokens (`background`, `surface`, `text`, `muted`, `accent`, `border`, `error`). Primary CTAs use `accent` fill with `background` text; overdue/error alerts use `error` text/border; all icons use uniform `1.5px` round outline style (no filled active icon).

---

## Screen 1: 오늘의 돌봄 홈 (Today's Care Home)

- **Use case & pattern stack**: Mobile task queue (`stack`, `card-grid` single-column, `cluster`, sticky bottom navigation). Scroll owner: main document scroll above fixed bottom nav.
- **Layout constraints (recorded separately from tokens)**: Viewport `390x844` CSS px; single-column scroll content max-width `390px`; fixed bottom nav height `64px`; progress bar height `8px`; icon size `20px` (list/nav) / `16px` (inline button).

| Scene and viewport | What happened | What changes | What stays | What disappears | Rule used |
| --- | --- | --- | --- | --- | --- |
| **Base** (`390x844`, generated as `images/04-screen-1-base.jpg` from specimen `02-specimen-2.jpg`) | Ordinary filled morning state with 5 scheduled plants: 1 overdue (`스킨답서스`, sample data), 1 due today (`몬스테라 델리시오사`, sample data), and 3 already completed (`보스턴고사리` visible, sample data). | Initial baseline screen showing header (`잎새`, date `6월 12일 수요일`), today's progress summary (`전체 5개 중 3개 완료`), overdue alert card (`error` badge/border), due primary card with full-width `물주기 완료` CTA, completed card below, and 4-item outline bottom nav. | All color roles, type hierarchy, `4/8/12px` radii, `1px` hairline borders, `shadow: none`, and `1.5px` rounded outline icons from `02-specimen-2.jpg`. | None (baseline). | Base state; main task (completing due watering) sits highest in visual weight. |
| **Time axis — Scrolled / Settled** (planned, not separately generated) | User scrolls down past due cards to review completed plants for the day. | Completed cards (`보스턴고사리`, `아레카야자`, `산세베리아`, sample data) enter viewport; top date header scrolls out. | Bottom navigation bar, card widths, spacing, and visual tokens. | Top date greeting scrolls above viewport. | Normal document scroll; single scroll owner. |
| **Event axis — Task Completed** (`390x844`, generated as `images/05-screen-1-event.jpg` edited from `04-screen-1-base.jpg`) | User taps `물주기 완료` on `몬스테라 델리시오사`. | Progress count updates from `전체 5개 중 3개 완료` to `전체 5개 중 4개 완료` and progress bar fills to 80%; `몬스테라 델리시오사` moves into the completed group with a quiet `완료` check state and a subtle undo text action (`되돌리기`); `스킨답서스` overdue card becomes the sole remaining due action card. | Header (`잎새`, date, search/bell icons), outer margins, card geometry, color roles, typography, outline bottom navigation bar. | Active `물주기 완료` primary button on the `몬스테라` card disappears once marked done. | Event axis (complete + undo); counts match actual completed tasks. |
| **Extremes — Long plant name & 1 item only** (planned, verified in CSS) | User has only 1 plant with a long nickname (`거실 창가 대형 몬스테라 알보 바리에가타`, sample data) and missing optional watering volume. | Card heading wraps cleanly to 2 lines without overflowing the `390px` viewport; optional volume metadata omits cleanly without empty bullet separator. | Card padding, full-width primary CTA, bottom nav. | Secondary volume label when absent. | Extremes: long text wrapping and missing optional values. |

---

## Screen 2: 식물 상세 및 상태 기록 (Plant Detail & Care Log)

- **Use case & pattern stack**: Detail + form flow (`stack`, `cluster`, compact 2-column care criteria strip, inline log form, chronological history list). Scroll owner: document scroll.
- **Layout constraints (recorded separately from tokens)**: Viewport `390x844` CSS px; top app bar height `56px`; 2-column criteria grid (`1fr 1fr`); form input min-height `44px`; textarea min-height `88px`.

| Scene and viewport | What happened | What changes | What stays | What disappears | Rule used |
| --- | --- | --- | --- | --- | --- |
| **Base** (`390x844`, generated as `images/06-screen-2-base.jpg` from specimen `02-specimen-2.jpg`) | User opened `몬스테라 델리시오사` (sample data) from Home to inspect care criteria and record a new care log. | Top back navigation bar (`< 오늘의 돌봄`, plant name `몬스테라 델리시오사`, location `거실 창가`), care summary card (next watering `오늘`, interval `7일 주기`, light `간접광`, humidity `50~60%`, sample data), care log form (care type selector chips, note text input in default/focused state, primary `기록 저장하기` and secondary `물주기 미루기` buttons), and recent history list (3 sample entries). | All color roles, type hierarchy, `4/8/12px` radii, `1px` borders, `shadow: none`, and `1.5px` rounded outline icons from `02-specimen-2.jpg`. | None (baseline). | Base state; form flow stays within 390px single-column measure. |
| **Time axis — Saved / Settled** (planned, verified in HTML) | User submits a valid watering note; new record prepends to the history list. | New entry (`오늘 · 물주기 · 500ml 급수 완료`) appears at top of recent history; input resets to empty default state. | Plant header, care criteria strip, form structure. | Previous draft text in input. | Time axis (settled state). |
| **Event axis — Validation Error** (`390x844`, generated as `images/07-screen-2-event.jpg` edited from `06-screen-2-base.jpg`) | User selects `이상 기록` chip, enters a 1-character invalid note (`잎`), and taps `기록 저장하기`. | `이상 기록` chip shows active selection; note text input border changes to `error` (`#AE463A`); inline `error` helper message with outline alert icon appears below input (`증상 메모는 2자 이상 입력해 주세요.`); primary save button remains available to retry. | Top navigation bar, `몬스테라 델리시오사` summary and care criteria grid, secondary button, recent history list below, all tokens and spacing. | Default helper text under the note input is replaced by the inline error message. | Event axis (mistyped/invalid input validation). |
| **Extremes — Missing history (first log)** (planned, verified in CSS) | Newly added plant has 0 past care logs. | Recent history list displays a single quiet empty-state card (`아직 등록된 돌봄 기록이 없습니다.`). | Top bar, care criteria, and care log form. | Historical timeline rows. | Extremes: zero items / missing optional history. |

---

## Reference Generation Outcomes & Defects Not Copied

- `images/04-screen-1-base.jpg` (`prompts/04-screen-1-base.txt`): **Generated** with chosen specimen `images/02-specimen-2.jpg` attached via `ImagePaths` (9:16 portrait).
  - *Visible defects not copied into `screen-1.html`*: Fake iOS status bar (`09:41`, battery/signal icons); subtle extra tint fill behind the circular icon chips (replaced in code with `--color-background` + `1px` `--color-border` so only the 7 tokens are used).
- `images/05-screen-1-event.jpg` (`prompts/05-screen-1-event.txt`): **Not generated** — prompt was sent with `04-screen-1-base.jpg` attached, but `generate_image` returned HTTP 429 `RESOURCE_EXHAUSTED` (quota exhausted after 10 images across both products). Interactive completion + undo behavior was built directly in `screen-1.html` from the scene table and `tokens.json`.
- `images/06-screen-2-base.jpg` (`prompts/06-screen-2-base.txt`): **Generated** with chosen specimen `images/02-specimen-2.jpg` attached via `ImagePaths` (9:16 portrait).
  - *Visible defects not copied into `screen-2.html`*: Fake iOS status bar; single-row 4-chip squeeze that would clip on 390px at 14px Korean label size (built as a clean 2x2 chip grid matching the 2x2 criteria grid above).
- `images/07-screen-2-event.jpg` (`prompts/07-screen-2-event.txt`): **Not generated** — prompt was sent with `06-screen-2-base.jpg` attached, but `generate_image` returned HTTP 429 `RESOURCE_EXHAUSTED`. Interactive `이상 기록` validation error state was built directly in `screen-2.html` from the scene table and `tokens.json`.

## Five-Item Tone Judgment (Built Captures vs Chosen Specimen `images/02-specimen-2.jpg`)

> Note: Per `reference-reuse.md`, an independent reviewer should confirm this when shipping; recorded here as builder self-verification after comparing `screen-1.png` and `screen-2.png` directly against `images/02-specimen-2.jpg`.

| Item | `screen-1.png` (오늘의 돌봄 홈) | `screen-2.png` (식물 상세 및 상태 기록) | Match? |
| --- | --- | --- | --- |
| Color roles | Warm stone `#F6F5F0` background, `#EDEAE1` cards, `#28452F` restricted to primary `물주기 완료` CTAs, progress bar, and active nav; `#AE463A` restricted to `지연` badge and overdue alert chip. Zero extra colors. | Same 7 roles: `#28452F` restricted to `오늘 물주기` badge, active `물주기` chip, and primary `기록 저장하기` button; `#EDEAE1` criteria/form/history cards on `#F6F5F0` background. | Match |
| Type hierarchy | Clear bold title (`24px`), semibold headings (`18px`), readable body (`16px`), medium/regular metadata (`14px`) matching Block 02 order and contrast. | Same scale and weight contrast across plant title, section headings, criteria values, form labels, and timeline captions. | Match |
| Corner radius | Cards `12px`, buttons/icon chips `8px`, progress bar & `지연` badge `4px` — identical role mapping to Block 07/08. | Cards `12px`, chips/input/buttons `8px`, status tag & timeline markers `4px`. | Match |
| Border and shadow | Completely flat (`shadow: none`), crisp `1px` hairline borders (`#8A8562`, normalized to WCAG 3:1) separating cards and header/nav cleanly. | Flat (`shadow: none`), crisp `1px` borders framing 2x2 criteria cells, form card, input, secondary button, and history dividers. | Match |
| Icon style | All icons (header search/bell, card alert/droplet/spray, CTA droplet, completed check, all 4 bottom nav tabs) are uniform `1.5px` rounded-end outline SVGs; specimen's filled home tab defect was fixed. | All icons (back arrow, edit pencil, droplet/sun/cloud/calendar, chip icons, validation alert) share exact `1.5px` round/round outline stroke. | Match |

