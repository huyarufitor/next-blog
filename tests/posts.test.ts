import { describe, expect, it } from "vitest";

import { getCoverDefinition } from "@/lib/covers";
import {
  formatPostDate,
  formatReadingTime,
  getAllPosts,
  getCategorySummaries,
  getPostsByCategory,
  getPostYear,
  parsePostFrontmatter,
} from "@/lib/posts";

describe("formatPostDate", () => {
  it("formats an ISO date as a Chinese date", () => {
    expect(formatPostDate("2026-07-11")).toBe("2026年7月11日");
  });

  it("preserves a calendar date regardless of the process timezone", () => {
    expect(formatPostDate("2026-01-01")).toBe("2026年1月1日");
  });
});

describe("getPostYear", () => {
  it("extracts the calendar year without timezone conversion", () => {
    expect(getPostYear("2026-01-01")).toBe("2026");
  });
});

describe("formatReadingTime", () => {
  it("keeps whole minutes unchanged", () => {
    expect(formatReadingTime(3)).toBe("约 3 分钟阅读");
  });

  it("rounds fractional minutes up", () => {
    expect(formatReadingTime(3.01)).toBe("约 4 分钟阅读");
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    "uses one minute as the minimum for %s",
    (minutes) => {
      expect(formatReadingTime(minutes)).toBe("约 1 分钟阅读");
    },
  );
});

describe("category queries", () => {
  it("returns all fixed categories with counts", async () => {
    const categories = await getCategorySummaries();

    expect(categories.map((category) => category.name)).toEqual([
      "技术实践",
      "工作手记",
      "音乐学习",
      "生活切片",
      "人生思考",
    ]);
    expect(
      categories.find((category) => category.slug === "technical-practice")
        ?.count,
    ).toBe((await getAllPosts()).filter((post) => post.category.name === "技术实践").length);
  });

  it("filters posts by category slug", async () => {
    const posts = await getPostsByCategory("technical-practice");

    const expected = (await getAllPosts()).filter((post) => post.category.name === "技术实践");
    expect(posts.map((post) => post.slug)).toEqual(expected.map((post) => post.slug));
    expect(posts).toContainEqual(expect.objectContaining({
      slug: "gpt-6-3-astra-project-maintenance",
      draft: false,
      unlisted: false,
    }));
    expect(posts.every((post) => post.category.slug === "technical-practice")).toBe(true);
  });
});

describe("post covers", () => {
  it("rejects frontmatter that omits the cover", () => {
    expect(() =>
      parsePostFrontmatter({
        title: "缺少封面的文章",
        date: "2026-08-02",
        summary: "用于验证封面必填约束。",
        category: "技术实践",
        tags: [],
      }),
    ).toThrow();
  });

  it("requires every post, including drafts, to define a site-local cover", async () => {
    const posts = await getAllPosts({
      includeDrafts: true,
      includeUnlisted: true,
    });

    expect(posts.length).toBeGreaterThan(0);
    expect(posts.every((post) => /^\/images\/posts\/.+\.png$/.test(post.cover))).toBe(
      true,
    );
    expect(
      posts.every((post) => getCoverDefinition(post.cover.split("/").at(-1) ?? "")),
    ).toBe(true);
  });
});

describe("unlisted post frontmatter", () => {
  const baseFrontmatter = {
    title: "仅通过链接访问的文章",
    date: "2026-10-08",
    summary: "用于验证不公开展示文章的元数据。",
    category: "生活切片" as const,
    tags: ["旅行"],
    cover: "/images/posts/unlisted-example.png",
  };

  it("defaults unlisted to false", () => {
    expect(parsePostFrontmatter(baseFrontmatter).unlisted).toBe(false);
  });

  it("preserves an explicit unlisted flag", () => {
    expect(
      parsePostFrontmatter({ ...baseFrontmatter, unlisted: true }).unlisted,
    ).toBe(true);
  });
});
