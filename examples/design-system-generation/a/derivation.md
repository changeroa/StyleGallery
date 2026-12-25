---
type: Example Record
title: "Value Normalization Derivation Table — Product A (잎새)"
description: "Raw output of the design system generation trial."
---

# Value Normalization Derivation Table — Product A (잎새)

- **Source specimen**: `images/02-specimen-2.jpg` (`1344x756` px)
- **Target viewport width**: `390` CSS px
- **Drawn screen fragment width** (Block 08 outer frame `x=1043..1260`): `217` px
- **Viewport-to-drawn spacing scale ratio**: `390 / 217 = 1.7972`
- **Sampling method**: Raw 8-bit RGB median inside flat swatch interiors (verified against component fills) via ImageMagick PPM extraction and Python script. Printed hex labels (including invalid `#F8FSF0`) were ignored.

## Derivation Table

| Token | Read from image | Rule applied | Final value |
| --- | --- | --- | --- |
| `color.background` | `#F6F5F0` (median RGB 246,245,240 of swatch rect `70,220..125,275`; matches sheet background `#F6F5F0` and Block 08 screen background `#F6F5F0`) | Pixel median rule; swatch and component use agree | `#F6F5F0` |
| `color.surface` | `#EDEAE1` (median RGB 237,234,225 of swatch rect `155,220..210,275`; matches Block 05 card fill `#EDEAE1` and Block 03 secondary button `#EDEAE1`) | Pixel median rule; swatch and component use agree | `#EDEAE1` |
| `color.text` | `#212821` (median RGB 33,40,33 of swatch rect `240,220..295,275`) | Pixel median rule; WCAG 2.2 contrast vs `background` = 13.84:1, vs `surface` = 12.56:1 (both >= 4.5:1, pass) | `#212821` |
| `color.muted` | `#6B726B` (median RGB 107,114,107 of swatch rect `325,220..380,275`; raw contrast vs `background` = 4.53:1, vs `surface` = 4.11:1 fail) | Color rule 6: hold HSL H=120.0°, S=3.2%, darken L by -3% in 1% steps (43.3% -> 40.3%) until >= 4.5:1 on both `background` (5.08:1) and `surface` (4.61:1) | `#646A64` |
| `color.accent` | `#28452F` (median RGB 40,69,47 of swatch rect `410,220..465,275`; matches Block 03 primary button `#294632` and Block 08 CTA `#294730`) | Pixel median rule; contrast vs `background` = 9.70:1, vs `surface` = 8.81:1 (>= 4.5:1, pass). Text on `accent` fill uses highest-contrast role `background` (`#F6F5F0`, 9.70:1 >= 4.5:1) | `#28452F` |
| `color.border` | `#D5D3C4` (median RGB 213,211,196 of swatch rect `495,220..550,275`; raw contrast vs `background` = 1.38:1, vs `surface` = 1.25:1 fail) | Color rule 6: hold HSL H=52.9°, S=16.8%, darken L by -34% in 1% steps (80.2% -> 46.2%) until >= 3.0:1 on both `background` (3.43:1) and `surface` (3.11:1); use surface/spacing where soft card separation is desired | `#8A8562` |
| `color.error` | `#C04F41` (median RGB 192,79,65 of swatch rect `580,220..635,275`; raw contrast vs `background` = 4.34:1, vs `surface` = 3.94:1 fail) | Color rule 6: hold HSL H=6.6°, S=50.2%, darken L by -5% in 1% steps (50.4% -> 45.4%) until >= 4.5:1 on both `background` (5.15:1) and `surface` (4.67:1). Text on `error` fill uses `background` (`#F6F5F0`, 5.15:1 >= 4.5:1) | `#AE463A` |
| `space[0]` | `2px` drawn vertical micro-gap between title and metadata in Block 08 cards | Scale by `1.7972` (`3.59px`), round to nearest multiple of 4px (up on tie) | `4` |
| `space[1]` | `4px` drawn height of Block 07 bar 2 / inline icon-to-label gap in Block 08 | Scale by `1.7972` (`7.19px`), round to nearest multiple of 4px | `8` |
| `space[2]` | `7px` drawn height of Block 07 bar 4 / compact internal gap | Scale by `1.7972` (`12.58px`), round to nearest multiple of 4px | `12` |
| `space[3]` | `8px` drawn gap between Block 08 task cards (`y=495..503`) and `9px` card inner horizontal inset (`x=1055..1064`) | Scale by `1.7972` (`14.38px`, `16.17px`), round to nearest multiple of 4px and reuse one step | `16` |
| `space[4]` | `12px` drawn outer horizontal screen margin in Block 08 (`x=1043..1055`) and `11px` Block 07 bar 5 | Scale by `1.7972` (`21.57px`, `19.77px`), round to nearest multiple of 4px | `20` |
| `space[5]` | `14px` drawn vertical section gap between Block 08 progress panel and section heading | Scale by `1.7972` (`25.16px`), round to nearest multiple of 4px | `24` |
| `space[6]` | `18px` drawn generous section/top breathing space (also Block 07 bar 6 scaled `15 * 1.7972 = 26.96px` merged up to major section rhythm) | Scale by `1.7972` (`32.35px`), round to nearest multiple of 4px; 7 steps total (<= 7) | `32` |
| `type.display` | `22px` drawn Korean glyph height in Block 02 (`y=424..445` at lum<120), bold stroke | Ratio to body `22/11 = 2.000` -> `16 * 2.000 = 32.00px`, nearest even = `32px`; weight `700`; lineHeight multiple of 4px (~1.25x) = `40` | `size: 32, lineHeight: 40, weight: 700` |
| `type.title` | `16px` drawn Korean glyph height in Block 02 (`y=482..497` at lum<120), semibold stroke | Ratio to body `16/11 = 1.455` -> `16 * 1.455 = 23.27px`, nearest even = `24px`; weight `600`; lineHeight multiple of 4px (~1.33x) = `32` | `size: 24, lineHeight: 32, weight: 600` |
| `type.heading` | `13px` drawn Korean glyph height in Block 02 (`y=532..544` at lum<120), medium-semibold stroke | Ratio to body `13/11 = 1.182` -> `16 * 1.182 = 18.91px`, nearest even = `18px`; weight `600`; lineHeight multiple of 4px (~1.33x) = `24` | `size: 18, lineHeight: 24, weight: 600` |
| `type.body` | `11px` drawn Korean glyph height in Block 02 (`y=579..589` at lum<120), regular stroke | Type rule 1: set body to `16px`; weight `400`; lineHeight multiple of 4px (1.5x) = `24` | `size: 16, lineHeight: 24, weight: 400` |
| `type.label` | `10px` drawn Korean glyph height in Block 02 (`y=624..633` at lum<120), medium stroke | Ratio to body `10/11 = 0.909` -> `16 * 0.909 = 14.55px`, nearest even = `14px` (>= 12px); weight `500`; lineHeight multiple of 4px = `20` | `size: 14, lineHeight: 20, weight: 500` |
| `type.caption` | `10px` drawn Korean glyph height in Block 02 (`y=669..678` at lum<120, quantized at 1344px raster floor), lighter regular stroke | Ratio to body `10/11 = 0.909` -> `16 * 0.909 = 14.55px`, nearest even = `14px` (>= 12px); differentiated from `label` by weight `400`; lineHeight multiple of 4px = `20` | `size: 14, lineHeight: 20, weight: 400` |
| `font` | Not copied from image (image mentions Pretendard; Type rule 3 forbids naming a font from the image) | Type rule 3: choose usable font with recorded license & source confirming Korean coverage (`fc-list :lang=ko` confirms `Noto Sans CJK KR`) | `'Noto Sans CJK KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif` (SIL OFL 1.1, Google Noto Fonts) |
| `radius[0]` | Small badge/progress-track corner in Block 05 (`D-DAY`) and Block 07 step 1 (`~2px` drawn -> `3.6px` scaled) | Multiple of 2px; keep at most 3 radii | `4` |
| `radius[1]` | Button and text input corners in Block 03 and Block 08 CTA (`~4.5px` drawn -> `8.1px` scaled) | Multiple of 2px; keep at most 3 radii | `8` |
| `radius[2]` | Card container corners in Block 05 and Block 08 plant cards (`~6.5px` drawn -> `11.7px` scaled) | Multiple of 2px; keep at most 3 radii (4th specimen step `16` dropped per max-3 rule) | `12` |
| `borderWidth` | Crisp hairline borders on cards, inputs, secondary buttons, and screen divider lines across Blocks 03, 05, 08 | Border rule 2: record one border width (`1px` or `2px`) | `1` |
| `shadow` | No drop shadows visible on cards, buttons, or panels anywhere in `02-specimen-2.jpg` | Elevation rule 3: choose `none` when sheet shows no clear shadow | `"none"` |
| `icon` | Block 06 shows six uniform rounded-stroke outline icons (`~1.5px` stroke, rounded ends and joins); Block 08 filled home tab rejected as defect | Icon rule 4: single outline style, `strokeWidth: 1.5`, `linecap: "round"`, `linejoin: "round"`, custom inline SVG authored to rule (MIT, product-authored) | `outline, 1.5px, round/round` |

## WCAG 2.2 Contrast Verification Summary

| Foreground | Background | Ratio | Minimum | Result |
| --- | --- | --- | --- | --- |
| `text` (`#212821`) | `background` (`#F6F5F0`) | 13.84:1 | 4.5:1 | PASS |
| `text` (`#212821`) | `surface` (`#EDEAE1`) | 12.56:1 | 4.5:1 | PASS |
| `muted` (`#646A64`) | `background` (`#F6F5F0`) | 5.08:1 | 4.5:1 | PASS |
| `muted` (`#646A64`) | `surface` (`#EDEAE1`) | 4.61:1 | 4.5:1 | PASS |
| `accent` (`#28452F`) | `background` (`#F6F5F0`) | 9.70:1 | 4.5:1 | PASS |
| `accent` (`#28452F`) | `surface` (`#EDEAE1`) | 8.81:1 | 4.5:1 | PASS |
| `error` (`#AE463A`) | `background` (`#F6F5F0`) | 5.15:1 | 4.5:1 | PASS |
| `error` (`#AE463A`) | `surface` (`#EDEAE1`) | 4.67:1 | 4.5:1 | PASS |
| `background` (`#F6F5F0`) | `accent` (`#28452F`) | 9.70:1 | 4.5:1 | PASS |
| `background` (`#F6F5F0`) | `error` (`#AE463A`) | 5.15:1 | 4.5:1 | PASS |
| `border` (`#8A8562`) | `background` (`#F6F5F0`) | 3.43:1 | 3.0:1 | PASS |
| `border` (`#8A8562`) | `surface` (`#EDEAE1`) | 3.11:1 | 3.0:1 | PASS |
