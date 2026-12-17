---
title: "用 Astro Sphere 搭建一个极简作品集站点"
summary: "从原版模板出发，把博客改造成 Home、Projects、Notes、Gallery 四个频道，并保留黑白高对比的排版气质。"
date: 2026-12-10
tags: ["Astro", "Tailwind CSS", "Static Site"]
category: "Engineering"
draft: false
---

## 为什么从模板开始

Astro Sphere 最吸引人的地方不是某一个组件，而是它的约束：黑白高对比、
克制的边框、等宽字体点缀，以及几乎为零的运行时。对一个作品集站点来说，
这些约束比堆功能更重要。

这次改造保留了模板的视觉骨架，把内容模型拆成四个集合：

- `projects`：编程作品，包含技术栈、仓库和外部 Demo 链接。
- `notes`：技术笔记，支持分类、标签、阅读时长和数学公式。
- `gallery`：视觉画廊，支持本地图片与远程图床。
- `work`：经历条目，只作为首页的可选区块出现。

## 内容集合的边界

每个集合的 schema 都在 `src/content/config.ts` 中定义。这样做的好处是，
Markdown 写错字段时构建会直接失败，而不是在页面上留下一个空卡片。

```ts
const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    demoUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
  }),
});
```

## 子路径兼容

GitHub Pages 的项目站点通常部署在 `/repo-name/` 下。所有站内链接都应经过
`withBase()` 处理，而不是直接写 `/notes/`。同样的规则适用于 favicon、
字体、RSS、站点地图和 Pagefind 的静态资源。

## 下一步

接下来想补充两件事：给笔记增加系列归档，以及给项目详情页加入可选的
截图轮播。它们都不需要引入新的运行时框架。
