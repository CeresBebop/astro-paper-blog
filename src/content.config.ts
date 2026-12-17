import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

export const NOTES_PATH = "src/content/notes";
export const PROJECTS_PATH = "src/content/projects";
export const GALLERY_PATH = "src/content/gallery";

// 日期同时兼容 AstroPaper 原生 `pubDatetime` 与规范里的 `date` 别名。
// 新内容统一写 `date: YYYY-MM-DD`；读取时用 getEntryDate() 归一化。
const dateField = z.date().optional();
const isoDate = z.union([z.date(), z.string()]).transform(value =>
  value instanceof Date ? value : new Date(value)
);

const notes = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${NOTES_PATH}` }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: isoDate.optional(),
      pubDatetime: dateField,
      modDatetime: dateField.nullable(),
      category: z.string().default("技术笔记"),
      tags: z.array(z.string()).default(["others"]),
      draft: z.boolean().default(false),
      readingTime: z.number().positive().optional(),
      featured: z.boolean().default(false),
      ogImage: image().or(z.string()).optional(),
      hideToc: z.boolean().default(false),
      timezone: z.string().optional().transform(tz => tz || undefined),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${PROJECTS_PATH}` }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: isoDate.optional(),
      pubDatetime: dateField,
      modDatetime: dateField.nullable(),
      tags: z.array(z.string()).default(["Other"]),
      draft: z.boolean().default(false),
      demoUrl: z.url().optional(),
      repoUrl: z.url().optional(),
      featured: z.boolean().default(false),
      cover: image().or(z.string()).optional(),
      ogImage: image().or(z.string()).optional(),
      canonicalURL: z.string().optional(),
      timezone: z.string().optional().transform(tz => tz || undefined),
    }),
});

const gallery = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${GALLERY_PATH}` }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: isoDate.optional(),
      pubDatetime: dateField,
      image: image().or(z.url()),
      category: z.string().default("摄影"),
      exif: z.string().optional(),
      draft: z.boolean().default(false),
      featured: z.boolean().default(false),
      timezone: z.string().optional().transform(tz => tz || undefined),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const collections = { notes, projects, gallery, pages };

// 让 config 在内容集合模块中被实际引用，避免某些 noUnusedLocals 配置报错。
export const SITE_AUTHOR = config.site.author;
