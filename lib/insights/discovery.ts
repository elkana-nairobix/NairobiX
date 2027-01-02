import type { InsightArticle } from "./types";

export type SearchEntry = Pick<
  InsightArticle,
  "title" | "category" | "description" | "dek" | "tags"
>;

export function matches(entry: SearchEntry, topic: string, query: string) {
  if (topic && entry.category !== topic) return false;
  const terms = query.trim().toLowerCase().split(/\s+/);
  const haystack = [
    entry.title,
    entry.category,
    entry.description,
    entry.dek,
    ...(entry.tags ?? []),
  ]
    .join(" ")
    .toLowerCase();
  return terms.every((term) => haystack.includes(term));
}
