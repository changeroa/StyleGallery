---
type: Example Record
title: "Product B Derivation Table"
description: "Raw output of the design system generation trial."
---

# Value Normalization & Derivation Table — Product B (입고데스크)

Source specimen: `images/03-quiet-precision.jpg` (`1344×756` JPEG).
Target viewport: `1440×900 CSS px`.
Pixel sampling method: ImageMagick (`magick ... -depth 8 ppm:-`) + Python script measuring region medians, pixel edges, and WCAG 2.2 relative luminance contrast ratios.

## Derivation Table

| Token | Read from image | Rule applied | Final value |
| --- | --- | --- | --- |
| `sheetScale` | Block 8 outer frame left border `x=697`, right border `x=1293` → drawn width `597px` | Target viewport width `1440 / 597` | `2.4121` |
| `crossBlockRatio` | Block 8 primary button height `18px` (`y=566..583`) vs Block 3 primary button height `32px` (`y=178..209`) | Block 8 height / Block 3 height (`18 / 32`) | `0.5625` |
| `color.background` | Swatch median `(62..102, 185..225)` = `#F5F6F0`; sheet canvas median = `#F5F5F0` | Swatch and component agree; keep flat median | `#F5F6F0` |
| `color.surface` | Swatch median `(132..175, 185..225)` = `#FFFFFF`; Block 5 card surface = `#FFFFFF` | Swatch and component agree; keep flat median | `#FFFFFF` |
| `color.text` | Swatch median `(205..242, 185..225)` = `#1B1F22` | WCAG 2.2 contrast: `15.27:1` on `background`, `16.59:1` on `surface` (both ≥ `4.5:1`); pass unchanged | `#1B1F22` |
| `color.muted` | Swatch median `(272..310, 185..225)` = `#5E676E` | WCAG 2.2 contrast: `5.31:1` on `background`, `5.77:1` on `surface` (both ≥ `4.5:1`, and ≥ `3:1` for control outlines); pass unchanged | `#5E676E` |
| `color.accent` | Swatch median `(62..120, 295..335)` = `#1A365B`; Block 8 primary button = `#193356` | Swatch and component agree; `11.22:1` on `background`, `12.19:1` on `surface`; text on `accent` uses `surface` (`#FFFFFF`) at `12.19:1` (all ≥ `4.5:1`); pass unchanged | `#1A365B` |
| `color.border` | Swatch median `(155..215, 295..335)` = `#D4D7DE` | Separator role has no contrast minimum (`1.33:1` on `background`, `1.44:1` on `surface`); kept unchanged. Control outlines use `muted`, `accent`, or `error` (all ≥ `5.00:1` > `3:1`) | `#D4D7DE` |
| `color.error` | Swatch median `(250..310, 295..335)` = `#C43332` | WCAG 2.2 contrast: `5.00:1` on `background`, `5.43:1` on `surface`; text on `error` uses `surface` (`#FFFFFF`) at `5.43:1` (all ≥ `4.5:1`); pass unchanged | `#C43332` |
| `space[0]` | Block 8 active tab underline offset `2px` (`y=532..534`) | `2 × 2.4121 = 4.82px` → nearest 4px (up on tie) | `4` |
| `space[1]` | Block 8 inner tab text-to-count gap `3px` (`x=727..731`) | `3 × 2.4121 = 7.24px` → nearest 4px | `8` |
| `space[2]` | Block 8 compact tab-to-tab gap `5px` (`x=781..787`) | `5 × 2.4121 = 12.06px` → nearest 4px | `12` |
| `space[3]` | Block 8 row button vertical margin `6px` (`y=560..566`) and search icon-to-text gap `7px` (`x=1014..1022`) | `6 × 2.4121 = 14.47px` and `7 × 2.4121 = 16.88px` → nearest 4px | `16` |
| `space[4]` | Block 8 search-to-dock-select gap `8px` (`x=1196..1204`) and button horizontal padding `8px` (`x=1229..1237`) | `8 × 2.4121 = 19.30px` → nearest 4px | `20` |
| `space[5]` | Block 8 table row text top padding `10px` (`y=560..570`) | `10 × 2.4121 = 24.12px` → nearest 4px | `24` |
| `space[6]` | Block 8 outer frame horizontal & header padding `12px` (`x=697..710`, `y=468..480`) | `12 × 2.4121 = 28.94px` → nearest 4px | `28` |
| `type.display` | Block 2 pure Hangul glyph height `22px` (`y=182..203`, lum < 150) | `16 × (22 / 11) = 32.00px` → `32px`; bold weight `700`; lineHeight multiple of 4px (`40`) | `32px / 40px / 700` |
| `type.title` | Block 2 pure Hangul glyph height `17px` (`y=224..240`, lum < 150) | `16 × (17 / 11) = 24.73px` → nearest even `24px`; bold weight `700`; lineHeight multiple of 4px (`32`) | `24px / 32px / 700` |
| `type.heading` | Block 2 pure Hangul glyph height `13px` (`y=260..272`, lum < 150) | `16 × (13 / 11) = 18.91px` → nearest even `18px`; semibold weight `600`; lineHeight multiple of 4px (`24`) | `18px / 24px / 600` |
| `type.body` | Block 2 pure Hangul glyph height `11px` (`y=296..306`, lum < 150) | Body fixed to `16px`; regular weight `400`; lineHeight multiple of 4px (`24`) | `16px / 24px / 400` |
| `type.label` | Block 2 pure Hangul glyph height `11px` (`y=330..340`, lum < 150) | `16 × (11 / 11) = 16.00px` → `16px`; shares size with `body` and differs by weight (`600`) and tighter lineHeight (`20`) | `16px / 20px / 600` |
| `type.caption` | Block 2 pure Hangul glyph height `11px` (`y=364..374`, lum < 150) | `16 × (11 / 11) = 16.00px` → `16px`; shares size with `body`/`label` due to low-res glyph quantization; paired with `muted` color and tighter lineHeight (`20`) | `16px / 20px / 400` |
| `font` | `not observed` (font never named from image) | Selected locally installed Korean sans-serif covering full Hangul & Latin with recorded OFL-1.1 license | `"Noto Sans CJK KR", "Noto Sans KR", sans-serif` (OFL-1.1) |
| `radius[0]` | Block 8 primary button corner horizontal distance `2px` (`x=1231..1229`) | `2 × 2.4121 = 4.82px` → nearest 2px | `4` |
| `radius[1]` | Block 8 search input corner `2.5px` (`x=997..995`, `y=475..478`) | `2.5 × 2.4121 = 6.03px` → nearest 2px | `6` |
| `radius[2]` | Block 8 outer container corner `5px` (`y=467..472`, `x=702..697`) | `5 × 2.4121 = 12.06px` → nearest 2px | `12` |
| `borderWidth` | Block 8 table row dividers (`y=559, 589, 619`) and input borders: 1 anti-aliased image pixel | Anti-aliased line of one image pixel or less records `1px` | `1` |
| `shadow` | Block 8 table panel and Block 5 card show flat fills with no shadow | Choose `none` when sheet shows no clear shadow | `"none"` |
| `icon.style` | Block 6 icons (`검색`, `화물`, `바코드`, `차량`, `경고`, `대기 시간`) and Block 8 search icon: monochrome outline | Single uniform line style | `"outline"` |
| `icon.strokeWidth` | Block 6 stroke median `2.0px` × `crossBlockRatio` `0.5625` × `sheetScale` `2.4121` = `2.71px`; Block 8 search icon vertical sides `1px` × `2.4121` = `2.41px` | Nearest integer stroke width from Block 8 direct measurement (`2.41px → 2px`) | `2` |
| `icon.linecap` / `linejoin` | Block 6 icons show crisp uniform strokes with softly rounded caps and joins | Visual stroke-end classification | `"round"` / `"round"` |
| `icon.source` / `license` | `not observed` (never trace or crop icons from sheet) | Draw clean geometric inline SVGs directly to token rule | Custom inline SVG / `CC0-1.0` |

## Contrast & Pass/Fail Verification

| Check | Result | Evidence |
| --- | --- | --- |
| `text` (`#1B1F22`) on `background` (`#F5F6F0`) / `surface` (`#FFFFFF`) ≥ 4.5:1 | **pass** | `15.27:1` / `16.59:1` |
| `muted` (`#5E676E`) on `background` / `surface` ≥ 4.5:1 | **pass** | `5.31:1` / `5.77:1` |
| `accent` (`#1A365B`) on `background` / `surface` ≥ 4.5:1 | **pass** | `11.22:1` / `12.19:1` |
| `error` (`#C43332`) on `background` / `surface` ≥ 4.5:1 | **pass** | `5.00:1` / `5.43:1` |
| Chosen text (`surface` `#FFFFFF`) on `accent` (`#1A365B`) ≥ 4.5:1 | **pass** | `12.19:1` |
| Chosen text (`surface` `#FFFFFF`) on `error` (`#C43332`) ≥ 4.5:1 | **pass** | `5.43:1` |
| Control boundaries (`muted`, `accent`, `text`, `error`) vs adjacent fills ≥ 3:1 | **pass** | Minimum is `5.00:1` (`error` vs `background`) |
| Spacing in multiples of 4px, ≤ 7 steps | **pass** | `[4, 8, 12, 16, 20, 24, 28]` (7 steps) |
| Type ≤ 6 sizes, ≥ 12px, line heights multiples of 4px | **pass** | 6 levels (`32, 24, 18, 16, 16, 16`), min `16px`, all line heights multiples of 4px |
| Radius ≤ 3 values, multiples of 2px | **pass** | `[4, 6, 12]` (3 values) |
| Font license & Korean coverage recorded | **pass** | `Noto Sans CJK KR`, `OFL-1.1`, verified installed locally |
| Every token in `tokens.json` has a derivation row | **pass** | Complete above |
