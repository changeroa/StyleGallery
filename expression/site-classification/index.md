# Expression Site Classification

The [site index](sites.json) records 1,000 homepage captures across 57 visual expression categories. Start with the [decision table](../direction-brief.md#choose-a-direction-from-site-captures) if you have a product brief. Each direction below links to its categories, visual cues and representative captures.

## Expression Directions

| Direction | When to use | Categories | Sites |
| --- | --- | ---: | ---: |
| [Campaign Pop](direction-campaign.md) | Use for launches, seasonal promotions and character brands addressing a broad public | 4 | 87 |
| [Product Story](direction-product-story.md) | Use for software, services and complex physical products whose prospective buyers need a paced explanation of benefits and proof | 9 | 206 |
| [Retail Browse](direction-retail-browse.md) | Use for storefronts and marketplaces where shoppers compare items, spot promotions or move from merchandising into a list | 5 | 64 |
| [Light Image Gallery](direction-light-gallery.md) | Use for portfolios, exhibitions, lookbooks and design-led product introductions | 6 | 166 |
| [Public Information](direction-public-information.md) | Use for institutions, public programmes, universities and regulated services | 4 | 103 |
| [Print Editorial](direction-print-editorial.md) | Use for magazines, cultural publishers, newspapers and brand journals | 7 | 91 |
| [Type-Led Statement](direction-type-led.md) | Use for type foundries, studios and identity-led launches | 6 | 74 |
| [Service Discovery](direction-service-discovery.md) | Use for portals, aggregators, communities and service directories | 9 | 111 |
| [Cinematic Media Stage](direction-cinematic-stage.md) | Use for vehicle, hardware, entertainment and destination pages where a strong image or film establishes scale, atmosphere or aspiration | 3 | 68 |
| [Focused Utility](direction-focused-utility.md) | Use for search, maps, translators, sign-in and first-run entry points | 4 | 30 |

## Method

Measurements of homepage captures informed two independent classification passes. A third pass settled disagreements. Visual review checked reserve captures and sampled each category, corrected clear mismatches, and merged small groups with visually similar categories. Industry and region guided reserve selection as sampling strata.

Each entry in the site index has a hostname (`host`), final category (`id`), its parent direction (`direction`), and assignment source (`by`). The assignment source records the initial pipeline route (`both` for agreement or `decider` for a tie-break), including where visual review later changed the final category.

The classification describes particular desktop captures. Seasonal creative, locale, consent prompts, loading, and subsequent redesigns can change what a visitor sees. Motion cues in the notes come from measured page signals and may vary in live use.

## Verification

Run `bun scripts/validate-expression-sites.mjs` from the repository root to check the site index, direction membership and example membership.

## IA Navigation

Parent: [Expression](../index.md).
Next: [Measured Expression Benchmarks](../measured-benchmarks.md).
