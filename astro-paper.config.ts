import { defineAstroPaperConfig } from "./src/types/config";

// ─────────────────────────────────────────────────────────────────────────────
// 站点全局配置：部署前请把所有 "YOUR_..." / "https://USERNAME..." 占位符替换掉。
// 子路径部署：本文件的 url 写完整站点根地址；真正的 base 由 astro.config.ts
//   中的 process.env.BASE_PATH（GitHub Actions 里叫 BASE_PATH）控制。
// ─────────────────────────────────────────────────────────────────────────────
export default defineAstroPaperConfig({
  site: {
    url: "https://USERNAME.github.io/astro-paper-blog/", // [修改点] 站点完整 URL
    title: "YOUR NAME · Portfolio", // [修改点] 站点标题 / 页脚 / OG
    description: "个人主页、编程作品、技术笔记与视觉画廊。", // [修改点] SEO 描述
    author: "YOUR NAME", // [修改点] 作者名
    profile: "https://github.com/USERNAME", // [修改点] 作者主页
    ogImage: "default-og.jpg",
    lang: "zh",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: false, // 使用 public/default-og.jpg，构建更快
    showArchives: false, // 四频道结构不需要 archives
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  // [修改点] 社交图标：name 必须对应 src/assets/icons/socials/ 下的 svg 文件名
  socials: [
    { name: "github", url: "https://github.com/USERNAME", linkTitle: "GitHub" },
    { name: "x", url: "https://x.com/USERNAME", linkTitle: "X" },
    { name: "mail", url: "mailto:you@example.com", linkTitle: "邮箱" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
