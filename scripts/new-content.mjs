#!/usr/bin/env node
// 用法:
//   node scripts/new-content.mjs projects my-new-project
//   node scripts/new-content.mjs notes my-new-note --draft
//   node scripts/new-content.mjs gallery my-photo --category 摄影
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const [, , typeArg, nameArg, ...flags] = process.argv;
const TYPES = ["projects", "notes", "gallery"];
if (!TYPES.includes(typeArg) || !nameArg) {
  console.error(`用法: node scripts/new-content.mjs <${TYPES.join("|")}> <kebab-case-name> [--draft] [--category 分类]`);
  process.exit(1);
}

const slug = nameArg.replace(/[^a-z0-9-]/gi, "-").replace(/-+/g, "-").toLowerCase();
const date = new Date().toISOString().slice(0, 10);
const draft = flags.includes("--draft");
const categoryIndex = flags.indexOf("--category");
const category = categoryIndex >= 0 ? flags[categoryIndex + 1] : undefined;
const ext = typeArg === "gallery" ? "md" : "mdx";
const dir = path.resolve(process.cwd(), "src", "content", typeArg);
const file = path.join(dir, `${slug}.${ext}`);

const templates = {
  projects: `---
title: "${slug}"
summary: "一句话说明项目亮点"
date: ${date}
tags: ["TypeScript"]
featured: false
draft: ${draft}
# demoUrl: "https://example.com"
# repoUrl: "https://github.com/username/repo"
---

## 定位

## 技术选型

## 核心实现

## 后续计划
`,
  notes: `---
title: "${slug}"
summary: "核心结论与适用场景"
date: ${date}
category: "${category ?? "前端工程"}"
tags: ["Astro"]
draft: ${draft}
---

## 背景

## 分析

\`\`\`ts
// 示例代码
\`\`\`

## 结论
`,
  gallery: `---
title: "${slug}"
description: "创作说明"
date: ${date}
category: "${category ?? "摄影"}"
image: "../../assets/gallery/${slug}.png"
# exif: "Sony A7C2 · 35mm f/1.8 · ISO 100"
draft: ${draft}
---
`,
};

await mkdir(dir, { recursive: true });
try {
  await access(file);
  console.error(`文件已存在: ${file}`);
  process.exit(1);
} catch {
  // 不存在，继续创建
}
await writeFile(file, templates[typeArg], "utf8");
console.log(`已创建: ${path.relative(process.cwd(), file)}`);
