# Markdown import

## Input

User provides a `.md` file or pastes Markdown in chat.

## Format

See [itinerary-schema.md](itinerary-schema.md) for the canonical format.

Minimal example:

```markdown
# 我的东京之旅
subtitle: 樱花季三日游
start: 2026-04-01
end: 2026-04-03

## Day 1 · 2026-04-01 · 抵达与浅草
- [sight] 浅草寺 | Senso-ji | 09:00
- [food] 一兰拉面 浅草店 | 12:00
lodging: 浅草站附近
```

## Parsing steps

1. Extract `# title`, `subtitle:`, `start:`, `end:` from header
2. Each `## Day N · date · title` → one `DayPlan`
3. Each `- [category] name | nameEn | time | notes` → one `Poi` + append id to `poiIds`
4. `lodging:` line under a day → `DayPlan.lodging` (area only, no street number)
5. Assign `id` = kebab-case of `nameEn` or romanized `name`

## Output

Write complete `src/data/itinerary.ts` exporting `itinerary: Itinerary`.

## Privacy

- Do not copy user's private addresses into git — use area-level `lodging`
- If user pastes booking confirmations with PII, extract only POI names and times
- Save raw export to `data/source-export.md` only if user agrees; add `data/*.md` to `.gitignore` if it contains private info

## Validate

```bash
node scripts/validate-itinerary.mjs
```
