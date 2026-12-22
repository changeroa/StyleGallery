---
type: Domain Guide
title: Expression Direction Brief
description: Decide what a finished page should feel like, with concrete values, before building it.
domain: expression
lifecycle: experimental
provenance_kind: local
---

# Expression Direction Brief

Primary role: art-direction handoff template.

## Repository Boundary

This brief records one product page's direction. Its values belong to that page or to a named direction. They never become reusable Layout values, and they are not consumer-reference tokens.

## Choose A Direction From Site Captures

Write down the product type, intended audience and the impression or action that matters on the first screen. Choose the question that best matches that priority. When two directions fit, use the one that supports the primary visitor task and compare its colour, type, density, image weight and motion cues with the assets you have.

| Question | Direction | Category and example capture | Leave out of the first screen |
| --- | --- | --- | --- |
| Does the visitor need to remember a campaign or character? | [Campaign Pop](site-classification/direction-campaign.md) | Character-led → [C002 Comic Character Pop](site-classification/c002.md) → `sesamestreet.org` / Poster-scale launch → [C009 Big-Type Campaign Wall](site-classification/c009.md) → `roland.com` | Other promotions, product line-ups, schedules |
| Does a buyer need to understand the product before taking action? | [Product Story](site-classification/direction-product-story.md) | Interface-led tour → [C084 Rounded Product Tour](site-classification/c084.md) → `sketch.com` / Technical evaluation → [C096 Dark Technical Grid](site-classification/c096.md) → `postman.com` | Benefit cards, customer logos, a second product view |
| Should shoppers compare products or notice an offer? | [Retail Browse](site-classification/direction-retail-browse.md) | Small assortment → [C017 Soft White Product Grid](site-classification/c017.md) → `cosrx.com` / Dense marketplace → [C018 Dense Marketplace Shelf](site-classification/c018.md) → `rakuten.co.jp` | Product grid, prices, category tabs, ranks, badges |
| Should the visitor inspect images, objects or spaces in a quiet frame? | [Light Image Gallery](site-classification/direction-light-gallery.md) | Exhibition with context → [C027 Gallery Editorial Scroll](site-classification/c027.md) → `guggenheim.org` / Captioned image gallery → [C028 Quiet Gallery Caption](site-classification/c028.md) → `worldpressphoto.org` | Other works, thumbnails, long captions |
| Should a broad audience recognise an institution and find an official answer? | [Public Information](site-classification/direction-public-information.md) | Institutional overview → [C035 Institutional Plainspoken](site-classification/c035.md) → `europa.eu` / Text-led public reference → [C039 Plain Public Reference](site-classification/c039.md) → `gov.uk` | Notice lists, department grids, statistics |
| Should visitors choose or read a story? | [Print Editorial](site-classification/direction-print-editorial.md) | Long features → [C075 Long-Form Magazine](site-classification/c075.md) → `newscientist.com` / Dense news edition → [C080 Dense Print Broadsheet](site-classification/c080.md) → `nikkei.com` | Every story except the lead, ranks, section indexes |
| Should letterforms or a short statement set the identity? | [Type-Led Statement](site-classification/direction-type-led.md) | Letterform comparison → [C053 Type Specimen Index](site-classification/c053.md) → `grillitype.com` / One bright headline → [C054 Light Type Monument](site-classification/c054.md) → `swisstypefaces.com` | Supporting paragraphs, project lists, image plates |
| Should repeat visitors scan many destinations, listings or media items? | [Service Discovery](site-classification/direction-service-discovery.md) | Control-led service → [C061 Dense Service Console](site-classification/c061.md) → `korail.com` / Image-led discovery → [C058 Dense Discovery Grid](site-classification/c058.md) → `itch.io` | Listing grid, category directory, notices |
| Should a large dark scene convey scale or atmosphere? | [Cinematic Media Stage](site-classification/direction-cinematic-stage.md) | One full-bleed scene → [C066 Monumental Full-Bleed](site-classification/c066.md) → `nio.com` / Several framed scenes → [C069 Rounded Media Showroom](site-classification/c069.md) → `blueorigin.com` | Specifications, further scenes, news |
| Can visitors start the primary task on the first screen? | [Focused Utility](site-classification/direction-focused-utility.md) | One search input → [C044 Bare Text Utility](site-classification/c044.md) → `google.com` / Working map canvas → [C047 Functional Tool Canvas](site-classification/c047.md) → `openstreetmap.org` | Suggestions, categories, feature explanations |

Open the direction for the full category list. Inspect the chosen category's examples, record the specific treatment to borrow in the brief's `reference` field, then fill in the values below. The examples describe captured desktop pages.

## First-Screen Budget

Direction documents say what to add. This budget says when to stop. Set it before choosing elements, then drop or move whatever does not fit. The default is one message per screen.

| Budget | Default | How to count |
| --- | --- | --- |
| Messages | 1 | Claims a visitor must take in. A supporting line that explains the headline is the same message; a second offer, notice, or statistic is another |
| Primary buttons | 1 | Filled or otherwise dominant actions. A second action is a text link or moves below |
| Distinct elements | At most 5 | Name and navigation together count as one while they sit in one row at the top, at body scale; a name set as large as the headline is a second message. Every other headline, text block, control, picture, card, tile, badge, or statistic counts as one each, so a row of four cards is four |
| Open area | At least 50% | Share of the screen with no text, control, or framed picture on it. The calm part of a full-bleed picture counts as open |
| Density | Low | Low is up to 5 elements, medium is 6 to 8, high is 9 or more. No direction uses high on the first screen |
| Moves below the fold | Everything else | Name each item and the screen it moves to, so it is placed rather than lost |

The first screen is the first 1440x900 on desktop and the first 390x844 on a phone. On a phone, keep the message and the button and let the picture crop. Each direction document sets its own numbers; use them in place of these defaults. A dense direction such as [Korean Service](directions/korean-service.md) is dense from the second screen on.

When the budget is full, a new element must replace one. Remove in this order: badges and labels, statistics, secondary actions, extra pictures, then the supporting line.

These numbers are a maintainer rule for starting work, not a measured benchmark.

## Reusable Method

A strong one-shot page comes from committing to a few specific choices. Fill every field with an actual value; "modern" or "clean" is not a value.

```yaml
subject: # what the page is for, in one sentence
memory: # the one image or moment a visitor should remember
reference: # a real site, film, print piece, or place, plus what to take from it
register: # the voice of the copy, e.g. "late-night radio host, warm and dry"
first_screen: # the one message, the one primary button, element limit, open area %, density
leave_out: # what the first screen omits, and which later screen each item moves to
type:
  display: # family, weight, tracking, line height, largest size
  body: # family, weight, size, line height
  label: # family, case, tracking
palette: # 3-6 hex values with roles: ground, text, accent, secondary accent
texture: # grain, noise, paper, halftone, or none, with strength
atmosphere: # gradient field, grain, or WebGL behind content; never in place of content
imagery: # existing asset per slot: source URL/path, crop, focal point, and role; name any missing asset
asset_creation: # none by default; only intentionally graphical/vector assets, never generated photos/video/realistic renders
response: # what answers the pointer (links, cards, tabs, media frames) and how fast; 100-320ms states, 400-500ms reveals
surface_detail: # edge-fade masks, rounded media clips, hairlines between panels
motion_density: # entrance sequence count, scroll scenes, ambient loops
length: # screens planned and the sequence each idea gets (setup, product, proof)
signature: # the one unusual move this page makes that a template would not
constraints: # performance budget, accessibility floor, brand rules
consumer_reference: not_applicable
consumer_reference_reason: A direction brief selects no consumer reference record.
```

### Choosing Values Fast

These defaults come from [Measured Expression Benchmarks](measured-benchmarks.md), which compared 49 live homepages with StyleGallery studies built from the older advice. The studies read as empty and loud; the originals read as full and calm.

- Select existing assets before writing the page: reference-site media, supplied files, then project assets. Reuse photographs, video, and product renders instead of making replacements. New asset creation is limited to intentional graphics/vectors: icons, diagrams, patterns, abstract graphics, and vector illustrations. SVG, canvas, WebGL, or an image generator is not a workaround for recreating a photographic scene.
- Put existing imagery, an intentional vector graphic, or a live product surface on every screen. Implementing a working UI is page behavior, not permission to fabricate photographic product imagery. If an asset is missing, find an existing one or name the missing slot rather than filling it with a crude drawing. See [Image Weight](techniques/image-weight.md).
- Size display type from the page's job, not bigger than feels safe: the largest text is 3.5-5.5 times the body (measured median 56px over 14px), tracking 0em on Korean and system faces and about -0.02em on Latin grotesks, line height 1.1-1.2. Only a campaign or editorial hero goes to 6-7 times. See [Display Type Calibration](techniques/display-type-calibration.md).
- Pair one display face with one body face, plus a mono or small-caps label face only if the page needs it. Two families is the measured median; three is the ceiling.
- Make many things answer the pointer: every link, button, card, tab, and media frame gets a 100-320ms state change on `opacity`, `color`, `transform`, or `background-color` (measured median: 76 responsive elements per page). Reserve 400-500ms for reveals.
- Finish surfaces: edge-fade masks on anything that scrolls or bleeds, rounded clips on media, 1px hairlines between panels instead of soft shadows. See [Masks, Clips, And Hairlines](techniques/surface-detail.md).
- Pace the page at 6-10 screens and give each idea a sequence (setup, product, proof) instead of one beat. Change the background band about every three screens, not every screen.
- Pick a ground that is not pure black or pure white (`#07070a`, `#f4efe6`). Use one hot accent and at most one cool counter-accent.
- Spend the big moments in a few places: one hero moment, one signature scroll scene, one closing moment. Everywhere else stays calm but never empty: quiet sections still carry imagery and respond to the pointer.

## Opinionated Guidance

Write the `signature` field first. If you cannot name one move a template would not make, the page will read as a template no matter how polished it is.

## Platform-Specific Guidance

Variable and web fonts may fail to load. Name a system fallback with similar width so layout does not jump, and check the page with fonts blocked.

## Unsupported Absolutes

No palette, type pairing, or density is correct for every subject. A filled brief is a plan, not evidence that the page works.

## Verification Contract

The brief is ready when every field has a concrete value, `imagery` names a slot for every screen, `signature` names a specific move, and the elements listed in `first_screen` fit the direction's budget. The built page is verified by `node scripts/check-showcase.mjs --work <slug> --richness error`, which fails an empty screen, too few responsive elements, slow link transitions, and missing masks or hairlines, and by reviewing its screenshots against `memory` and `signature`.

## Source, License, And Attribution

Locally authored template. No upstream source.

## IA Navigation

Parent: [Expression](index.md).
Next: [Nocturne Editorial Direction](directions/nocturne-editorial.md).
