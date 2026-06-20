# Notion import

Notion has no universal MCP requirement — export first.

## Steps

1. In Notion: `⋯` → **Export** → Format: **Markdown & CSV**
2. Unzip if needed; find the main `.md` file
3. Copy into project as `data/source-export.md` or parse directly
4. Map tables/bullets to [itinerary-schema.md](itinerary-schema.md) format
5. Write `src/data/itinerary.ts`
6. `node scripts/validate-itinerary.mjs`

## Common Notion patterns

| Notion structure | Trailmark mapping |
|------------------|-------------------|
| Page title | `itinerary.title` |
| Day heading (H2) | `DayPlan` |
| Bullet under day | `Poi` |
| "住宿" / "酒店" line | `DayPlan.lodging` (area only) |
| Embedded map link | extract coords → `apply-source-coords.mjs` |

## Privacy

Notion exports may contain private addresses — sanitize before commit.
