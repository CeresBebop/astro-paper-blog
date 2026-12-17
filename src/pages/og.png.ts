import type { APIRoute } from "astro";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";

// 动态 OG 关闭时，这里不再向 Google Fonts 请求字体，直接用仓库内的默认封面生成 PNG。
// 如需恢复 satori 动态标题图，把 config.features.dynamicOgImage 打开并恢复上游实现即可。
export const GET: APIRoute = async () => {
  const jpeg = await readFile(resolve(process.cwd(), "public/default-og.jpg"));
  const png = await sharp(jpeg).png().toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
