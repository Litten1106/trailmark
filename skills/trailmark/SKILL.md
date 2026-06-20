---
name: trailmark
description: >-
  把已有旅行行程（Markdown、飞书、Notion）变成可部署的 H5 可视化路书（Mapbox 地图）。
  Use when the user wants to create a trip roadbook, visualize a travel plan,
  import itinerary, geocode POIs, set up Mapbox, or deploy to Vercel.
  Triggers: 用 trailmark 做路书, 行程可视化, 导入行程, 部署路书, 路书, trailmark.
compatibility: Requires Node.js 18+, npx, pnpm. Optional MCP for Feishu Wiki.
metadata:
  author: linyanzu
  version: "1.0.0"
  template-repo: linyanzu/trailmark-template
---

# Trailmark

Guide users from an **existing** travel plan to a deployed H5 roadbook. This is a **visualization** workflow, not a trip-planning engine.

## How users invoke this skill

After install, users say things like:

> 用 trailmark 帮我把行程做成可部署的路书

> 帮我把这份 Markdown 行程导入 trailmark 模板并部署

The skill is available globally as `trailmark`. Do not ask users to run `npx skills use ...`.

## When to use

- User has an itinerary (Markdown, Feishu, Notion, spreadsheet notes)
- User wants a mobile-friendly roadbook with map + day-by-day views
- User needs Mapbox token setup or Vercel deployment help

## When NOT to use

- User asks you to invent a full trip from scratch with no source material
- User only wants hotel/flight booking recommendations

## Prerequisites check (Phase 0)

```bash
node -v    # need 18+
npx -v
pnpm -v  # if missing: npm i -g pnpm
```

If `npx` is missing, direct user to install Node.js from https://nodejs.org

Run optional helper: `node scripts/check-env.mjs` (from this skill directory).

## Workflow checklist

Copy and track progress with the user:

```
Trailmark Progress:
- [ ] Phase 0: Environment OK
- [ ] Phase 1: Template pulled
- [ ] Phase 2: Source itinerary received
- [ ] Phase 3: itinerary.ts written
- [ ] Phase 4: validate-itinerary passes (or user skips warnings)
- [ ] Phase 5: Coordinates complete
- [ ] Phase 6: Mapbox token in .env.local
- [ ] Phase 7: pnpm dev verified
- [ ] Phase 8: Deployed to Vercel
```

---

## Phase 1 — Pull template

If the user has no project yet:

```bash
npx degit linyanzu/trailmark-template <project-name>
cd <project-name>
pnpm install
cp .env.example .env.local
```

If user already has a trailmark-template fork, skip to Phase 2.

---

## Phase 2 — Receive itinerary (branch)

| Source | Action |
|--------|--------|
| **Markdown** | Read user paste or `.md` file → follow [import-markdown.md](references/import-markdown.md) |
| **Feishu** | MCP available → [import-feishu.md](references/import-feishu.md); else export Markdown manually |
| **Notion** | [import-notion.md](references/import-notion.md) — export as Markdown first |
| **Existing project** | Read `src/data/itinerary.ts` or user source file |

Ask which source if unclear. Do not invent POIs without user confirmation.

---

## Phase 3 — Write structured data

1. Map parsed content to types in [itinerary-schema.md](references/itinerary-schema.md)
2. Write `src/data/itinerary.ts` — `title`, `subtitle`, `startDate`, `endDate`, `pois[]`, `days[]`
3. Generate stable `id` per POI (kebab-case from English name)
4. **Privacy**: lodging = area only (e.g. "浅草站附近"); omit precise `address` unless user insists; never commit `.env.local` or Feishu secrets

---

## Phase 4 — Validate (feedback loop)

```bash
node scripts/validate-itinerary.mjs
```

Fix errors before continuing. For warnings (missing `location`), list POIs and ask user to:
- provide Google Maps link / coordinates, or
- confirm skip (map will hide those POIs)

Re-run until no errors or user explicitly accepts warnings.

---

## Phase 5 — Coordinates

Priority order:

1. Google Maps links in source → `node scripts/apply-source-coords.mjs data/source-export.md`
2. Mapbox geocode → `node scripts/geocode-pois.mjs` (optional `--country=JP`)
3. Manual `[lng, lat]` in `itinerary.ts`

Re-run `validate-itinerary.mjs` after updates.

---

## Phase 6 — Mapbox token

**First-time users:** walk through [mapbox-setup.md](references/mapbox-setup.md) step by step:

1. Register at https://account.mapbox.com/auth/signup/ and verify email
2. Copy default public token or create one with `styles:read`, `fonts:read`, `datasets:read`
3. `cp .env.example .env.local` → set `PUBLIC_MAPBOX_ACCESS_TOKEN=pk.xxxx`
4. Never commit `.env.local`

```bash
pnpm dev
```

Verify map loads on `/day/1` and `/map`. If blank, see troubleshooting in mapbox-setup.md.

---

## Phase 7 — Local acceptance

- Home: title/subtitle from itinerary, day carousel works
- Day page: map + bottom sheet + POI list
- POI detail drawer opens on marker tap
- Optional: replace day `photos` with user's images (public URLs or `/public/`)

---

## Phase 8 — Vercel deploy

**First-time users:** walk through [vercel-deploy.md](references/vercel-deploy.md) step by step:

1. Sign up at https://vercel.com/signup (GitHub login recommended)
2. Push repo to GitHub — no `.env.local`, no credentials
3. Vercel **Import** → Framework: **Other** → Build: `pnpm build` → Output: `dist`
4. Add `PUBLIC_MAPBOX_ACCESS_TOKEN` for Production + Preview + Development
5. **Redeploy** after any env var change
6. Optional: `PUBLIC_MAPBOX_STYLE` for custom Mapbox style
7. Test deployed URL; refresh `/day/1` directly (SPA rewrites)

---

## Privacy rules (always enforce)

- Never commit `.env.local`, `cookies.json`, Feishu App Secret
- Prefer `lodging: "区域描述"` over full street addresses
- Run `node scripts/sanitize-check.mjs` before first public push

---

## Reference files

- [itinerary-schema.md](references/itinerary-schema.md) — data model + Markdown format
- [import-markdown.md](references/import-markdown.md)
- [import-feishu.md](references/import-feishu.md)
- [import-notion.md](references/import-notion.md)
- [mapbox-setup.md](references/mapbox-setup.md)
- [vercel-deploy.md](references/vercel-deploy.md)
- [agent-setup.md](references/agent-setup.md) — install this skill on any agent
