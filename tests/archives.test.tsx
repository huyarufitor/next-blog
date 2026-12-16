// @vitest-environment jsdom

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import ArchivesPage from "@/app/archives/page";
import { getArchiveGroups } from "@/lib/posts";
import type { PostSummary } from "@/types/post";

vi.mock("@/lib/posts", () => ({ getArchiveGroups: vi.fn() }));

function post(slug: string, date: string): PostSummary {
  return {
    slug,
    title: slug,
    date,
    formattedDate: date,
    summary: "测试摘要",
    category: { name: "测试", slug: "test", description: "" },
    tags: [],
    draft: false,
    unlisted: false,
    cover: "",
    readingTime: "1 分钟",
  };
}

async function renderArchives() {
  const markup = renderToStaticMarkup(await ArchivesPage());
  return new DOMParser().parseFromString(markup, "text/html");
}

describe("归档页面", () => {
  it("在页头和年份标题展示文章数，保留原有顺序和链接", async () => {
    vi.mocked(getArchiveGroups).mockResolvedValueOnce([
      { year: "2026", posts: [post("z", "2026-03-01"), post("a", "2026-01-01")] },
      { year: "2025", posts: [post("b", "2025-12-31")] },
    ]);

    const page = await renderArchives();
    expect(page.querySelector("header")?.textContent).toContain("共 3 篇文章");
    expect(Array.from(page.querySelectorAll("h2"), (h) => h.textContent)).toEqual([
      expect.stringMatching(/2026\s*2 篇/),
      expect.stringMatching(/2025\s*1 篇/),
    ]);
    expect(Array.from(page.querySelectorAll("article a"), (a) => a.getAttribute("href")))
      .toEqual(["/posts/z", "/posts/a", "/posts/b"]);
  });

  it("空归档显示零篇和提示，不渲染年份或文章", async () => {
    vi.mocked(getArchiveGroups).mockResolvedValueOnce([]);

    const page = await renderArchives();
    expect(page.querySelector("header")?.textContent).toContain("共 0 篇文章");
    expect(page.body.textContent).toContain("还没有文章");
    expect(page.querySelector("h2, article")).toBeNull();
  });
});
