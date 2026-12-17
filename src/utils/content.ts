import { getCollection, type CollectionEntry } from "astro:content";
import { getEntryUrl } from "./getEntryPaths";
import { estimateReadingTime } from "./readingTime";
import config from "@/config";

export type NoteEntry = CollectionEntry<"notes">;
export type ProjectEntry = CollectionEntry<"projects">;
export type GalleryEntry = CollectionEntry<"gallery">;

/** 兼容 `date` 与原生 `pubDatetime` 两种 frontmatter 字段名。 */
export function getEntryDate(entry: {
  data: { date?: Date; pubDatetime?: Date; modDatetime?: Date | null };
}): Date {
  return entry.data.date ?? entry.data.pubDatetime ?? new Date(0);
}

export function getEntryModified(entry: {
  data: { modDatetime?: Date | null };
}): Date | undefined {
  return entry.data.modDatetime ?? undefined;
}

export function formatDate(date: Date): string {
  const tz = config.site.timezone || "UTC";
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: tz,
  }).format(date);
}

export function noteReadingTime(entry: NoteEntry): number {
  return entry.data.readingTime ?? estimateReadingTime(entry.body);
}

export function noteUrl(entry: NoteEntry): string {
  return getEntryUrl("notes", entry.id, entry.filePath);
}

export function projectUrl(entry: ProjectEntry): string {
  return getEntryUrl("projects", entry.id, entry.filePath);
}

export function galleryImageUrl(entry: GalleryEntry): string {
  const image = entry.data.image;
  if (typeof image === "string") return image;
  return image.src;
}

export async function getPublishedNotes(): Promise<NoteEntry[]> {
  const entries = await getCollection("notes", ({ data }) => !data.draft);
  return entries.sort((a, b) => getEntryDate(b).getTime() - getEntryDate(a).getTime());
}

export async function getPublishedProjects(): Promise<ProjectEntry[]> {
  const entries = await getCollection("projects", ({ data }) => !data.draft);
  return entries.sort((a, b) => getEntryDate(b).getTime() - getEntryDate(a).getTime());
}

export async function getPublishedGallery(): Promise<GalleryEntry[]> {
  const entries = await getCollection("gallery", ({ data }) => !data.draft);
  return entries.sort((a, b) => getEntryDate(b).getTime() - getEntryDate(a).getTime());
}

/** 所有标签 → 对应笔记数，按数量降序。 */
export async function getNoteTagCounts(): Promise<{ tag: string; count: number }[]> {
  const notes = await getPublishedNotes();
  const counts = new Map<string, number>();
  for (const note of notes) {
    for (const tag of note.data.tags) {
      const key = tag.trim();
      if (key) counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
