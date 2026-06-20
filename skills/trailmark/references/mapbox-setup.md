# Mapbox 配置指南

Trailmark 路书使用 Mapbox 显示地图瓦片。你需要一个 **public access token**（以 `pk.` 开头）。

---

## 1. 注册 Mapbox 账号

1. 打开 https://account.mapbox.com/auth/signup/
2. 填写邮箱、密码，或使用 Google / GitHub 登录
3. 完成邮箱验证（Mapbox 会发验证邮件，点击链接激活账号）

---

## 2. 获取 Access Token

1. 登录后进入 **Access tokens** 页面：https://account.mapbox.com/access-tokens/
2. 选择以下方式之一：

### 方式 A：使用默认 Public Token（推荐新手）

页面顶部通常已有 **Default public token**，直接复制即可。该 token 已包含地图显示所需的基础权限。

### 方式 B：创建新 Token

1. 点击 **Create a token**
2. 填写 Token name（如 `trailmark-dev`）
3. 勾选所需 **Scopes**：

| Scope | 用途 |
|-------|------|
| `styles:read` | 加载地图样式（必需） |
| `fonts:read` | 加载地图字体（必需） |
| `datasets:read` | 读取数据集（一般地图显示需要） |
| `styles:tiles` | 瓦片请求（默认 token 通常已包含） |
| `fonts:tiles` | 字体瓦片（默认 token 通常已包含） |
| `directions` | 仅在使用路线规划 / Directions API 时需要 |

4. 点击 **Create token**
5. 复制以 `pk.` 开头的 token 字符串

> **安全提示**：`pk.` 是 **public token**，会暴露在浏览器端，这是 Mapbox 官方设计。不要把它当作私密密钥，但也不要提交到 Git 仓库。

---

## 3. 配置本地项目

在项目根目录执行：

```bash
cp .env.example .env.local
```

编辑 `.env.local`，填入 token：

```
PUBLIC_MAPBOX_ACCESS_TOKEN=pk.你的token
```

可选：自定义地图样式（默认使用 Mapbox Streets）：

```
PUBLIC_MAPBOX_STYLE=mapbox://styles/mapbox/streets-v12
```

> **切勿** 将 `.env.local` 加入 git 或提交到 GitHub。`.gitignore` 已默认忽略该文件。

---

## 4. 本地验证

```bash
pnpm dev
```

浏览器打开 http://localhost:3000/day/1 — 地图瓦片应正常加载。

若地图空白：

- 确认 token 以 `pk.` 开头且完整复制
- 确认变量名是 `PUBLIC_MAPBOX_ACCESS_TOKEN`（不是 `MAPBOX_ACCESS_TOKEN`）
- 重启 dev server 后再试

---

## 5. 部署到 Vercel 时

本地 `.env.local` **不会** 随代码推送。部署前需在 Vercel 单独配置环境变量。

详细步骤见 [vercel-deploy.md](vercel-deploy.md) 第 3 节。

---

## 6. 地理编码（可选）

配置 token 后，可用 Mapbox Geocoding API 批量补全 POI 坐标：

```bash
node scripts/geocode-pois.mjs
node scripts/geocode-pois.mjs --country=JP
```

---

## 常见问题

| 问题 | 处理 |
|------|------|
| 地图全白 / 403 | token 无效或 scope 不足，重新创建并勾选 `styles:read`、`fonts:read` |
| token 泄露到 Git | 在 Mapbox 控制台 **Rotate** 旧 token，更新 `.env.local` 和 Vercel 环境变量 |
| 免费额度 | Mapbox 免费 tier 对个人路书通常够用；详见 https://www.mapbox.com/pricing |
