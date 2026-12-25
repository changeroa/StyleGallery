---
type: Example Record
title: "Specimen Selection Record — Product B (입고데스크)"
description: "Raw output of the design system generation trial."
---

# Specimen Selection Record — Product B (입고데스크)

## Chosen Specimen

- **File**: `images/01-specimen-1.jpg` (Candidate 1 — crisp industrial slate and cobalt blue, dense structured 1px borders and tight 4px corners)
- **Prompt**: `prompts/01-specimen-1.txt`

## Rejection Decisions

- **`images/03-specimen-3.jpg` (Rejected)**: Fails rejection rule 3 because the three buttons show three different corner radii (`3px`, `2px`, `1px`), Block 06 renders seven icons including a garbled duplicate warning icon, and Block 07 labels two visually different corners both as `0px`.
- **`images/02-specimen-2.jpg` (Rejected — runner-up)**: Survives initial rejection with strong utilitarian steel-and-teal clarity, but ranks below Candidate 1 because its primary button embeds a filled triangle icon conflicting with the outline icon set, its outer section panels mix larger rounded corners with its 2px control radius, and Block 08 introduces unrequested yellow and pink status badge tints.

## Survivor Evaluation Against Brief (`images/01-specimen-1.jpg`)

1. **Mood lines visible**:
   - *정돈된 (structured)*: Uniform compact spacing, crisp 1px borders framing panels, inputs, and table rows, and tightly aligned multi-column shipment data.
   - *명료한 (crisp)*: Cool off-white background and pure white surfaces paired with deep slate ink, tight `4px` corners, and zero decorative ornament.
   - *단단한 (utilitarian)*: High-contrast cobalt solid primary buttons, cobalt-bordered secondary buttons, unmistakably bordered inputs across default/focused/error states, and vivid red error styling for quantity mismatches.
2. **Main task prominence in composed fragment**: Block 08 ("입고 대기 목록 및 도크 현황") puts status filter counts, the multi-column dock queue table, the highlighted `수량 불일치` error row, and cobalt `검수 시작` primary actions immediately in focus.
3. **Readability without enlarging**: Display through caption type steps, form labels, and table columns are sharp and legible at full sheet scale.
4. **Control distinction**: Solid primary buttons, outlined secondary buttons, muted disabled buttons, and distinct default/focused/error input borders clearly separate interactive controls from tabular data.

## Defects in Chosen Sheet That Must Not Be Copied

1. **Stray cursor artifact**: A black pointer cursor is drawn over the focused text input in Block 04; do not reproduce it.
2. **Garbled Korean text**: Generated text contains typos (`배정`, `징조/코발트`, `데두리`, `치장 번호`, `짐색`, `세 입고 등록`, `감수중`, `수장`). Ignore printed labels and write clean Korean copy.
3. **Extra status tint colors in Block 08**: The composed table fragment uses an extra pale pink fill behind the `수량 불일치` status badge and a pale gray chip behind `대기중`. Per Value Normalization, do not add an eighth color; express statuses using only the seven normalized roles (e.g., `surface`/`background` fill with `error` or `border` strokes and text).
4. **2px spacing step and 6px radius option**: The spacing strip starts at `2px` (not a multiple of 4px) and lists four corner radii (`0px`, `2px`, `4px`, `6px`). Normalize spacing strictly to multiples of `4px` and keep at most three radius values (multiples of `2px`).
5. **Low-contrast border swatch and disabled text**: The drawn `border` swatch is light cool gray and fails WCAG 3:1 against `background`/`surface`; adjust lightness in 1% steps during Value Normalization while preserving hue and saturation.
6. **Sub-12px caption and 13px body**: Printed labels show `13px Body` and `11px Caption`; per Value Normalization, set body to `16px`, scale other observed sizes proportionally to the nearest even number, and enforce the `12px` minimum.
