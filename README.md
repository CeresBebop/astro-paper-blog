# AstroPaper 四合一博客

基于 [`satnaing/astro-paper`](https://github.com/satnaing/astro-paper) v7.2.1 定制的静态博客：个人主页 + 编程作品 + 技术笔记 + 瀑布流画廊。保留 AstroPaper 的极简排版、亮暗色切换、强 SEO 与 Pagefind 静态搜索。

## 频道

| 频道 | 内容目录 | 页面 |
| --- | --- | --- |
| Home | `src/pages/index.astro` | `/` |
| Projects | `src/content/projects/` | `/projects/` |
| Notes | `src/content/notes/` | `/notes/` |
| Gallery | `src/content/gallery/` | `/gallery/` |

## 本地开发

```bash
npm install
npm run dev
```

## 构建与验证

```bash
npm run build          # astro check + astro build + pagefind 索引
npm run preview
```

GitHub Pages 子路径构建：

```bash
SITE_URL=https://ceresbebop.github.io/astro-paper-blog/ BASE_PATH=/astro-paper-blog npm run build
```

所有站内链接通过 `getRelativeLocaleUrl` / `withBase` 生成，兼容 `base: /astro-paper-blog`。

## 内容录入

日常新增内容请遵循 [AGENTS.md](./AGENTS.md)，也可用：

```bash
node scripts/new-content.mjs notes my-new-note --draft
node scripts/new-content.mjs projects my-project
node scripts/new-content.mjs gallery my-photo --category 摄影
```

`draft: true` 的内容会被首页、列表、RSS 与 Pagefind 自动过滤。

## 配置

- 站点信息、导航、社交链接：`src/config.ts`
- 站点 URL / base：`astro.config.ts` 或环境变量 `SITE_URL`、`BASE_PATH`
- 内容 Schema：`src/content.config.ts`

部署工作流：`.github/workflows/deploy.yml`（GitHub Pages Actions）。

## 致谢

模板来自 [AstroPaper](https://github.com/satnaing/astro-paper)，遵循其原仓库许可。
