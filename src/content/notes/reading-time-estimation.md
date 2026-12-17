---
title: "中英混排文章的阅读时长估算"
summary: "用一个很小的工具函数估算阅读分钟数，并允许在 frontmatter 中手动覆盖。"
date: 2026-12-02
tags: ["TypeScript", "Content", "Algorithm"]
category: "Notes"
draft: false
---

## 目标

列表页和详情页需要显示一致的阅读时长。最省事的做法是只在 frontmatter
里手写，但那样很容易忘记更新；完全自动估算又会低估代码块和公式的阅读
成本。这里采用一个折中方案：自动估算，同时保留 `readingTime` 覆盖字段。

## 公式

对中英混排文本，按汉字每分钟 300 字、英文单词每分钟 200 词估算：

$$
T_{\text{read}} =
\max\left(
1,\ \left\lceil
\frac{C_{\text{CJK}}}{300} + \frac{W_{\text{EN}}}{200}
\right\rceil
\right)
$$

其中 $C_{\text{CJK}}$ 是中日韩统一表意文字的数量，$W_{\text{EN}}$ 是英文
单词数量。代码块和公式会先被剥离，避免符号被误计为单词。

## 实现

```ts
export function estimateReadingTime(text: string, override?: number) {
  if (typeof override === "number" && override > 0) return override;

  const plain = text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ");
  const cjk = (plain.match(/[\u3400-\u9fff]/g) ?? []).length;
  const words = (plain.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) ?? [])
    .length;

  return Math.max(1, Math.ceil(cjk / 300 + words / 200));
}
```

## 取舍

这个估算不区分段落、代码和图片，也不考虑读者的背景知识。它足够稳定、
足够快，而且对作者透明：如果某篇文章确实需要更长的阅读时间，直接在
frontmatter 里写 `readingTime: 12` 即可。
