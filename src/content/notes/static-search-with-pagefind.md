---
title: "用 Pagefind 给静态博客加全文搜索"
summary: "Pagefind 在构建后扫描 HTML，生成纯静态索引；本地开发时则需要一个轻量回退方案。"
date: 2026-11-20
tags: ["Pagefind", "Search", "Astro"]
category: "Tooling"
draft: false
readingTime: 6
---

## 为什么是 Pagefind

静态站点做搜索，常见方案要么依赖第三方服务，要么在浏览器里加载整份
JSON 索引。Pagefind 选择了第三条路：构建完成后扫描生成的 HTML，按页面
切片并压缩索引，浏览器只在搜索时按需请求对应分片。

## 构建流程

搜索索引必须在 `astro build` 之后生成，因为 Pagefind 读取的是最终的
`dist` 目录：

```json
{
  "scripts": {
    "build": "astro check && astro build && pagefind --site dist --root-selector \"[data-pagefind-body]\""
  }
}
```

`--root-selector` 让 Pagefind 只索引带有 `data-pagefind-body` 的正文区域，
避免把导航、页脚和侧栏重复写入索引。笔记和项目详情页都包裹在这个标记
里，并通过 `data-pagefind-meta` 提供标题和集合类型。

## 本地开发的差异

`npm run dev` 不会运行 Pagefind，因此 `/pagefind/pagefind.js` 在开发服务器
上并不存在。搜索页会尝试加载 Pagefind，失败后自动退回到构建时嵌入的
笔记与项目摘要索引；这只影响开发体验，不影响生产构建。

要验证真实索引，请执行：

```bash
npm run build
npm run preview
```

## 子路径部署

Pagefind 的脚本和分片都位于站点根目录的 `pagefind/` 下。如果站点部署在
`/repo-name/`，动态导入路径必须是 `/repo-name/pagefind/pagefind.js`，
搜索结果中的 URL 也需要补齐同样的前缀。这两处都使用 `BASE_URL` 处理。
