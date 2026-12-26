# Visual Design

The Visual Design domain owns art direction for finished product pages: type pairing, palette, gradient and texture, WebGL atmosphere, copy register, and the density of expressive moments.

## Scope Boundary

In scope: art-direction briefs, visual grouping and composition, data and evidence display, named directions with concrete starting values, visual technique recipes with copy-ready code, and the policy for unofficial brand studies.

Out of scope: layout mechanics and scroll ownership (Layout), timing, interruption, and motion review (Motion), component state contracts (Design Engineering), shared token schemas (consumer reference), and any decorative value inside reusable Layout pattern CSS.

## Start Here

| Task | Route |
| --- | --- |
| Decide what a page should feel like before building it. | [Expression Direction Brief](direction-brief.md) |
| Decide what looks like one group, what comes forward, and why. | [Gestalt Visual Perception](visual-perception.md) |
| Turn a decided priority into size, position, space, and grid. | [Composition](composition.md) |
| Choose a table, chart, or sentence and show a figure honestly. | [Data And Evidence Display](evidence-patterns/data-display.md) |
| Start from a complete dark editorial system. | [Nocturne Editorial Direction](directions/nocturne-editorial.md) |
| Start from a complete light, warm, print-like system. | [Warm Print Direction](directions/warm-print.md) |
| Add glowing, drifting color behind content. | [Gradient Atmosphere](techniques/gradient-atmosphere.md) |
| Add film grain, noise, or paper texture. | [Grain And Texture](techniques/grain-and-texture.md) |
| Put a live WebGL field behind a hero. | [WebGL Hero Field](techniques/webgl-hero.md) |
| Style a money product: one accent, big numerals, a working calculator. | [Fintech Clarity Direction](directions/fintech-clarity.md) |
| Present physical products or vehicles one stage at a time. | [Hardware Catalogue Direction](directions/hardware-catalogue.md) |
| Style a software tool in dark or light, with mono labels and a working mock. | [Developer Tool Direction](directions/developer-tool.md) |
| Style a Korean service or commerce page with Pretendard and dense grids. | [Korean Service Direction](directions/korean-service.md) |
| Make an intentionally vector product diagram, not a substitute for photography. | [Drawn Products](techniques/drawn-products.md) |
| Add a small working product demo that answers honestly. | [Live Product Demos](../design-engineering/techniques/live-product-demos.md) |
| Put a pointer-reactive 3D object field on a page without WebGL. | [Canvas 3D Without WebGL](techniques/canvas-3d.md) |
| Check a page against measured values from 49 live homepages, and see why the studies read as less expressive. | [Measured Expression Benchmarks](measured-benchmarks.md) |
| Reuse existing assets, frame imagery, and restrict new assets to graphics/vectors. | [Image Weight](techniques/image-weight.md) |
| Calibrate display size, weight, tracking, and leading so type reads confident, not loud. | [Display Type Calibration](techniques/display-type-calibration.md) |
| Add the finishing detail of edge-fade masks, rounded clips, wipes, blur-in, and hairlines. | [Masks, Clips, And Hairlines](techniques/surface-detail.md) |
| Check a generated page for AI-slop looks: headline-only gradient screens, emoji icons, soft shadows, static links, fake calls to action. | [AI-Slop UI Anti-Patterns](../design-verification/anti-patterns.md) |
| Find a finished brand study to learn from, and the lessons 54 studies taught. | [Study Atlas](study-atlas.md) |
| Reinterpret a real brand as an unofficial study. | [Brand Studies](brand-studies.md) |

Build the result in [Showcase](../showcase/README.md) and add motion from [Motion techniques](../design-engineering/motion/techniques/scroll-choreography.md).

Present comparable records with [Data Table Interaction](evidence-patterns/data-tables.md).

## How Visual Design Relates To Other Domains

- Layout is the floor. An Expression direction never changes a Layout pattern; a page composes patterns and adds expression in its own product CSS.
- Motion owns how things move. Expression names the motion density a direction wants, and Motion techniques implement it.
- Design Engineering reference profiles are governed token fixtures. Expression directions are starting points for product work and are not validated tokens.

These pages are experimental. Their values are proposals chosen for a mood, not measured outcomes. Review a direction when a showcase work built on it fails its outcome checks or reads poorly in its screenshots.

## Domain Contract

See [StyleGallery Domains](../DOMAINS.md) for lifecycle, provenance, page membership, and staleness rules.

## IA Navigation

Parent: [StyleGallery](../index.md).
Next: [Expression Direction Brief](direction-brief.md).
