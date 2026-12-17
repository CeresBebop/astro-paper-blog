#!/usr/bin/env node
/**
 * 轻量内容脚手架：为 projects / notes / gallery 生成带标准 frontmatter 的新文件。
 * 用法：
 *   node scripts/new-content.mjs <type> <title> [options]
 * 示例：
 *   node scripts/new-content.mjs notes "页面性能优化笔记" --tags Astro,性能 --category 性能与构建
 *   node scripts/new-content.mjs projects "实时协作画布" --featured --demo https://demo.example.com --repo https://github.com/you/repo
 *   node scripts/new-content.mjs gallery "夜色山脊" --category 摄影 --image https://images.example.com/night.jpg
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const TYPES = {
  projects: { dir: "src/content/projects", ext: ".mdx" },
  notes: { dir: "src/content/notes", ext: ".md" },
  gallery: { dir: "src/content/gallery", ext: ".md" },
};

function usage(code = 1) {
  console.error(
    [
      "Usage: node scripts/new-content.mjs <projects|notes|gallery> <title> [options]",
      "",
      "Options:",
      "  --slug <name>       自定义文件名（默认由标题生成 kebab-case）",
      "  --date <YYYY-MM-DD> 日期（默认今天）",
      "  --draft             设为草稿（默认 false）",
      "  --tags a,b,c        标签列表",
      "  --category <name>   notes/gallery 分类",
      "  --featured          设为精选/置顶",
      "  --summary <text>    摘要",
      "  --description <text> 画廊说明",
      "  --image <url|path>  画廊图片（HTTPS 直链或本地相对路径）",
      "  --exif <text>       画廊 EXIF 一行文本",
      "  --demo <url>        项目外部 Demo 链接",
      "  --repo <url>        项目 GitHub 仓库链接",
      "  --cover <url|path>  项目封面图",
      "  --reading-time <n>  手动指定笔记阅读时长（分钟）",
    ].join("\n"),
  );
  process.exit(code);
}

function parseArgs(argv) {
  const positionals = [];
  const flags = {};
  const singles = new Set([
    "slug",
    "date",
    "tags",
    "category",
    "summary",
    "description",
    "image",
    "exif",
    "demo",
    "repo",
    "cover",
    "reading-time",
  ]);
  const booleans = new Set(["draft", "featured"]);
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith("--")) {
      positionals.push(arg);
      continue;
    }
    const key = arg.slice(2);
    if (booleans.has(key)) {
      flags[key] = true;
    } else if (singles.has(key)) {
      const value = argv[i + 1];
      if (!value || value.startsWith("--")) {
        console.error(`Missing value for --${key}`);
        usage();
      }
      flags[key] = value;
      i += 1;
    } else {
      console.error(`Unknown option: --${key}`);
      usage();
    }
  }
  return { positionals, flags };
}

function slugify(input, fallback) {
  const ascii = String(input)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return ascii || fallback;
}

function buildProjects(title, f, date) {
  const lines = [
    "---",
    `title: "${title}"`,
    `summary: "${f.summary || "一句话说明项目价值（80 字内）"}"`,
    `date: ${date}`,
    `tags: [${(f.tags || "Astro,TypeScript")
      .split(",")
      .map((t) => `"${t.trim()}"`)
      .join(", ")}]`,
    `featured: ${f.featured ? "true" : "false"}`,
    `draft: ${f.draft ? "true" : "false"}`,
  ];
  if (f.cover) lines.push(`cover: "${f.cover}"`);
  if (f.repo) lines.push(`repoUrl: "${f.repo}"`);
  if (f.demo) lines.push(`demoUrl: "${f.demo}"`);
  lines.push(
    "---",
    "",
    "## Overview",
    "",
    "项目定位、痛点与适用场景。",
    "",
    "## Architecture",
    "",
    "技术选型与独立部署说明。",
    "",
    "```ts",
    "export function answer(): number {",
    "  return 42;",
    "}",
    "```",
    "",
    "## Highlights",
    "",
    "- 关键实现与权衡",
    "- 学到的经验",
    "",
    "## Next steps",
    "",
    "- [ ] 后续迭代",
    "",
  );
  return lines.join("\n");
}

function buildNotes(title, f, date) {
  const lines = [
    "---",
    `title: "${title}"`,
    `summary: "${f.summary || "提炼核心结论与适用场景的摘要"}"`,
    `date: ${date}`,
    `category: "${f.category || "前端工程"}"`,
    `tags: [${(f.tags || "Astro")
      .split(",")
      .map((t) => `"${t.trim()}"`)
      .join(", ")}]`,
    `draft: ${f.draft ? "true" : "false"}`,
  ];
  if (f["reading-time"]) lines.push(`readingTime: ${Number(f["reading-time"])}`);
  lines.push(
    "---",
    "",
    "## Background",
    "",
    "为什么值得写、适用于什么场景。",
    "",
    "## Key idea",
    "",
    "核心结论。行内公式如 $E = mc^2$。",
    "",
    "$$",
    "f(x) = \\sum_{i=0}^{n} x_i",
    "$$",
    "",
    "## Example",
    "",
    "```ts",
    "const answer: number = 42;",
    "```",
    "",
    "## Takeaways",
    "",
    "- 要点一",
    "- 要点二",
    "",
  );
  return lines.join("\n");
}

function buildGallery(title, f, date) {
  const lines = [
    "---",
    `title: "${title}"`,
    `description: "${f.description || "简短的创作背景与构图思路"}"`,
    `date: ${date}`,
    `category: "${f.category || "摄影"}"`,
    `image: "${f.image || "https://images.example.com/placeholder.jpg"}"`,
  ];
  if (f.exif) {
    lines.push("exif:");
    lines.push(`  settings: "${f.exif}"`);
  }
  lines.push(
    `featured: ${f.featured ? "true" : "false"}`,
    `draft: ${f.draft ? "true" : "false"}`,
    "---",
    "",
  );
  return lines.join("\n");
}

async function main() {
  const { positionals, flags } = parseArgs(process.argv.slice(2));
  const [type, title] = positionals;
  if (!type || !TYPES[type] || !title) usage();

  const date = flags.date || todayISO();
  const fallback = `item-${date.replace(/-/g, "")}`;
  const slug = flags.slug ? slugify(flags.slug, fallback) : slugify(title, fallback);
  const { dir, ext } = TYPES[type];
  const target = path.join(ROOT, dir, `${slug}${ext}`);

  try {
    await access(target);
    console.error(`File already exists: ${path.relative(ROOT, target)}`);
    process.exit(1);
  } catch {
    // 文件不存在，继续创建
  }

  let content;
  if (type === "projects") content = buildProjects(title, flags, date);
  else if (type === "notes") content = buildNotes(title, flags, date);
  else content = buildGallery(title, flags, date);

  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content, "utf8");
  console.log(`Created ${path.relative(ROOT, target)}`);
  if (flags.draft) console.log("draft: true — 该条目不会出现在列表/首页/RSS/搜索中");
}

function todayISO() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
