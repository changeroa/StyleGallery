---
type: Example Record
title: "Value Normalization Derivation Table — Product B (입고데스크)"
description: "Raw output of the design system generation trial."
---

# Value Normalization Derivation Table — Product B (입고데스크)

- **Source specimen**: `images/01-specimen-1.jpg` (`1344x756` px)
- **Target viewport width**: `1440` CSS px
- **Drawn screen fragment width** (Block 08 panel outer border `x=679..1316`): `637` px
- **Viewport-to-drawn spacing scale ratio**: `1440 / 637 = 2.2606`
- **Sampling method**: Raw 8-bit RGB median inside flat swatch interiors (verified against component fills) via ImageMagick PPM extraction and Python script. Printed hex labels were ignored.

## Derivation Table

| Token | Read from image | Rule applied | Final value |
| --- | --- | --- | --- |
| `color.background` | `#F8F9FB` (median RGB 248,249,251 of swatch rect `60,195..130,255`; matches sheet background `#F7F9FA`) | Pixel median rule; swatch and component use agree | `#F8F9FB` |
| `color.surface` | `#FFFFFF` (median RGB 255,255,255 of swatch rect `180,195..250,255`; matches Block 05 card & Block 08 panel fill `#FFFFFF`) | Pixel median rule; swatch and component use agree | `#FFFFFF` |
| `color.text` | `#10182B` (median RGB 16,24,43 of swatch rect `300,195..370,255`) | Pixel median rule; WCAG 2.2 contrast vs `background` = 16.79:1, vs `surface` = 17.68:1 (both >= 4.5:1, pass) | `#10182B` |
| `color.muted` | `#65768B` (median RGB 101,118,139 of swatch rect `425,195..495,255`; raw contrast vs `background` = 4.41:1 fail, vs `surface` = 4.65:1 pass) | Color rule 6: hold HSL H=213.2°, S=15.8%, darken L by -1% in 1% steps (47.1% -> 46.1%) until >= 4.5:1 on both `background` (4.59:1) and `surface` (4.84:1) | `#637388` |
| `color.accent` | `#204ED9` (median RGB 32,78,217 of swatch rect `545,195..615,255`; matches Block 03 primary button `#204FD9`) | Pixel median rule; contrast vs `background` = 6.32:1, vs `surface` = 6.66:1 (>= 4.5:1, pass). Text on `accent` fill uses highest-contrast role `surface` (`#FFFFFF`, 6.66:1 >= 4.5:1) | `#204ED9` |
| `color.border` | `#CDD5E0` (median RGB 205,213,224 of swatch rect `665,195..735,255`; raw contrast vs `background` = 1.40:1, vs `surface` = 1.48:1 fail) | Color rule 6: hold HSL H=214.7°, S=23.5%, darken L by -26% in 1% steps (84.1% -> 58.1%) until >= 3.0:1 on both `background` (3.10:1) and `surface` (3.26:1) | `#7B90AD` |
| `color.error` | `#DB2728` (median RGB 219,39,40 of swatch rect `785,195..855,255`) | Pixel median rule; contrast vs `background` = 4.60:1, vs `surface` = 4.85:1 (>= 4.5:1, pass). Text on `error` fill uses highest-contrast role `surface` (`#FFFFFF`, 4.85:1 >= 4.5:1) | `#DB2728` |
| `space[0]` | `2px` drawn tight badge/icon padding in Block 08 table cells | Scale by `2.2606` (`4.52px`), round to nearest multiple of 4px (up on tie); 2px strip value dropped because spacing must be multiples of 4px | `4` |
| `space[1]` | `4px` drawn inline gap between filter chips and table action controls in Block 08 | Scale by `2.2606` (`9.04px`), round to nearest multiple of 4px | `8` |
| `space[2]` | `6px` drawn vertical table row padding (row height `22px` minus `10px` text = `12px` / 2 = `6px` per side in Block 08 `y=625..647..669`) | Scale by `2.2606` (`13.56px`), round to nearest multiple of 4px | `12` |
| `space[3]` | `7px` drawn form field vertical spacing and compact panel gutter in Blocks 04 and 05 | Scale by `2.2606` (`15.82px`), round to nearest multiple of 4px | `16` |
| `space[4]` | `11px` drawn panel outer horizontal inset / section gap in Block 08 (`x=679..702` total outer + inner offset = `23px` split between page margin and panel padding) | Scale by `2.2606` (`24.87px`), round to nearest multiple of 4px | `24` |
| `space[5]` | `14px` drawn major desktop layout gutter / top bar separation | Scale by `2.2606` (`31.65px`), round to nearest multiple of 4px; 6 steps total (<= 7) | `32` |
| `type.display` | `18px` drawn Korean glyph height in Block 02 (`y=177..194` at lum<120), bold stroke | Ratio to body `18/11 = 1.636` -> `16 * 1.636 = 26.18px`, nearest even = `26px`; weight `700`; lineHeight multiple of 4px = `36` | `size: 26, lineHeight: 36, weight: 700` |
| `type.title` | `14px` drawn Korean glyph height in Block 02 (`y=206..219` at lum<120), bold stroke | Ratio to body `14/11 = 1.273` -> `16 * 1.273 = 20.36px`, nearest even = `20px`; weight `700`; lineHeight multiple of 4px = `28` | `size: 20, lineHeight: 28, weight: 700` |
| `type.heading` | `12px` drawn Korean glyph height in Block 02 (`y=231..242` at lum<120), semibold stroke | Ratio to body `12/11 = 1.091` -> `16 * 1.091 = 17.45px`, nearest even = `18px`; weight `600`; lineHeight multiple of 4px = `24` | `size: 18, lineHeight: 24, weight: 600` |
| `type.body` | `11px` drawn Korean glyph height in Block 02 (`y=254..264` at lum<120), regular stroke | Type rule 1: set body to `16px`; weight `400`; lineHeight multiple of 4px (1.5x) = `24` | `size: 16, lineHeight: 24, weight: 400` |
| `type.label` | `10px` drawn Korean glyph height in Block 02 (`y=276..285` at lum<120), medium stroke | Ratio to body `10/11 = 0.909` -> `16 * 0.909 = 14.55px`, nearest even = `14px` (>= 12px); weight `500`; lineHeight multiple of 4px = `20` | `size: 14, lineHeight: 20, weight: 500` |
| `type.caption` | `9px` drawn Korean glyph height in Block 02 (`y=298..306` at lum<120), regular stroke | Ratio to body `9/11 = 0.818` -> `16 * 0.818 = 13.09px`, nearest even = `14px` (>= 12px); differentiated from `label` by weight `400`; lineHeight multiple of 4px = `20` | `size: 14, lineHeight: 20, weight: 400` |
| `font` | Not copied from image (Type rule 3 forbids naming a font from the image) | Type rule 3: choose usable font with recorded license & source confirming Korean coverage (`fc-list :lang=ko` confirms `Noto Sans CJK KR`) | `'Noto Sans CJK KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif` (SIL OFL 1.1, Google Noto Fonts) |
| `radius[0]` | Square table grid cells and structural dividers in Block 07 (`0px`) and Block 08 table | Multiple of 2px; keep at most 3 radii | `0` |
| `radius[1]` | Small status badges and compact inline tags in Block 07 (`2px`) and Block 08 | Multiple of 2px; keep at most 3 radii | `2` |
| `radius[2]` | Tight standard control/card corner across buttons, inputs, and panels in Blocks 03, 04, 05, 07 (`4px`) | Multiple of 2px; keep at most 3 radii (`6px` step dropped per max-3 rule) | `4` |
| `borderWidth` | Uniform `1px` solid borders on all panels, inputs, secondary buttons, and table rows | Border rule 2: record one border width (`1px` or `2px`) | `1` |
| `shadow` | Completely flat surfaces with zero shadows across `01-specimen-1.jpg` | Elevation rule 3: choose `none` when sheet shows no clear shadow | `"none"` |
| `icon` | Block 06 shows six uniform outline icons (barcode scanner, box, truck, checklist, search, warning triangle) with consistent medium stroke and rounded stroke ends | Icon rule 4: single outline style, `strokeWidth: 2`, `linecap: "round"`, `linejoin: "round"`, custom inline SVG authored to rule (MIT, product-authored) | `outline, 2px, round/round` |

## WCAG 2.2 Contrast Verification Summary

| Foreground | Background | Ratio | Minimum | Result |
| --- | --- | --- | --- | --- |
| `text` (`#10182B`) | `background` (`#F8F9FB`) | 16.79:1 | 4.5:1 | PASS |
| `text` (`#10182B`) | `surface` (`#FFFFFF`) | 17.68:1 | 4.5:1 | PASS |
| `muted` (`#637388`) | `background` (`#F8F9FB`) | 4.59:1 | 4.5:1 | PASS |
| `muted` (`#637388`) | `surface` (`#FFFFFF`) | 4.84:1 | 4.5:1 | PASS |
| `accent` (`#204ED9`) | `background` (`#F8F9FB`) | 6.32:1 | 4.5:1 | PASS |
| `accent` (`#204ED9`) | `surface` (`#FFFFFF`) | 6.66:1 | 4.5:1 | PASS |
| `error` (`#DB2728`) | `background` (`#F8F9FB`) | 4.60:1 | 4.5:1 | PASS |
| `error` (`#DB2728`) | `surface` (`#FFFFFF`) | 4.85:1 | 4.5:1 | PASS |
| `surface` (`#FFFFFF`) | `accent` (`#204ED9`) | 6.66:1 | 4.5:1 | PASS |
| `surface` (`#FFFFFF`) | `error` (`#DB2728`) | 4.85:1 | 4.5:1 | PASS |
| `border` (`#7B90AD`) | `background` (`#F8F9FB`) | 3.10:1 | 3.0:1 | PASS |
| `border` (`#7B90AD`) | `surface` (`#FFFFFF`) | 3.26:1 | 3.0:1 | PASS |
