# Astro Sphere Portfolio

基于 [Astro Sphere](https://github.com/markhorn-dev/astro-sphere) 定制的极简个人作品集站点，包含四个核心频道：

- **Home**：Hero、精选项目、最新笔记、画廊预览，以及可开关的经历与联系方式区块。
- **Projects**：编程作品集，支持按技术栈筛选、外部 Demo / GitHub 快捷入口、MDX 详情页与交互组件。
- **Notes**：技术笔记，支持分类、标签、自动阅读时长、KaTeX 数学公式、代码块复制与行号、可折叠目录。
- **Gallery**：瀑布流画廊，桌面 3 列 / 平板 2 列 / 手机 1 列，支持本地图片与外部图床、原生 Lightbox 与 EXIF 展示。

全站保持 Astro Sphere 的黑白高对比、等宽字体点缀与明暗主题切换，不依赖额外的客户端框架。

## 快速开始

环境要求：Node.js 18+（推荐 20 或更高）。

```bash
npm install
npm run dev
```

常用命令：

```bash
npm run dev          # 本地开发（Pagefind 不可用，搜索页使用内置回退索引）
npm run check        # astro check 类型检查
npm run build        # astro check + astro build + pagefind 静态索引
npm run preview      # 预览生产构建（此时 Pagefind 可用）
npm run search:index # 只重新生成 Pagefind 索引（需已有 dist）
```

## 目录结构

```text
src/
  consts.ts                 # 站点标题、作者、导航、社交链接、区块开关
  content/
    config.ts               # projects / notes / gallery / work 的 schema
    projects/               # 编程作品（MDX）
    notes/                  # 技术笔记（Markdown）
    gallery/                # 画廊条目（Markdown）
    work/                   # 经历条目（仅首页可选区块使用）
  layouts/                  # PageLayout、Top/Bottom、文章上下布局
  pages/
    index.astro             # 首页
    projects/               # 列表 + 详情
    notes/                  # 列表 + 详情
    gallery/index.astro     # 瀑布流 + Lightbox
    search/index.astro      # Pagefind 搜索页 + 开发回退
    rss.xml.ts              # RSS（notes + projects）
    robots.txt.ts           # 站点地图地址
  components/               # Header、Footer、卡片、GalleryImage、Demo 组件等
  lib/
    url.ts                  # withBase / stripBase / 导航激活判断
    utils.ts                # 日期、阅读时长估算
    filter.ts               # 标签多选筛选
  styles/global.css         # 全局样式、代码块、TOC、Lightbox
public/
  js/                       # theme / scroll / animate / bg
  fonts/                    # Atkinson 字体
scripts/
  generate-gallery-images.mjs # 生成示例画廊 PNG（sharp）
```

## 站点配置

### 个人信息与导航

编辑 `src/consts.ts`：

```ts
export const SITE: Site = {
  TITLE: "Your Name", // 站点标题 / 浏览器标签
  DESCRIPTION: "A minimal portfolio and notes site.",
  AUTHOR: "Your Name",
  ROLE: "Full-Stack Developer & UI Designer",
  TAGLINE: "I design and build fast, minimal web experiences.",
  EMAIL: "you@example.com",
  GITHUB: "https://github.com/your-username",
};
```

同时替换 `SOCIALS` 中的 GitHub / LinkedIn / X 占位地址，以及示例内容里的 `demoUrl` / `repoUrl`。

`FEATURES` 控制首页区块显隐：

```ts
export const FEATURES: Features = {
  SHOW_EXPERIENCE: true,
  SHOW_STACK: false,
  SHOW_CONTACT: true,
};
```

顶栏导航由 `LINKS` 定义，默认是 `Home / Projects / Notes / Gallery` 四个频道。

### Astro 配置与 GitHub Pages

`astro.config.mjs` 读取两个环境变量：

- `SITE_URL`：站点完整地址，例如 `https://your-username.github.io`。
- `BASE_PATH`：部署子路径。根站点为 `/`，项目站点为 `/repo-name/`。

默认值分别是 `https://your-username.github.io` 与 `/`，本地开发无需设置。GitHub Actions 工作流会根据仓库名自动计算 `BASE_PATH`，并注入 `SITE_URL`。

## 内容编写

### 编程作品 `src/content/projects/*.mdx`

```yaml
---
title: "Atlas Analytics"
summary: "一句话项目简介。"
date: 2026-11-18
tags: ["Next.js", "TypeScript"]
draft: false
demoUrl: "https://example.com/demo"
repoUrl: "https://github.com/your-username/repo"
featured: true
---
```

- `featured: true` 的项目会优先出现在首页（最多 4 个）。
- 详情页支持 MDX，可导入 `src/components/demos/QueryPlayground.astro` 这类轻量交互组件。
- 项目列表页支持按 `tags` 多选筛选（AND 匹配）。

### 技术笔记 `src/content/notes/*.md`

```yaml
---
title: "文章标题"
summary: "列表页摘要。"
date: 2026-12-10
tags: ["Astro", "TypeScript"]
category: "Engineering"
draft: false
readingTime: 6 # 可选；不填则按正文估算
---
```

阅读时长由 `src/lib/utils.ts` 的 `estimateReadingTime()` 计算：中文按 300 字/分钟、英文按 200 词/分钟，代码块和 HTML 标签会先被剥离，结果向上取整且最小为 1 分钟。列表页、详情页和搜索回退索引使用同一套逻辑。

正文支持：

- 代码块自动高亮、行号与复制按钮；
- `$...$` / `$$...$$` 数学公式（KaTeX）；
- 二级 / 三级标题自动生成可折叠目录；
- Pagefind 全文检索（需要生产构建）。

### 画廊 `src/content/gallery/*.md`

```yaml
---
title: "Night Ridge"
description: "创作说明。"
date: 2026-07-15
image: "../../assets/gallery/night-ridge.png"
category: "Photography"
exif:
  camera: "Fujifilm X-T30"
  lens: "XF 18-55mm f/2.8-4"
  settings: "30s · f/4 · ISO 800"
featured: true
draft: false
---
```

`image` 支持两种模式：

1. **本地相对路径**（如 `../../assets/gallery/night-ridge.png`）：通过 Astro `image()` 校验，由 `astro:assets` 自动生成响应式缩略图。
2. **外部 HTTPS 直链**（图床 URL）：列表使用原图地址并开启懒加载，不占用仓库体积。

列表页使用压缩后的响应式缩略图，点击后 Lightbox 才加载原图；Lightbox 支持左右方向键、`Esc` 关闭、移动端滑动切换、遮罩点击关闭，并在打开时锁定页面滚动。

示例图片由 `node scripts/generate-gallery-images.mjs` 生成，可替换为自己的作品。

### 经历 `src/content/work/*.md`

```yaml
---
company: "Acme Studio"
role: "Senior Frontend Engineer"
dateStart: "2022-06"
dateEnd: "2024-02" # 省略表示 Present
---
```

经历不再生成独立路由，只作为首页 `Experience` 区块展示；把 `FEATURES.SHOW_EXPERIENCE` 设为 `false` 即可隐藏。

## 子路径（Subpath）兼容

所有站内链接、导航激活状态、标签筛选、图片、字体、RSS、sitemap、robots 和 Pagefind 资源都经过 `withBase()` 或 `BASE_URL` 处理：

```ts
import { withBase } from "@/lib/url";

withBase("/notes/"); // BASE_PATH=/repo/ -> /repo/notes/
```

`withBase()` 会跳过外部 URL、锚点和 `mailto:` 等协议，并避免重复添加前缀。若你新增页面或组件，请遵循同一约定，不要直接写死以 `/` 开头的站内路径。

## Pagefind 搜索说明

- `npm run dev`：不运行 Pagefind，`/pagefind/pagefind.js` 不存在。搜索页会加载失败后自动使用构建时嵌入的笔记 / 项目摘要回退索引，界面会显示 `dev fallback index`。
- `npm run build`：在 `astro build` 之后执行 `pagefind --site dist --root-selector "[data-pagefind-body]"`，只索引详情页正文。
- `npm run preview`：使用真实 Pagefind 索引，搜索结果高亮由 Pagefind 生成，界面显示 `Pagefind index`。

如果生产构建后搜索无结果，请确认：

1. `npm run build` 输出中 Pagefind 已索引页面；
2. 详情页存在 `data-pagefind-body` 与 `data-pagefind-meta`；
3. 部署子路径下 `dist/pagefind/` 被完整上传；
4. `BASE_PATH` 与线上路径一致。

## 部署到 GitHub Pages

1. 把仓库默认分支设为 `main`，并将代码推送到 GitHub。
2. 在仓库 **Settings → Pages → Build and deployment** 中选择 **GitHub Actions**。
3. 推送后 `.github/workflows/deploy.yml` 会自动安装依赖、执行 `npm run build`（包含 Pagefind 索引）、上传 `dist` 并部署。

工作流中：

- 仓库名为 `<username>.github.io` 时，`BASE_PATH=/`；
- 其他仓库名时，`BASE_PATH=/<repo-name>/`。

使用自定义域名时，修改工作流中的 `SITE_URL` 为 `https://your-domain.com`，并将 `BASE_PATH` 设为 `/`，同时在仓库 Pages 设置中填写自定义域名。

## 自检

交付前建议运行：

```bash
npx astro check
npm run build
npm run preview
```

若配置了子路径，可在本地用环境变量验证：

```bash
# PowerShell
$env:BASE_PATH="/repo-name/"
npm run build
npm run preview
```

检查首页、`/repo-name/projects/`、`/repo-name/notes/`、`/repo-name/gallery/`、`/repo-name/search/`、`/repo-name/rss.xml` 与 `/repo-name/robots.txt` 是否都能正常访问。

## 许可与致谢

主题基础来自 [markhorn-dev/astro-sphere](https://github.com/markhorn-dev/astro-sphere)，沿用其 MIT 许可。示例文字与占位图片仅用于演示，请替换为你自己的内容。
