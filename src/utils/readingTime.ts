/**
 * 按正文中英文字数估算阅读时长（分钟）。
 * 中文按 300 字/分钟，英文/数字按 220 词/分钟，最少 1 分钟。
 */
export function estimateReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const cjk = (body.match(/[\u3400-\u4dbf\u4e00-\u9fff]/g) ?? []).length;
  const plain = body.replace(/[\u3400-\u4dbf\u4e00-\u9fff]/g, " ");
  const latin = (plain.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) ?? []).length;
  return Math.max(1, Math.round(cjk / 300 + latin / 220));
}
