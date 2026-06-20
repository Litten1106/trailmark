# 安装 Trailmark Skill

## 日常用法

安装后，直接对 Agent 说：

> 用 trailmark 帮我把行程做成可部署的路书

或：

> 帮我把这份 Markdown 行程导入 trailmark 模板并部署

Skill 全局可用，名称为 `trailmark`。

## 首次安装

```bash
npx skills add Litten1106/trailmark --skill trailmark -g -y
```

安装一次即可；之后通过自然语言调用，无需记住仓库地址。

指定 Agent 安装：

```bash
npx skills add Litten1106/trailmark --skill trailmark -a cursor -a claude-code -g -y
```

查看包内 skills：

```bash
npx skills add Litten1106/trailmark --list
```

## 项目级安装

从路书项目根目录（模板自带 `skills-lock.json`）：

```bash
npx skills add Litten1106/trailmark --skill trailmark -y
```

## 验证

安装后，对 Agent 说：

> 用 trailmark 帮我把行程做成路书

Agent 应通过 `description` 中的触发词加载本 Skill。

## 文档

- Template: https://github.com/Litten1106/trailmark-template
- Agent Skills spec: https://agentskills.io/
- Mapbox 注册与 token：[mapbox-setup.md](mapbox-setup.md)
- Vercel 部署与环境变量：[vercel-deploy.md](vercel-deploy.md)
