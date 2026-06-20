# Trailmark

Agent Skill — 把已有旅行行程变成可部署的可视化 H5 路书。

[![Agent Skills](https://img.shields.io/badge/Agent_Skills-compatible-blue)](https://agentskills.io/)

## 做什么

引导任意兼容 Agent 完成：

1. 拉取 [trailmark-template](https://github.com/Litten1106/trailmark-template) starter
2. 导入 Markdown / 飞书 / Notion 行程
3. 校验并地理编码 POI
4. 配置 Mapbox（含注册、token、本地 `.env.local`）
5. 部署到 Vercel（含 GitHub 导入、环境变量、Redeploy）

**可视化，不是行程规划** — 用户自带行程。

## 怎么用

安装后，直接对 Agent 说：

> 用 trailmark 帮我把行程做成可部署的路书

或：

> 帮我把这份 Markdown 行程导入 trailmark 模板并部署

Skill 安装后在 Agent 中全局可用，名称为 `trailmark`。

## 首次安装

```bash
npx skills add Litten1106/trailmark --skill trailmark -g -y
```

安装一次即可；之后通过自然语言调用 `trailmark`，无需记住仓库地址。

## 模板项目

```bash
npx degit Litten1106/trailmark-template my-trip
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
