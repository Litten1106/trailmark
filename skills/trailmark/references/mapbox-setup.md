# Mapbox setup

## 1. Create account

https://account.mapbox.com/signup/

## 2. Create access token

1. Go to https://account.mapbox.com/access-tokens/
2. Create a **public** token (default scopes: styles:tiles, fonts:tiles, etc.)
3. Copy token starting with `pk.`

## 3. Configure project

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
PUBLIC_MAPBOX_ACCESS_TOKEN=pk.your_token_here
```

Optional style:

```
PUBLIC_MAPBOX_STYLE=mapbox://styles/mapbox/streets-v12
```

## 4. Verify

```bash
pnpm dev
```

Open http://localhost:3000/day/1 — map tiles should load.

## 5. Vercel

Add the same `PUBLIC_MAPBOX_ACCESS_TOKEN` in Vercel → Project → Settings → Environment Variables.

**Never commit `.env.local` to git.**

## Geocoding (optional)

With token configured:

```bash
node scripts/geocode-pois.mjs
node scripts/geocode-pois.mjs --country=JP
```
