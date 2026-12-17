import { expect, it } from "vitest";

import { getCoverDefinition } from "@/lib/covers";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

const slugs = [
  "ruoyi-00-overview",
  "ruoyi-01-architecture",
  "ruoyi-02-dynamic-routes",
  "ruoyi-03-token-refresh",
  "ruoyi-04-rbac",
  "ruoyi-05-button-authorization",
  "ruoyi-06-tenant",
  "ruoyi-07-data-permission",
  "ruoyi-08-create-user",
  "ruoyi-09-codegen",
  "ruoyi-10-workflow",
];

it("lists the ruoyi series with a matching cover and working chapter navigation", async () => {
  const published = await getAllPosts();
  expect(published.map((post) => post.slug)).toEqual(expect.arrayContaining(slugs));

  for (const [index, slug] of slugs.entries()) {
    const post = await getPostBySlug(slug);
    expect(post).toBeTruthy();
    if (!post) throw new Error(`Missing article: ${slug}`);
    expect(post.tags.map((tag) => tag.slug)).toContain("ruoyi");
    expect(post.cover).toBe(`/images/posts/${slug}.png`);
    expect(getCoverDefinition(`${slug}.png`)?.title).toBe(post.title);
    expect(post.content).not.toContain("/notes/ruoyi");
    const links = [...post.content.matchAll(/\]\(\/posts\/(ruoyi-[\w-]+)\)/g)].map((m) => m[1]);
    if (index === 0) {
      expect([...new Set(links)]).toEqual(slugs.slice(1));
    } else {
      const adjacent = [slugs[0], slugs[index - 1], slugs[index + 1]].filter(Boolean);
      expect(new Set(links)).toEqual(new Set(adjacent));
    }
  }
});
