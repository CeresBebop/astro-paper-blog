# AGENTS.md — AstroPaper 四合一静态博客日常内容与工程协作规范

## 1. 项目概览与架构约定
- **基础主题与技术栈**：基于 **AstroPaper** (`satnaing/astro-paper`) 定制的个人作品集静态博客，使用 Astro、TypeScript、Tailwind CSS、MDX 与 Pagefind 静态全文检索。
- **核心频道与内容集合 (`src/content/`)**：
  - `projects` (`src/content/projects/`): 编程作品集（轻量项目可含 MDX 演示；重型 Next.js/全栈应用仅在主站录入卡片、技术栈与外部 `demoUrl` 跳转链接）。
  - `notes` (`src/content/notes/`): 技术笔记与专栏文章（支持代码块复制、KaTeX 数学公式、文章目录 TOC 与 Pagefind 全文检索）。
  - `gallery` (`src/content/gallery/`): 视觉画廊（支持本地图片与外部图床 HTTPS 直链双模式，配合响应式瀑布流与灯箱预览）。
- **视觉与交互约束**：沿用 AstroPaper 原生的高可读性排版、亮暗色切换、强 SEO/OG 元信息与克制交互风格，不引入破坏整体配色的重型第三方 UI 库或残留原 `posts` 悬空路由。

---

## 2. 日常内容录入规范（AI 必须严格遵守）

### 通用规则
1. **文件命名**：统一使用小写英文短横线命名法（`kebab-case`），例如 `2026-12-astropaper-seo-notes.mdx` 或 `realtime-collab-canvas.mdx`。
2. **日期格式**：统一使用 ISO 日期格式 `YYYY-MM-DD`。
3. **草稿保护**：未完成或用户明确要求先存草稿的内容，必须设置 `draft: true`；正式发布设为 `draft: false`。首页预览、列表、搜索索引与 RSS 均默认过滤掉 `draft: true` 条目。
4. **子路径兼容**：站内跳转链接、标签链接与静态资源引用必须兼容 `import.meta.env.BASE_URL` 路径辅助函数（`src/lib/url.ts` 的 `withBase()`），避免配置 GitHub Pages 子路径（`base: '/repo-name'`）时出现 404。

### A. 录入编程作品 (`src/content/projects/*.mdx`)
当用户提供项目介绍、代码仓库或在线 Demo 链接时，按以下 Frontmatter 模板生成：
```yaml
---
title: "项目名称"
summary: "一句话清晰说明项目解决的问题与核心亮点（控制在 80 字以内）"
date: 2026-12-16
tags: ["Next.js", "TypeScript", "Tailwind CSS"]
featured: true # 是否置顶展示在首页精选作品区（首页建议保持 3~4 个）
draft: false
cover: "./cover.png" # 可选；重型独立部署项目可只填 demoUrl 与 repoUrl
repoUrl: "https://github.com/username/repo" # 可选
demoUrl: "https://demo.example.com" # 可选；重型独立应用填外部部署直链
---
```

* **正文结构建议**：项目定位与痛点 → 技术选型与架构（含独立部署说明） → 核心实现亮点 → 后续迭代计划。

### B. 撰写与排版技术笔记 (`src/content/notes/*.mdx`)

当用户提供零散笔记、对话记录或技术总结并要求整理成文章时，按以下 Frontmatter 模板生成：

```yaml
---
title: "文章标题"
summary: "提炼核心结论与适用场景的摘要（用于列表卡片、SEO 描述与 Pagefind 检索）"
date: 2026-12-16
category: "前端工程" # 如：前端工程 / 架构设计 / 性能与构建 / 工具链
tags: ["Astro", "AstroPaper"]
draft: false
# readingTime: 5 # 可选；默认不填，由构建工具按正文中英文字数自动估算
---
```

* **排版规范**：
* 使用清晰的二级（`##`）、三级（`###`）标题层级，便于目录生成与阅读跳转。
* 所有代码块必须标注语言类型（如 `ts`、`bash`、`yaml`、`astro`）。
* 行内公式使用 `$...$`，独立公式块使用 `$$...$$`，保证 KaTeX 正常渲染。

### C. 添加画廊作品 (`src/content/gallery/*.md`)

当用户提供摄影作品、UI 设计稿或插画信息时，按以下 Frontmatter 模板生成：

```yaml
---
title: "作品标题"
description: "简短的创作背景、构图思路或设计说明"
date: 2026-12-16
category: "摄影" # 如：摄影 / UI 设计 / 插画 / 3D 渲染
image: "../../assets/gallery/sample.jpg" # 本地图片放 src/assets/gallery/；大图集可填 https://... 图床直链
exif: "Sony A7C2 · 35mm f/1.8 · ISO 100" # 可选；设计类作品可填工具栈如 "Figma · Blender"
draft: false
---
```

* **图片体积红线**：若存入本地 `src/assets/gallery/`，单张图片建议控制在 3MB 以内；超大图或大批量原图优先提醒用户上传至外部图床并填写 HTTPS 直链，避免撑爆 GitHub 仓库或拖慢构建。
* **EXIF 写法说明**：Schema 同时兼容结构化对象与字符串：
  ```yaml
  exif:
    camera: "Sony A7C2"
    lens: "35mm f/1.8"
    settings: "ISO 100"
  ```

---

## 3. 代码修改与发布前自检规则

1. **最小改动原则**：日常新增文章、作品或画廊条目时，只创建或修改对应的内容文件与图片资源，不随意改动 AstroPaper 原生配置、全局布局或工作流脚本。
2. **变更后验证**：任何涉及 Schema、路由、组件、搜索索引、RSS/OG 或配置的修改完成后，必须执行 `npx astro check` 与 `npm run build` 确认零类型错误、构建通过且搜索索引正常生成后再总结变更。
3. **Pagefind 差异**：`npm run dev` 不生成 Pagefind 索引，搜索页自动使用构建时嵌入的回退索引；验证真实索引请用 `npm run build && npm run preview`。
