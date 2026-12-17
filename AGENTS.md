# AGENTS.md — AstroPaper 四合一静态博客内容规范

## 1. 架构约定
- 技术栈：Astro 7 + TypeScript + Tailwind CSS 4 + MDX + Pagefind，基于 `satnaing/astro-paper` v7.2.1。
- 四大频道：`projects`（作品）、`notes`（技术笔记）、`gallery`（画廊），首页 `index.astro` 聚合预览。
- 内容集合统一在 `src/content.config.ts` 定义；站点配置在 `src/config.ts`；构建配置在 `astro.config.ts`。
- 保留亮暗色切换、SEO/OG、无障碍与极简排版；禁止恢复原 `posts` 路由。
- 所有站内链接必须经 `getRelativeLocaleUrl` / `withBase` 封装，兼容 `base: /astro-paper-blog`。

## 2. 日常内容录入
通用规则：文件名 `kebab-case`；日期 `YYYY-MM-DD`；草稿 `draft: true` 时必须从首页、列表、RSS、Pagefind 中过滤。

### 作品 `src/content/projects/*.mdx`
```yaml
---
title: "项目名称"
summary: "一句话亮点（80 字以内）"
date: 2026-12-16
tags: ["Next.js", "TypeScript"]
featured: true
draft: false
demoUrl: "https://demo.example.com"
repoUrl: "https://github.com/username/repo"
# cover: "./cover.png"
---
```
正文：定位与痛点 → 技术选型 → 核心实现 → 后续计划。可在 MDX 中导入 `src/components/demos/*.astro` 做交互演示。

### 笔记 `src/content/notes/*.mdx`
```yaml
---
title: "文章标题"
summary: "结论与适用场景"
date: 2026-12-16
category: "前端工程"
tags: ["Astro"]
draft: false
# readingTime: 5
---
```
代码块必须标语言；行内公式 `$...$`，独立公式 `$$...$$`；用 `##`/`###` 层级便于 TOC。

### 画廊 `src/content/gallery/*.md`
```yaml
---
title: "作品标题"
description: "创作说明"
date: 2026-12-16
category: "摄影"
image: "../../assets/gallery/sample.png" # 或 https://... 图床直链
exif: "Sony A7C2 · 35mm f/1.8 · ISO 100"
draft: false
---
```
本地图放 `src/assets/gallery/`，单张建议 < 3MB；大图用图床 HTTPS 直链。列表页加载缩略图，灯箱打开时加载大图。

## 3. 发布前自检
1. 最小改动：日常只改内容文件与图片资源。
2. 涉及 schema、路由、组件、搜索、RSS 或配置时，必须执行：
   ```bash
   npx astro check && npm run build
   ```
3. 构建脚本已包含 `pagefind --site dist` 与 `copy-pagefind.mjs`；确认 `dist/pagefind/` 存在。
4. 子路径验证：`BASE_PATH=/astro-paper-blog npm run build && npm run preview`，检查导航、标签、图片与搜索无 404。
