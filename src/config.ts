import type { Site, Links, Socials, Features, Page } from "@/types";

// ============================================================
// 站点全局配置 —— 在这里替换为你自己的资料（TODO 标注处）
// 说明：src/consts.ts 仅做 re-export，全部组件均可通过 @/config 或 @/consts 引用。
// ============================================================
export const SITE: Site = {
  TITLE: "Your Name", // TODO: 浏览器标签 / 站点名
  DESCRIPTION:
    "A minimal portfolio and technical notebook built with AstroPaper.", // TODO: SEO 描述
  AUTHOR: "Your Name", // TODO: 你的名字
  ROLE: "Full-Stack Developer & UI Designer", // TODO: 职业头衔
  TAGLINE: "I design and build fast, minimal web experiences.", // TODO: 一句话定位
  EMAIL: "you@example.com", // TODO: 邮箱
  GITHUB: "https://github.com/your-username", // TODO: GitHub 主页（替换为 https://github.com/CeresBebop）
};

export const HOME: Page = {
  TITLE: "Home",
  DESCRIPTION: SITE.DESCRIPTION,
};

export const PROJECTS: Page = {
  TITLE: "Projects",
  DESCRIPTION: "Selected engineering work, experiments, and open-source projects.",
};

export const NOTES: Page = {
  TITLE: "Notes",
  DESCRIPTION: "Long-form technical notes on frontend, static sites, and developer tooling.",
};

export const GALLERY: Page = {
  TITLE: "Gallery",
  DESCRIPTION: "Photography, UI studies, and visual experiments.",
};

export const SEARCH: Page = {
  TITLE: "Search",
  DESCRIPTION: "Search across notes and projects.",
};

// 顶栏导航：四个核心频道（移动端走 Drawer，保持紧凑不换行）
export const LINKS: Links = [
  { TEXT: "Home", HREF: "/" },
  { TEXT: "Projects", HREF: "/projects/" },
  { TEXT: "Notes", HREF: "/notes/" },
  { TEXT: "Gallery", HREF: "/gallery/" },
];

export const SOCIALS: Socials = [
  {
    NAME: "Email",
    ICON: "email",
    TEXT: "Email",
    HREF: `mailto:${SITE.EMAIL}`,
  },
  {
    NAME: "GitHub",
    ICON: "github",
    TEXT: "GitHub",
    HREF: SITE.GITHUB,
  },
  {
    NAME: "LinkedIn",
    ICON: "linkedin",
    TEXT: "LinkedIn",
    HREF: "https://www.linkedin.com/in/your-username/", // TODO
  },
  {
    NAME: "X",
    ICON: "twitter-x",
    TEXT: "X",
    HREF: "https://x.com/your-username", // TODO
  },
];

// 首页可选区块开关
export const FEATURES: Features = {
  SHOW_EXPERIENCE: true,
  SHOW_STACK: false,
  SHOW_CONTACT: true,
};
