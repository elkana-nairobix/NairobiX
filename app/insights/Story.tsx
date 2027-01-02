import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatInsightDate, type InsightArticle } from "@/lib/insights";
import s from "./journal.module.css";

export function Publication({ article }: { article: InsightArticle }) {
  return (
    <span className={s.meta}>
      <time dateTime={article.publishedDate}>
        {formatInsightDate(article.publishedDate)}
      </time>{" "}
      · {article.readTime}
    </span>
  );
}

export function Story({
  article,
  kind = "listing",
}: {
  article: InsightArticle;
  kind?: "lead" | "support" | "listing" | "related";
}) {
  const lead = kind === "lead";
  const compact = kind === "support" || kind === "related";
  return (
    <Link
      className={s.story}
      href={"/insights/" + article.slug}
      data-kind={kind}
    >
      <div className={s.frame}>
        <Image
          alt={article.heroImageAlt}
          src={article.heroImage}
          fill
          loading={lead ? "eager" : "lazy"}
          fetchPriority={lead ? "high" : undefined}
          sizes={
            lead
              ? "(min-width:1280px) 700px, (min-width:800px) 56vw, 100vw"
              : "(min-width:1280px) 400px, (min-width:1000px) 33vw, (min-width:680px) 47vw, 100vw"
          }
        />
      </div>
      <div className={s.caption}>
        <span className={s.label}>{article.category}</span>
        <h3>{article.title}</h3>
        {!compact && <p>{article.description}</p>}
        <div className={s.tail}>
          <Publication article={article} />
          <span>
            {!compact && "Read insight"} <ArrowUpRight size={20} aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function Compass() {
  return (
    <svg className={s.compass} viewBox="0 0 360 260" aria-hidden fill="none">
      <path
        stroke="currentColor"
        opacity=".28"
        d="M0 32H360M0 228H360M80 0V260M276 0V260M16 260L340 0M0 130H360"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d="M80 228L276 32H120M276 32V188"
          transform={`translate(${-i * 16} ${i * 6})`}
          stroke={i ? "currentColor" : "var(--color-primary)"}
          strokeWidth={i ? 1 : 13}
          opacity={1 - i * 0.17}
        />
      ))}
    </svg>
  );
}
