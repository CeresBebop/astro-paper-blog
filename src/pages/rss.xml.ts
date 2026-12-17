import { getCollection } from "astro:content";
import rss, { type RSSFeedItem } from "@astrojs/rss";
import type { APIContext } from "astro";
import { getEntryDate, noteUrl, projectUrl } from "@/utils/content";
import config from "@/config";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, char => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[char];
  });

export async function GET(context: APIContext) {
  const notes = await getCollection("notes", ({ data }) => !data.draft);
  const projects = await getCollection("projects", ({ data }) => !data.draft);

  const noteItems: RSSFeedItem[] = notes.map(note => {
    const { title, summary, tags, category } = note.data;
    const date = getEntryDate(note);
    const description = [
      `<p>${escapeHtml(summary)}</p>`,
      category ? `<p>分类：${escapeHtml(category)}</p>` : "",
      tags.length ? `<p>标签：${tags.map(escapeHtml).join(", ")}</p>` : "",
    ].join("");
    return {
      title,
      link: noteUrl(note),
      description,
      pubDate: date,
      categories: [category, ...tags].filter(Boolean) as string[],
    };
  });

  const projectItems: RSSFeedItem[] = projects.map(project => {
    const { title, summary, tags, demoUrl, repoUrl } = project.data;
    const date = getEntryDate(project);
    const safe = (url: string) => escapeHtml(url);
    const links = [
      repoUrl ? `<p><a href="${safe(repoUrl)}">源码</a></p>` : "",
      demoUrl ? `<p><a href="${safe(demoUrl)}">在线 Demo</a></p>` : "",
    ].join("");
    return {
      title: `[作品] ${title}`,
      link: projectUrl(project),
      description: `<p>${escapeHtml(summary)}</p>${links}`,
      pubDate: date,
      categories: tags,
    };
  });

  const items = [...noteItems, ...projectItems].sort(
    (a, b) => (b.pubDate?.getTime() ?? 0) - (a.pubDate?.getTime() ?? 0)
  );

  return rss({
    title: `${config.site.title} — 笔记与作品`,
    description: config.site.description,
    site: context.site ?? config.site.url,
    items,
    trailingSlash: false,
  });
}
