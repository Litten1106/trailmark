# Vercel deployment

## 1. Prepare repository

```bash
node scripts/sanitize-check.mjs
node scripts/validate-itinerary.mjs
pnpm build
git init
git add .
git commit -m "Initial roadbook"
git remote add origin <user-repo-url>
git push -u origin main
```

Ensure `.env.local` is NOT staged.

## 2. Import to Vercel

1. https://vercel.com/new
2. Import GitHub repository
3. Framework Preset: **Other**
4. Build Command: `pnpm build` (pre-set in `vercel.json`)
5. Output Directory: `dist`
6. Install Command: `pnpm install --no-frozen-lockfile`

## 3. Environment variables

| Name | Value |
|------|-------|
| `PUBLIC_MAPBOX_ACCESS_TOKEN` | `pk.xxx` from Mapbox |

Apply to Production + Preview.

## 4. Deploy & test

- Open production URL
- Test `/`, `/day/1`, `/map`
- Refresh `/day/1` directly — should not 404 (SPA rewrites in `vercel.json`)

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Map blank | Check env var name is exactly `PUBLIC_MAPBOX_ACCESS_TOKEN` |
| 404 on refresh | Verify `vercel.json` rewrites exist |
| Build fails | Run `pnpm build` locally first |
