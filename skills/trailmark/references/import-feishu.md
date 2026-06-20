# Feishu / Lark import

## Path A — MCP (when agent supports MCP)

1. User creates Feishu app at https://open.feishu.cn/app
2. Set env vars `FEISHU_APP_ID`, `FEISHU_APP_SECRET` (never commit)
3. OAuth: `npx -y @larksuiteoapi/lark-mcp login -a "$FEISHU_APP_ID" -s "$FEISHU_APP_SECRET"`
4. Enable `lark-mcp` in agent MCP settings (see project `docs/feishu-mcp.md`)
5. Read Wiki node `YOUR_WIKI_NODE_ID` via MCP
6. Save content to `data/source-export.md`
7. Parse → `src/data/itinerary.ts`
8. Apply coords: `node scripts/apply-source-coords.mjs data/source-export.md`

## Path B — Manual export (universal fallback)

1. In Feishu Wiki: Export → Markdown
2. Save as `data/source-export.md`
3. Follow [import-markdown.md](import-markdown.md) parsing rules
4. Run coordinate script if export contains Google Maps links

## If MCP unavailable

Tell user: "请把飞书 Wiki 导出为 Markdown 发给我"，then use Path B. Do not block on MCP.

## Privacy

- Wiki node ID is OK in docs; do not commit user's private wiki URLs with tokens
- Strip exact hotel addresses; keep `lodging` at district level
