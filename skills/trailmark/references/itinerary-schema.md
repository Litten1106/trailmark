# Itinerary schema (skill copy)

Synced with template `docs/itinerary-schema.md`. See template repo for latest.

## Types

- `Itinerary` — `title`, `subtitle?`, `startDate`, `endDate`, `pois[]`, `days[]`
- `Poi` — `id`, `name`, `category`, `location?`, `notes?`, `photos?`, ...
- `DayPlan` — `day`, `date`, `title`, `poiIds[]`, `lodging?` (area only)

## Categories

`sight` | `food` | `lodging` | `drive` | `experience` | `transit`

## Markdown header

```markdown
# Trip title
subtitle: optional tagline
start: 2026-04-01
end: 2026-04-03
```

## Day line

```markdown
## Day 1 · 2026-04-01 · Day title
```

## POI bullet

```markdown
- [sight] 浅草寺 | Senso-ji | 09:00 | optional note
```

## Lodging (privacy)

```markdown
lodging: 浅草站附近
```

Do NOT use: `lodging: 台东区浅草1-2-3 xxx酒店 1001室`
