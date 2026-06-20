# Install Trailmark skill

## Quick install (any supported agent)

```bash
npx skills add linyanzu/trailmark --skill trailmark -g -y
```

Install to specific agents:

```bash
npx skills add linyanzu/trailmark --skill trailmark -a cursor -a claude-code -g -y
```

List skills in the package:

```bash
npx skills add linyanzu/trailmark --list
```

## One-shot use (no install)

```bash
npx skills use linyanzu/trailmark@trailmark
```

Pipe to your agent CLI if supported.

## Project-level install

From your roadbook project root (bundled with `skills-lock.json` in template):

```bash
npx skills add linyanzu/trailmark --skill trailmark -y
```

## Verify

After install, ask your agent:

> 用 trailmark 帮我把行程做成路书

The agent should load this skill via its `description` triggers.

## Docs

- Template: https://github.com/linyanzu/trailmark-template
- Agent Skills spec: https://agentskills.io/
- Mapbox 注册与 token：[mapbox-setup.md](mapbox-setup.md)
- Vercel 部署与环境变量：[vercel-deploy.md](vercel-deploy.md)
