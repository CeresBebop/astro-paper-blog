import { getRelativeLocaleUrl } from "astro:i18n";
import config from "@/config";

export type Channel = "notes" | "projects" | "gallery";

/** 与 AstroPaper 的 getPostSlug 一致：保留子目录层级，取文件名作为最后一段。 */
export function getEntrySlug(id: string, _filePath?: string): string {
  // glob loader 的 id 已经包含相对内容集合根目录的路径；旧版 filePath 逻辑会
  // 把 `src/content/notes/` 前缀误拼进路由，这里统一用 id 并剥离可能的绝对路径前缀。
  const normalized = id
    .replace(/\\/g, "/")
    .replace(/^.*?src\/content\/[^/]+\//, "")
    .replace(/^\/+|\/+$/g, "");
  return normalized || id;
}

/** 站内可导航 URL，自动带上 import.meta.env.BASE_URL（getRelativeLocaleUrl）。 */
export function getEntryUrl(
  channel: Channel,
  id: string,
  filePath: string | undefined,
  locale: string | undefined = config.site.lang
): string {
  return getRelativeLocaleUrl(locale, `${channel}/${getEntrySlug(id, filePath)}`);
}

/** 列表页 URL。 */
export function getChannelUrl(
  channel: Channel | "tags",
  locale: string | undefined = config.site.lang
): string {
  return getRelativeLocaleUrl(locale, channel);
}
