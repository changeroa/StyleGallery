---
type: Example Record
title: "Product B Specimen Selection"
description: "Raw output of the design system generation trial."
---

# Specimen Selection — Product B (입고데스크)

## Generation Tool & Record

- Image tool used: Built-in `image-generator` subagent (powered by Nano Banana / `gemini-nano-banana-3`).
- Candidate prompts: `prompts/01-crisp-dense.txt`, `prompts/02-industrial-highcontrast.txt`, `prompts/03-quiet-precision.txt` (identical 8-block content list; only the `Direction:` line varied).
- Generation notes: The initial 6-way parallel batch returned transient `HTTP 503 UNAVAILABLE` capacity errors on all three B candidates; retrying in 2-way batches succeeded cleanly for all three candidates (`1344x756` JPEG).

## Chosen Specimen

- **Chosen file:** `images/03-quiet-precision.jpg`

## Rejection & Comparison Record

| Candidate | Rejection Gate (Rules 1–4) | Decision | Reason |
| --- | --- | --- | --- |
| `images/01-crisp-dense.jpg` | Fail (Rule 2) | **Rejected** | Rejected because the Typography block omits sample Korean text for both the `Title` and `Heading` levels, leaving two type sizes unmeasurable without invention. |
| `images/02-industrial-highcontrast.jpg` | Fail (Rule 1) | **Rejected** | Rejected because the composed screen fragment introduces an unrequested yellow status badge alongside teal badges (violating the prohibition on multi-color status palettes) and suffers from garbled Korean glyphs in small icon and table labels. |
| `images/03-quiet-precision.jpg` | Pass (all 8 blocks complete, flat front-facing, consistent 4px corners, uniform outline icons, no forbidden items) | **Chosen** | Best fits `crisp`, `dense`, and `utilitarian` with razor-sharp 1px dividers, readable Korean across all six type ramp levels, clear input/button state separation, and a dense scannable `입고 대기 목록` table where `검수 시작` primary actions stand out immediately. |

## Defects In Chosen Sheet Not To Copy

1. **Minor Korean spelling/glyph errors:** Small labels contain typos (e.g., `강초` → `강조`, `오휴` → `오류`, `작엄` → `작업`, `김수중` → `검수중`, `필레트` → `팔레트`); never copy text literally from the specimen image.
2. **Printed hex codes on swatches:** Do not copy printed swatch strings; read exact pixel medians from the flat swatch interiors in step 4.
3. **Tinted pill fills in Block 8 status column:** The status cells (`대기`, `검수중`, `보류`) use faint extra gray/pink pill backgrounds; do not add 8th/9th tint colors—use the 7 color roles only (text label + outline or `background` fill).
4. **Disabled button styling in Block 3:** The disabled button (`검수 완료`) uses a tinted gray fill without an outline; in code, follow `reference-reuse.md` (`background` fill, `border` outline, `muted` text, native `disabled` attribute).

## Verification Contract (Steps 1–3)

- Brief completeness (`specimen-brief.md`): **pass** (`brief.yaml` defines every required field; assumptions explicitly tagged `assumed`).
- Three candidates with single direction variation (`specimen-prompt.md`): **pass** (`prompts/01-crisp-dense.txt`, `02-industrial-highcontrast.txt`, `03-quiet-precision.txt`).
- Rejection checklist & comparison order (`specimen-selection.md`): **pass** (recorded above; no external human decision owner available, decision recorded autonomously).
