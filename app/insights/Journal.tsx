"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Search, X } from "lucide-react";
import { INSIGHT_TOPICS } from "@/lib/insights/types";
import { matches, type SearchEntry } from "@/lib/insights/discovery";
import s from "./journal.module.css";

type Entry = SearchEntry & { slug: string; story: ReactNode };
const empty = { topic: "", query: "" };

export function Journal({ entries }: { entries: Entry[] }) {
  const [{ topic, query }, setFilters] = useState(empty);
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(location.search);
      setFilters({
        topic: INSIGHT_TOPICS.find((t) => t === params.get("topic")) ?? "",
        query: params.get("q") ?? "",
      });
    }
    restore();
    addEventListener("popstate", restore);
    return () => removeEventListener("popstate", restore);
  }, []);

  function update(next: typeof empty, replace = false) {
    setFilters(next);
    const url = new URL(location.href);
    for (const [key, value] of [
      ["topic", next.topic],
      ["q", next.query],
    ]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    url.hash = "journal";
    if (replace) history.replaceState(null, "", url);
    else history.pushState(null, "", url);
  }
  const results = entries.filter((entry) => matches(entry, topic, query));
  return (
    <>
      <div className={s.journalHead}>
        <div>
          <p className={s.label}>The journal</p>
          <h2>Explore insights.</h2>
          <p>
            Different perspectives on the things that move businesses forward.
          </p>
        </div>
        <div className={s.search} role="search">
          <Search size={21} aria-hidden />
          <input
            type="search"
            ref={search}
            placeholder="Search insights"
            aria-label="Search insights"
            value={query}
            onChange={(e) => update({ topic, query: e.target.value }, !!query)}
          />
          {query && (
            <button
              aria-label="Clear search"
              onClick={() => {
                update({ topic, query: "" });
                search.current?.focus();
              }}
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>
      <div className={s.topics} role="group" aria-label="Filter by topic">
        {["", ...INSIGHT_TOPICS].map((value) => (
          <button
            key={value}
            aria-pressed={value === topic}
            onClick={() => {
              if (value !== topic) update({ topic: value, query });
            }}
          >
            {value || "All insights"}
          </button>
        ))}
      </div>
      <div className="sr-only" role="status">
        {results.length} matching{" "}
        {results.length === 1 ? "insight" : "insights"}
      </div>
      {results.length ? (
        <div className={s.grid}>
          {results.map(({ slug, story }) => (
            <article key={slug}>{story}</article>
          ))}
        </div>
      ) : (
        <div className={s.empty}>
          <h3>No matching insights</h3>
          <p>Try a different search or topic.</p>
          <button
            onClick={() => {
              update(empty);
              search.current?.focus();
            }}
          >
            Clear filters <X size={18} />
          </button>
        </div>
      )}
    </>
  );
}
