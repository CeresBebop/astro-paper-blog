import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { SITE } from "@/consts";
import { withBase } from "@/lib/url";

export async function GET(context: APIContext) {
  const site = context.site ?? new URL(context.url.origin);

  const notes = (
    await getCollection("notes", ({ data }) => !data.draft)
  ).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const projects = (
    await getCollection("projects", ({ data }) => !data.draft)
  ).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const items = [
    ...notes.map((entry) => ({
      title: entry.data.title,
      description: entry.data.summary,
      pubDate: entry.data.date,
      link: new URL(withBase(`/notes/${entry.slug}/`), site).href,
    })),
    ...projects.map((entry) => ({
      title: entry.data.title,
      description: entry.data.summary,
      pubDate: entry.data.date,
      link: new URL(withBase(`/projects/${entry.slug}/`), site).href,
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: `${SITE.TITLE} — Notes & Projects`,
    description: SITE.DESCRIPTION,
    site: site.href,
    items,
  });
}
