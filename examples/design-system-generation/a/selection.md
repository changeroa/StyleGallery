---
type: Example Record
title: "Product A Specimen Selection"
description: "Raw output of the design system generation trial."
---

# Specimen Selection — Product A (초록일지)

## Generation Tool & Record

- Image tool used: Built-in `image-generator` subagent (powered by Nano Banana / `gemini-nano-banana-3`).
- Candidate prompts: `prompts/01-warm-soft.txt`, `prompts/02-quiet-editorial.txt`, `prompts/03-fresh-tactile.txt` (identical 8-block content list; only the `Direction:` line varied).
- Generation notes: The initial 6-way parallel batch returned transient `HTTP 503 UNAVAILABLE` capacity errors on `02-quiet-editorial` and `03-fresh-tactile`; retrying in 2-way batches succeeded cleanly for all three candidates (`1344x756` JPEG).

## Chosen Specimen

- **Chosen file:** `images/01-warm-soft.jpg`

## Rejection & Comparison Record

| Candidate | Rejection Gate (Rules 1–4) | Decision | Reason |
| --- | --- | --- | --- |
| `images/01-warm-soft.jpg` | Pass (all 8 blocks present, flat front-facing, consistent rounded corners and outline icons, no forbidden items) | **Chosen** | Best matches all three mood lines (`warm`, `gentle`, `clear`), keeps completely flat elevation with clear `background` vs `surface` separation, shows readable Korean across all six type levels, and makes the primary `오늘의 돌봄 완료하기` action and overdue error state unmistakably prominent in block 8. |
| `images/02-quiet-editorial.jpg` | Fail (Rule 3 & borderline Rule 1) | **Rejected** | Rejected because it mixes filled multi-color inline icons in the screen fragment with monochrome outline icons, wraps the screen fragment in a phone-bezel frame, and uses inconsistent button border and corner treatments between the Buttons block and the Card block. |
| `images/03-fresh-tactile.jpg` | Pass (borderline subtle card drop shadow) | **Rejected** | Rejected in comparison because it introduces an inconsistent drop shadow on the Card block, relies on multiple extra tinted status badge colors outside the seven color roles, and reads slightly cooler and less calm than `01-warm-soft.jpg`. |

## Defects In Chosen Sheet Not To Copy

1. **Printed hex codes and typos:** Swatch captions contain invalid or inaccurate hex strings (e.g., `#FAFGEE`, `#707D72`); never copy printed hex labels—sample flat swatch pixels directly in step 4.
2. **Extra tinted badge fill and leaf emoji in Block 5:** The Card component draws a pale pink pill background (`물주기 2일 연체`) and a small green leaf graphic; do not introduce an 8th tint color or raster/emoji decoration—express overdue status with `error` text/outline and uniform outline icons.
3. **Filled status dots and low-contrast inactive tabs in Block 8:** Do not copy filled colored dots or low-contrast tab labels; use existing role borders/labels and enforce ≥4.5:1 text contrast on all active and inactive readable labels.
4. **Disabled button fill in Block 3:** The disabled button uses a solid muted gray fill without an outline; in code, follow `reference-reuse.md` (`background` fill, `border` outline, `muted` text, native `disabled` attribute).

## Verification Contract (Steps 1–3)

- Brief completeness (`specimen-brief.md`): **pass** (`brief.yaml` defines every required field; assumptions explicitly tagged `assumed`).
- Three candidates with single direction variation (`specimen-prompt.md`): **pass** (`prompts/01-warm-soft.txt`, `02-quiet-editorial.txt`, `03-fresh-tactile.txt`).
- Rejection checklist & comparison order (`specimen-selection.md`): **pass** (recorded above; no external human decision owner available, decision recorded autonomously).
