import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

/**
 * Normalize a GitHub Pages base path.
 * Examples: "/repo/" -> "/repo/", "/repo" -> "/repo/", "" -> "/".
 */
function normalizeBase(value) {
  const raw = (value || "/").trim();
  if (!raw || raw === "/") return "/";
  return `/${raw.replace(/^\/+|\/+$/g, "")}/`;
}

// TODO: 部署到 GitHub Pages 时，可在仓库 Settings → Pages 里查看站点地址。
// 也可以在 CI 中通过环境变量覆盖：
//   SITE_URL=https://<user>.github.io
//   BASE_PATH=/<repo>/        （用户主页仓库 <user>.github.io 时保持 "/"）
const site = process.env.SITE_URL || "https://your-username.github.io";
const base = normalizeBase(process.env.BASE_PATH);

// https://astro.build/config
export default defineConfig({
  site,
  base,
  integrations: [mdx(), sitemap(), tailwind({ applyBaseStyles: false })],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      wrap: false,
    },
  },
});
