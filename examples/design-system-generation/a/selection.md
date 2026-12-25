---
type: Example Record
title: "Specimen Selection Record — Product A (잎새)"
description: "Raw output of the design system generation trial."
---

# Specimen Selection Record — Product A (잎새)

## Chosen Specimen

- **File**: `images/02-specimen-2.jpg` (Candidate 2 — quiet botanical editorial on cool stone paper with deep moss green accent and crisp hairline structure)
- **Prompt**: `prompts/02-specimen-2.txt`

## Rejection Decisions

- **`images/01-specimen-1.jpg` (Rejected)**: Fails rejection rule 1 because the screen fragment contains realistic potted plant illustrations (`몬스테라`, `테이블야자`), which are on the brief's forbidden list, and mixes a shadowed card (Block 05) with flat bordered cards (Block 08).
- **`images/03-specimen-3.jpg` (Rejected)**: Fails rejection rule 1 because the screen fragment and header contain realistic potted plant and leaf illustrations on the forbidden list, and its terracotta accent and orange-red error swatches are too visually similar to distinguish primary actions from warnings.

## Survivor Evaluation Against Brief (`images/02-specimen-2.jpg`)

1. **Mood lines visible**:
   - *차분한 (calm)*: Low-saturation stone/off-white background with generous whitespace; deep moss green accent is restrained to primary completion actions, progress indicator, and D-DAY badge.
   - *다정한 (gentle)*: Softly rounded corners (`4px`, `8px`, `12px`, `16px`), uniform rounded-stroke outline icons, and quiet surface separation with hairline borders instead of harsh boxes or heavy shadows.
   - *또렷한 (clear)*: Six-step typographic hierarchy makes display headings, plant titles, body instructions, and metadata immediately scannable, clearly distinguishing due care from completed tasks.
2. **Main task prominence in composed fragment**: In Block 08 ("오늘의 돌봄 홈"), today's completion summary and the due Monstera card with its full-width moss-green "물주기 완료" button dominate the viewport above the completed Boston fern item.
3. **Readability without enlarging**: All six type steps, card copy, and screen fragment labels are crisp and legible against their backgrounds at sheet scale.
4. **Control distinction**: Solid-fill primary button, tinted/bordered secondary button, subdued disabled button, and default/focused/error text inputs are clearly distinguishable from plain text and from each other.

## Defects in Chosen Sheet That Must Not Be Copied

1. **Garbled text and typos**: Labels contain generation typos (`COLOR SWATTHS`, `오늘 헤아 할 돌봄 2건`, `물추기 완료`, `보스린고사리`, `임정`, and invalid hex string `#F8FSF0`). Never copy text or printed hex values from the sheet; sample pixels directly and write verified Korean copy in code.
2. **Mixed icon style in bottom navigation**: The active home icon in Block 08's bottom navigation bar is filled solid, whereas Block 06 and the other three tab icons are rounded outlines. Keep all interface icons in one uniform outline style.
3. **Inconsistent card action styling**: Block 05's action button (`상세 가이드 보기 >`) uses a smaller nested button style that differs from Block 03's secondary button. Standardize card actions onto the defined primary/secondary button styles.
4. **Extra intermediate tones in composed fragment**: Block 08 shows a soft green circular icon chip behind the water drop icon and a light disabled button fill that are outside the seven-color budget. Restrict built screens strictly to the seven normalized color roles.
5. **Low-contrast border and disabled button**: The drawn `border` swatch and disabled button label have low contrast against `background`/`surface`; normalize `border` to meet WCAG 3:1 and keep control legibility compliant in Step 4.
6. **Sub-12px caption label**: The printed caption label reads `10pt`, which violates the 12px minimum size rule in Value Normalization; normalize all type sizes from the 16px body baseline with a 12px floor.
