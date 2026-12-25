---
type: Example Record
title: "Product A Derivation Table"
description: "Raw output of the design system generation trial."
---

# Value Normalization & Derivation Table — Product A (초록일지)

Source specimen: `images/01-warm-soft.jpg` (`1344×756` JPEG).
Target viewport: `390×844 CSS px`.
Pixel sampling method: ImageMagick (`magick ... -depth 8 ppm:-`) + Python script measuring region medians, pixel edges, and WCAG 2.2 relative luminance contrast ratios.

## Derivation Table

| Token | Read from image | Rule applied | Final value |
| --- | --- | --- | --- |
| `sheetScale` | Block 8 outer frame left border `x=963`, right border `x=1251` → drawn width `289px` | Target viewport width `390 / 289` | `1.3495` |
| `crossBlockRatio` | Block 8 primary button height `34px` (`y=680..713`) vs Block 3 primary button height `34px` (`y=179..212`) | Block 8 height / Block 3 height (`34 / 34`) | `1.0000` |
| `color.background` | Swatch median `(58..120, 190..225)` = `#FAF6ED`; Block 8 background median = `#FAF6ED` | Swatch and component agree; keep flat median | `#FAF6ED` |
| `color.surface` | Swatch median `(155..215, 190..225)` = `#FFFFFF`; Block 5 card surface = `#FFFFFF` | Swatch and component agree; keep flat median | `#FFFFFF` |
| `color.text` | Swatch median `(255..315, 190..225)` = `#27342A` | WCAG 2.2 contrast: `12.09:1` on `background`, `13.04:1` on `surface` (both ≥ `4.5:1`); pass unchanged | `#27342A` |
| `color.muted` | Swatch median `(355..415, 190..225)` = `#727E72` (`H=120.0°, S=5.0%, L=47.1%`) | Failed contrast (`3.94:1` on `background`, `4.25:1` on `surface`). Rule 6: keep H/S, darken L in 1% steps `-4%` → `L=43.1%` (`#687368`), yielding `4.59:1` on `background` and `4.95:1` on `surface` (also ≥ `3:1` for control outlines) | `#687368` |
| `color.accent` | Swatch median `(58..120, 295..330)` = `#436950`; Block 8 primary button = `#446A51` | Swatch and component agree; `5.77:1` on `background`, `6.22:1` on `surface`; text on `accent` uses `surface` (`#FFFFFF`) at `6.22:1` (all ≥ `4.5:1`); pass unchanged | `#436950` |
| `color.border` | Swatch median `(155..215, 295..330)` = `#E3DACD` | Separator role has no contrast minimum (`1.28:1` on `background`, `1.38:1` on `surface`); kept unchanged. Control outlines use `muted`, `accent`, or `error` (all ≥ `4.5:1` > `3:1`) | `#E3DACD` |
| `color.error` | Swatch median `(255..315, 295..330)` = `#CD533B` (`H=9.9°, S=59.3%, L=51.8%`) | Failed contrast (`3.98:1` on `background`, `4.29:1` on `surface`). Rule 6: keep H/S, darken L in 1% steps `-4%` → `L=47.8%` (`#C24932`), yielding `4.54:1` on `background`, `4.89:1` on `surface`, and `surface` text on `error` fill at `4.89:1` (all ≥ `4.5:1`) | `#C24932` |
| `space[0]` | Block 8 segmented tab strip inset `3px` (`y=505..508`) | `3 × 1.3495 = 4.05px` → nearest 4px (up on tie) | `4` |
| `space[1]` | Block 8 Card 1 title-to-subtitle gap `7px` (`y=570..578`); also dot-to-title `7px` and button icon-to-text `5px` | `7 × 1.3495 = 9.45px` (and `5 × 1.3495 = 6.75px`) → nearest 4px | `8` |
| `space[2]` | Block 8 Card 1-to-Card 2 vertical gap `8px` (`y=601..610`) | `8 × 1.3495 = 10.80px` → nearest 4px | `12` |
| `space[3]` | Block 8 Card 1 inner horizontal padding `12px` (`x=977..989`); header-to-tab `11px`, tab-to-card `13px`, card top pad `13px` | `12 × 1.3495 = 16.19px` → nearest 4px (reused for `11–13px` readings) | `16` |
| `space[4]` | Block 8 page horizontal gutter `14px` (`x=963..977`) and Card 2-to-primary-button gap `14px` (`y=665..680`) | `14 × 1.3495 = 18.89px` → nearest 4px | `20` |
| `space[5]` | Block 8 top frame to page title padding `17px` (`y=461..478`) | `17 × 1.3495 = 22.94px` → nearest 4px | `24` |
| `type.display` | Block 2 Hangul glyph height `25px` (`y=184..208`, lum < 160) | `16 × (25 / 13) = 30.77px` → nearest even `30px`; bold weight `700`; lineHeight multiple of 4px (`36`) | `30px / 36px / 700` |
| `type.title` | Block 2 Hangul glyph height `19px` (`y=230..248`, lum < 160) | `16 × (19 / 13) = 23.38px` → nearest even `24px`; bold weight `700`; lineHeight multiple of 4px (`32`) | `24px / 32px / 700` |
| `type.heading` | Block 2 Hangul glyph height `15px` (`y=268..282`, lum < 160) | `16 × (15 / 13) = 18.46px` → nearest even `18px`; semibold weight `600`; lineHeight multiple of 4px (`24`) | `18px / 24px / 600` |
| `type.body` | Block 2 Hangul glyph height `13px` (`y=301..313`, lum < 160) | Body fixed to `16px`; regular weight `400`; lineHeight multiple of 4px (`24`) | `16px / 24px / 400` |
| `type.label` | Block 2 Hangul glyph height `11px` (`y=333..343`, lum < 160) | `16 × (11 / 13) = 13.54px` → nearest even `14px`; semibold weight `600`; lineHeight multiple of 4px (`20`) | `14px / 20px / 600` |
| `type.caption` | Block 2 Hangul glyph height `11px` (`y=363..373`, lum < 160) | `16 × (11 / 13) = 13.54px` → nearest even `14px`; shares size with `label` and differs by weight (`400`); lineHeight `20` | `14px / 20px / 400` |
| `font` | `not observed` (font never named from image) | Selected locally installed Korean sans-serif covering full Hangul & Latin with recorded OFL-1.1 license | `"Noto Sans CJK KR", "Noto Sans KR", sans-serif` (OFL-1.1) |
| `radius[0]` | Block 8 primary button corner `5px` (`y=680..685`, `x=981..977`) and small row button `5px` | `5 × 1.3495 = 6.75px` → nearest 2px | `6` |
| `radius[1]` | Block 8 Card 1 corner `6px` (`y=546..551`, `x=983..977`) | `6 × 1.3495 = 8.10px` → nearest 2px | `8` |
| `radius[2]` | Block 8 outer container corner `14px` (`y=460..474`, `x=976..962`) | `14 × 1.3495 = 18.89px` → nearest 2px | `18` |
| `borderWidth` | Block 8 Card 1 edge (`x=977`, `y=546`) and Block 4 default input edge (`y=201`): 1 anti-aliased image pixel | `1 × 1.3495 = 1.35px` → nearest of `1px` or `2px` (and anti-aliased ≤1 image pixel rule) | `1` |
| `shadow` | Block 8 cards and Block 5 card show flat fills with no shadow | Choose `none` when sheet shows no clear shadow | `"none"` |
| `icon.style` | Block 6 icons (`홈`, `물주기`, `일정`, `내 식물`, `알림`, `마이`) and Block 8 droplet icon: monochrome outline | Single uniform line style | `"outline"` |
| `icon.strokeWidth` | Block 8 droplet icon stroke median `1px` (`1 × 1.3495 = 1.35px`); Block 6 icons median `2px` at `1.00` ratio (`2.70px`) | Block 8 in-context reading `1.35px` normalized to nearest `0.5px` stroke width (`1.5px`) | `1.5` |
| `icon.linecap` / `linejoin` | Block 6 icons show rounded line caps and soft rounded corner joins | Visual stroke-end classification | `"round"` / `"round"` |
| `icon.source` / `license` | `not observed` (never trace or crop icons from sheet) | Draw clean geometric inline SVGs directly to token rule | Custom inline SVG / `CC0-1.0` |

## Contrast & Pass/Fail Verification

| Check | Result | Evidence |
| --- | --- | --- |
| `text` (`#27342A`) on `background` (`#FAF6ED`) / `surface` (`#FFFFFF`) ≥ 4.5:1 | **pass** | `12.09:1` / `13.04:1` |
| `muted` (`#687368`) on `background` / `surface` ≥ 4.5:1 | **pass** | `4.59:1` / `4.95:1` (adjusted from `#727E72`) |
| `accent` (`#436950`) on `background` / `surface` ≥ 4.5:1 | **pass** | `5.77:1` / `6.22:1` |
| `error` (`#C24932`) on `background` / `surface` ≥ 4.5:1 | **pass** | `4.54:1` / `4.89:1` (adjusted from `#CD533B`) |
| Chosen text (`surface` `#FFFFFF`) on `accent` (`#436950`) ≥ 4.5:1 | **pass** | `6.22:1` |
| Chosen text (`surface` `#FFFFFF`) on `error` (`#C24932`) ≥ 4.5:1 | **pass** | `4.89:1` |
| Control boundaries (`muted`, `accent`, `text`, `error`) vs adjacent fills ≥ 3:1 | **pass** | Minimum is `4.54:1` (`error` vs `background`) |
| Spacing in multiples of 4px, ≤ 7 steps | **pass** | `[4, 8, 12, 16, 20, 24]` (6 steps) |
| Type ≤ 6 sizes, ≥ 12px, line heights multiples of 4px | **pass** | 6 levels (`30, 24, 18, 16, 14, 14`), min `14px`, all line heights multiples of 4px |
| Radius ≤ 3 values, multiples of 2px | **pass** | `[6, 8, 18]` (3 values) |
| Font license & Korean coverage recorded | **pass** | `Noto Sans CJK KR`, `OFL-1.1`, verified installed locally |
| Every token in `tokens.json` has a derivation row | **pass** | Complete above |
