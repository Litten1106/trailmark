# Vercel 部署指南

将路书项目部署为可分享的 H5 链接。部署前请确保已完成 [mapbox-setup.md](mapbox-setup.md) 并拿到 `pk.` token。

---

## 0. 部署前检查

在项目根目录执行：

```bash
node scripts/sanitize-check.mjs   # 确认无敏感文件
node scripts/validate-itinerary.mjs
pnpm build                        # 本地构建必须通过
```

确认 `.env.local` **未被** `git add`：

```bash
git status   # 不应出现 .env.local
```

---

## 1. 注册 Vercel 并连接 GitHub

1. 打开 https://vercel.com/signup
2. 推荐使用 **Continue with GitHub** 登录（后续导入仓库最方便）
3. 首次登录时，按提示授权 Vercel 访问你的 GitHub 仓库

---

## 2. 推送代码到 GitHub

若尚未创建远程仓库：

```bash
git init
git add .
git commit -m "Initial roadbook"
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

**不要** 推送 `.env.local`、Feishu cookies 或任何密钥文件。

---

## 3. 导入项目到 Vercel

1. 打开 https://vercel.com/new
2. 在 **Import Git Repository** 中选择你的路书仓库（或 `trailmark-template` fork）
3. 配置构建设置：

| 设置项 | 值 |
|--------|-----|
| Framework Preset | **Other**（Rsbuild 项目选 Other，不要选 Next.js） |
| Root Directory | `.`（默认，除非 monorepo） |
| Build Command | `pnpm build` |
| Output Directory | `dist` |
| Install Command | `pnpm install --no-frozen-lockfile` |

> 若仓库含 `vercel.json`，部分设置会自动填充，核对即可。

4. **先不要点 Deploy** — 下一步先配置环境变量

---

## 4. 配置环境变量

在 Deploy 页面展开 **Environment Variables**，添加：

| Name | Value | 环境 |
|------|-------|------|
| `PUBLIC_MAPBOX_ACCESS_TOKEN` | `pk.xxx`（来自 Mapbox） | Production、Preview、Development 全选 |

可选自定义样式：

| Name | Value |
|------|-------|
| `PUBLIC_MAPBOX_STYLE` | `mapbox://styles/mapbox/streets-v12` 或你的自定义 style URL |

点击 **Deploy** 开始首次部署。

---

## 5. 添加/修改环境变量后重新部署

若部署后地图空白，或后续更新了 token：

1. 进入 Vercel Dashboard → 你的项目 → **Settings** → **Environment Variables**
2. 编辑或新增 `PUBLIC_MAPBOX_ACCESS_TOKEN`
3. 进入 **Deployments** 标签
4. 点击最新部署右侧 **⋯** → **Redeploy**（勾选 **Use existing Build Cache** 即可）

环境变量变更 **不会** 自动应用到已完成的部署，必须 Redeploy。

---

## 6. 部署后验收

打开生产 URL，逐项检查：

- [ ] 首页：标题、副标题、日期轮播正常
- [ ] `/day/1`：地图 + 底部 sheet + POI 列表
- [ ] `/map`：全览地图
- [ ] **直接刷新** `/day/1` — 不应 404（依赖 `vercel.json` 的 SPA rewrites）

---

## 故障排查

| 问题 | 处理 |
|------|------|
| 地图空白 | 变量名必须是 `PUBLIC_MAPBOX_ACCESS_TOKEN`；Redeploy 后再试 |
| 刷新子路由 404 | 确认仓库根目录有 `vercel.json` rewrites 配置 |
| Build 失败 | 本地先跑 `pnpm build`，修复报错后再 push |
| Preview 部署无地图 | Preview 环境也需勾选 `PUBLIC_MAPBOX_ACCESS_TOKEN` |

---

## 相关文档

- Mapbox token 获取：[mapbox-setup.md](mapbox-setup.md)
- 主工作流：[SKILL.md](../SKILL.md) Phase 8
