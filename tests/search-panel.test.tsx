// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SearchPanel } from "@/components/search/search-panel";
import type { SearchDocument } from "@/types/post";

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/search");
});

function entry(kind: SearchDocument["kind"], index: number): SearchDocument {
  const slug = `${kind}-${index}`;
  return {
    id: slug,
    kind,
    slug,
    url: kind === "post" ? `/posts/${slug}` : `/notes/study/${slug}`,
    title: slug,
    summary: "摘要",
    date: "2026-01-01",
    formattedDate: "2026 年 1 月 1 日",
    category: "技术",
    tags: ["前端"],
    text: index === 0 ? "浏览器缓存" : "其他内容",
  };
}

const posts = Array.from({ length: 7 }, (_, i) => entry("post", i));
const notes = Array.from({ length: 7 }, (_, i) => entry("note", i));
const documents = [...posts, ...notes];

function resultUrls() {
  return screen.queryAllByRole("link").map((link) => link.getAttribute("href"));
}

function selectType(name: string) {
  fireEvent.click(screen.getByRole("radio", { name }));
}

describe("搜索内容类型筛选", () => {
  it("默认选中全部，空白查询先按类型筛选再取前六条", () => {
    render(<SearchPanel documents={documents} />);
    expect(screen.getByRole("radio", { name: "全部", checked: true })).toBeTruthy();
    expect(resultUrls()).toEqual(documents.slice(0, 6).map((doc) => doc.url));

    selectType("笔记");
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "   " } });
    expect(resultUrls()).toEqual(notes.slice(0, 6).map((doc) => doc.url));
    selectType("文章");
    expect(resultUrls()).toEqual(posts.slice(0, 6).map((doc) => doc.url));
  });

  it("按正文搜索后切换类型保留输入和链接，清空输入保留所选类型", () => {
    render(<SearchPanel documents={documents} />);
    const input = screen.getByRole<HTMLInputElement>("textbox");
    fireEvent.change(input, { target: { value: "缓存" } });
    const matches = resultUrls();
    expect(matches).toHaveLength(2);
    selectType("文章");
    expect(resultUrls()).toEqual([posts[0].url]);
    selectType("笔记");
    expect(input.value).toBe("缓存");
    expect(resultUrls()).toEqual([notes[0].url]);
    selectType("全部");
    expect(resultUrls()).toEqual(matches);

    selectType("笔记");
    fireEvent.change(input, { target: { value: "" } });
    expect(resultUrls()).toEqual(notes.slice(0, 6).map((doc) => doc.url));
  });

  it("有关键词时显示超过六条的标签匹配结果", () => {
    render(<SearchPanel documents={documents} />);
    selectType("文章");
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "前端" } });
    expect(resultUrls()).toHaveLength(7);
    expect(screen.getByRole("status").textContent).toContain("7 篇文章");
  });

  it("区分类型下暂无内容和关键词无匹配，切换类型后可以恢复结果", () => {
    render(<SearchPanel documents={posts} />);
    selectType("笔记");
    expect(screen.getByText(/暂无笔记/)).toBeTruthy();
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "缓存" } });
    expect(resultUrls()).toEqual([]);
    expect(screen.getByText(/没有找到匹配的笔记/)).toBeTruthy();
    selectType("全部");
    expect(resultUrls()).toEqual([posts[0].url]);
  });
});

function navigateHistory(direction: "back" | "forward") {
  return act(async () => {
    const navigated = new Promise<void>((resolve) => {
      window.addEventListener("popstate", () => resolve(), { once: true });
    });
    window.history[direction]();
    await navigated;
  });
}

describe("搜索地址和历史记录", () => {
  it("从分享地址恢复中文关键词、类型和结果，重复参数取首值", () => {
    window.history.replaceState(null, "", "/search?q=缓存&q=其他&type=note&type=post");
    render(<SearchPanel documents={documents} />);
    expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("缓存");
    expect(screen.getByRole("radio", { name: "笔记", checked: true })).toBeTruthy();
    expect(resultUrls()).toEqual([notes[0].url]);
  });

  it.each(["?q=&type=", "?q=++&type=invalid", "?type=all"])(
    "空值或无效类型 %s 使用默认状态",
    (search) => {
      window.history.replaceState(null, "", `/search${search}`);
      render(<SearchPanel documents={documents} />);
      expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("");
      expect(screen.getByRole("radio", { name: "全部", checked: true })).toBeTruthy();
      expect(resultUrls()).toHaveLength(6);
    },
  );

  it("无效类型不影响有效关键词，连续输入特殊字符只替换当前记录", () => {
    window.history.replaceState(null, "", "/search?q=缓存&type=unknown&ref=a&ref=b#here");
    const initialLength = window.history.length;
    const { unmount } = render(<SearchPanel documents={documents} />);
    expect(resultUrls()).toHaveLength(2);
    const input = screen.getByRole("textbox");
    const query = "中文 C++ & #=% ?/";
    fireEvent.change(input, { target: { value: "中文 " } });
    fireEvent.change(input, { target: { value: query } });
    const url = new URL(window.location.href);
    expect(url.searchParams.get("q")).toBe(query);
    expect(url.searchParams.get("type")).toBe("all");
    expect(url.searchParams.getAll("ref")).toEqual(["a", "b"]);
    expect(url.hash).toBe("#here");
    expect(window.history.length).toBe(initialLength);
    unmount();
    render(<SearchPanel documents={documents} />);
    expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe(query);
  });

  it("切换类型后可前进后退，各条记录分别恢复关键词和结果", async () => {
    window.history.replaceState(null, "", "/search?q=缓存&type=post");
    render(<SearchPanel documents={documents} />);
    const input = screen.getByRole<HTMLInputElement>("textbox");
    selectType("笔记");
    expect(new URLSearchParams(window.location.search).get("type")).toBe("note");
    expect(input.value).toBe("缓存");
    fireEvent.change(input, { target: { value: "前端" } });
    await navigateHistory("back");
    expect(input.value).toBe("缓存");
    expect(resultUrls()).toEqual([posts[0].url]);
    await navigateHistory("forward");
    expect(input.value).toBe("前端");
    expect(resultUrls().sort()).toEqual(notes.map((doc) => doc.url).sort());
  });

  it("删除关键词保留类型，清空全部条件只移除搜索参数并聚焦输入框", () => {
    window.history.replaceState(null, "", "/search?from=home&q=缓存&type=note#here");
    render(<SearchPanel documents={documents} />);
    const input = screen.getByRole<HTMLInputElement>("textbox");
    fireEvent.change(input, { target: { value: "" } });
    expect(window.location.search).toBe("?from=home&type=note");
    fireEvent.change(input, { target: { value: "缓存" } });
    fireEvent.click(screen.getByRole("button", { name: /清空/ }));
    expect(window.location.search).toBe("?from=home");
    expect(window.location.hash).toBe("#here");
    expect(document.activeElement).toBe(input);
    expect(input.value).toBe("");
    expect(screen.getByRole("radio", { name: "全部", checked: true })).toBeTruthy();
    expect(resultUrls()).toEqual(documents.slice(0, 6).map((doc) => doc.url));
  });
});
