"use client";

import { useSyncExternalStore } from "react";

import type { SearchDocument } from "@/types/post";

type ContentType = "all" | SearchDocument["kind"];

const searchChange = "search:change";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(searchChange, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(searchChange, onChange);
  };
}

function writeSearch(query: string, type: ContentType, mode: "replace" | "push") {
  const url = new URL(window.location.href);
  const params = url.searchParams;
  const hasQuery = query.trim().length > 0;

  if (hasQuery) params.set("q", query);
  else params.delete("q");

  if (hasQuery || type !== "all") params.set("type", type);
  else params.delete("type");

  if (url.href === window.location.href) return;
  if (mode === "replace") window.history.replaceState(null, "", url);
  else window.history.pushState(null, "", url);

  // 主动写入历史不会触发 popstate。
  window.dispatchEvent(new Event(searchChange));
}

export function useSearchState() {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  const params = new URLSearchParams(search);
  const rawQuery = params.get("q") ?? "";
  const query = rawQuery.trim() ? rawQuery : "";
  const type = params.get("type");
  const contentType: ContentType = type === "post" || type === "note" ? type : "all";

  return {
    query,
    contentType,
    canClear: params.has("q") || params.has("type"),
    setQuery: (value: string) => writeSearch(value, contentType, "replace"),
    setContentType: (value: ContentType) => writeSearch(query, value, "push"),
    clear: () => writeSearch("", "all", "push"),
  };
}
