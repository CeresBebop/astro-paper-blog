import { defineCollection, z } from "astro:content";

const work = defineCollection({
  type: "content",
  schema: z.object({
    company: z.string(),
    role: z.string(),
    dateStart: z.string(),
    dateEnd: z.string().optional(),
  }),
});

const notes = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    category: z.string().default("General"),
    draft: z.boolean().default(false),
    // 可选覆盖：不填时由 estimateReadingTime 按正文自动估算
    readingTime: z.number().positive().optional(),
  }),
});

const projects = defineCollection({
  type: "content",
  // cover 可选：本地图片走 image() 优化，外部图床使用 HTTPS 直链
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      demoUrl: z.string().url().optional(),
      repoUrl: z.string().url().optional(),
      featured: z.boolean().default(false),
      cover: z.union([image(), z.string().url()]).optional(),
    }),
});

const gallery = defineCollection({
  type: "content",
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      // 本地相对路径走 astro:assets 自动优化；外部图床使用 HTTPS 直链
      image: z.union([image(), z.string().url()]),
      category: z.string().default("Photography"),
      // EXIF：兼容结构化对象与纯字符串两种写法
      exif: z
        .union([
          z.string(),
          z.object({
            camera: z.string().optional(),
            lens: z.string().optional(),
            tool: z.string().optional(),
            settings: z.string().optional(),
          }),
        ])
        .optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { work, notes, projects, gallery };
