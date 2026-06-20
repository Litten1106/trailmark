# Trailmark

Agent Skill for turning existing travel itineraries into deployable visual roadbooks.

[![Agent Skills](https://img.shields.io/badge/Agent_Skills-compatible-blue)](https://agentskills.io/)

## Install

```bash
npx skills add linyanzu/trailmark --skill trailmark -g -y
```

## What it does

Guides any compatible coding agent through:

1. Pulling the [trailmark-template](https://github.com/linyanzu/trailmark-template) starter
2. Importing Markdown / Feishu / Notion itineraries
3. Validating and geocoding POIs
4. Configuring Mapbox（含注册、token、本地 `.env.local`）
5. Deploying to Vercel（含 GitHub 导入、环境变量、Redeploy）

**Visualization, not trip planning** — users bring their own itinerary.

## Usage

After install, tell your agent:

> 用 trailmark 帮我把行程做成可部署的路书

Or one-shot:

```bash
npx skills use linyanzu/trailmark@trailmark
```

## Template

```bash
npx degit linyanzu/trailmark-template my-trip
```

## Structure

```
skills/trailmark/
├── SKILL.md           # Main workflow
├── references/        # Import, Mapbox, Vercel guides
└── scripts/           # check-env.mjs
```

## License

MIT
