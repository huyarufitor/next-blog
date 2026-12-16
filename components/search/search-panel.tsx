"use client";

import { useMemo, useRef } from "react";
import Link from "next/link";

import { buildSearch } from "@/lib/search";
import type { SearchDocument } from "@/types/post";
import { useSearchState } from "./use-search-state";

type SearchPanelProps = {
  documents: SearchDocument[];
};

const contentTypes = [
  { value: "all", label: "全部" },
  { value: "post", label: "文章" },
  { value: "note", label: "笔记" },
] as const;

export function SearchPanel({ documents }: SearchPanelProps) {
  const { query, contentType, setQuery, setContentType, canClear, clear } =
    useSearchState();
  const inputRef = useRef<HTMLInputElement>(null);
  const keyword = query.trim();
  const { search, byId } = useMemo(
    () => ({
      search: buildSearch(documents),
      byId: new Map(documents.map((doc) => [doc.id, doc])),
    }),
    [documents],
  );

  const matches = useMemo(() => {
    if (!keyword) return documents;
    return search.search(keyword).flatMap(({ id }) => byId.get(id) ?? []);
  }, [keyword, documents, search, byId]);

  const filtered =
    contentType === "all"
      ? matches
      : matches.filter((doc) => doc.kind === contentType);
  const results = keyword ? filtered : filtered.slice(0, 6);
  const typeLabel = { all: "内容", post: "文章", note: "笔记" }[contentType];
  const unit = contentType === "all" ? "条" : "篇";

  return (
    <div className="space-y-6">
      <div className="surface-panel rounded-lg p-5">
        <input
          ref={inputRef}
          aria-label="搜索文章和笔记"
          className="w-full border-0 bg-transparent text-lg text-strong placeholder:text-muted"
          placeholder="按标题、摘要、标签或正文搜索"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <fieldset className="grid w-full grid-cols-3 gap-1 rounded-lg border border-border bg-subtle p-1 sm:w-auto">
          <legend className="sr-only">内容类型</legend>
          {contentTypes.map(({ value, label }) => (
            <label key={value} className="relative">
              <input
                type="radio"
                name="content-type"
                value={value}
                checked={contentType === value}
                onChange={() => setContentType(value)}
                className="peer absolute inset-0 size-full cursor-pointer opacity-0"
              />
              <span className="flex min-h-11 items-center justify-center rounded-md px-3 text-sm font-semibold text-muted peer-checked:bg-inverse peer-checked:text-inverse-text peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent sm:px-6">
                {label}
              </span>
            </label>
          ))}
        </fieldset>
        <div className="flex min-h-11 w-full items-center justify-between gap-3 sm:w-auto">
          <p role="status" aria-atomic="true" className="text-sm text-muted">
            {keyword ? "找到" : "当前显示"} {results.length} {unit}{typeLabel}
          </p>
          {canClear && (
            <button
              type="button"
              className="min-h-11 cursor-pointer rounded-md px-3 text-sm font-semibold text-strong hover:bg-subtle"
              onClick={() => {
                clear();
                inputRef.current?.focus();
              }}
            >
              清空条件
            </button>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {results.length > 0 ? (
          results.map((result) => (
            <article
              key={`${result.kind}:${result.slug}`}
              className="surface-panel rounded-lg p-6"
            >
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                <span>{result.formattedDate}</span>
                <span aria-hidden="true">/</span>
                {result.kind === "post" && result.categorySlug ? (
                  <Link href={`/categories/${result.categorySlug}`}>{result.category}</Link>
                ) : (
                  <span>{result.category}</span>
                )}
                <span aria-hidden="true">/</span>
                <span>{result.tags.join(", ")}</span>
              </div>
              <h2 className="mt-3 text-2xl font-semibold text-strong">
                <Link href={result.url}>{result.title}</Link>
              </h2>
              <p className="mt-3 text-base leading-7 text-muted">
                {result.summary}
              </p>
            </article>
          ))
        ) : (
          <div className="rounded-lg border border-dashed border-border p-6 text-sm text-muted">
            {keyword
              ? `没有找到匹配的${typeLabel}，试试其他关键词或内容类型。`
              : `暂无${typeLabel}，欢迎过段时间再来看看。`}
          </div>
        )}
      </div>
    </div>
  );
}
