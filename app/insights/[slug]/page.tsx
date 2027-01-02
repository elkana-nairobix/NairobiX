import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArticleBody } from "@/components/insights/ArticleBody";
import { OnThisPage } from "@/components/insights/OnThisPage";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, SITE_URL, SITE_NAME } from "@/lib/seo";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/structured-data";
import {
  INSIGHTS,
  getInsight,
  selectArticles,
  formatInsightDate,
} from "@/lib/insights";
import { choices } from "@/lib/engagement";
import { engagement } from "@/lib/navigation";
import { Publication, Story } from "../Story";
import { Share } from "../Share";
import s from "../journal.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return INSIGHTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) notFound();
  const metadata = pageMetadata({
    title: article.seoTitle ?? article.title,
    description: article.description,
    path: "/insights/" + slug,
  });
  const images = [
    { url: SITE_URL + article.heroImage, alt: article.heroImageAlt },
  ];
  return {
    ...metadata,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    openGraph: {
      ...metadata.openGraph,
      images,
      type: "article",
      publishedTime: article.publishedDate,
      modifiedTime: article.modifiedDate,
      section: article.category,
    },
    twitter: { ...metadata.twitter, card: "summary_large_image", images },
  };
}

export default async function InsightArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) notFound();
  const path = "/insights/" + slug;
  const {
    title,
    description,
    heroImage,
    heroImageAlt,
    publishedDate,
    modifiedDate,
    sections,
    relatedSolutionIds,
  } = article;
  const solutions = [...new Set(relatedSolutionIds)]
    .map((id) => choices.find((c) => c.id === id))
    .filter((item) => item !== undefined);
  const related = selectArticles(article.related, slug);
  const toc = sections.map(({ id, heading }) => ({ id, heading }));
  if (article.takeaways.length)
    toc.push({ id: "key-takeaways", heading: "Key takeaways" });
  if (article.sources.length) toc.push({ id: "sources", heading: "Sources" });
  const showContents = article.wordCount >= 900 && sections.length >= 4;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: title, path },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          title,
          description,
          path,
          datePublished: publishedDate,
          dateModified: modifiedDate,
          image: heroImage,
        })}
      />
      <SiteHeader />
      <main id="main-content" className={s.page}>
        <article className={s.paper}>
          <Container>
            <header className={s.articleHead}>
              <div>
                <Link href="/insights">
                  <ArrowLeft size={18} aria-hidden /> Back to insights
                </Link>
                <span className={s.label}>{article.category}</span>
              </div>
              <h1>{title}</h1>
              <p>{article.dek}</p>
              <div className={s.byline}>
                <span>
                  <Image
                    alt=""
                    src="/images/NairobiX-logo.png"
                    width={32}
                    height={32}
                  />
                  NairobiX Editorial
                </span>
                <Publication article={article} />
                {modifiedDate && (
                  <span>
                    Updated{" "}
                    <time dateTime={modifiedDate}>
                      {formatInsightDate(modifiedDate)}
                    </time>
                  </span>
                )}
                <Share title={title} url={SITE_URL + path} />
              </div>
            </header>
            <div className={s.cover}>
              <Image
                src={heroImage}
                alt={heroImageAlt}
                fill
                loading="eager" fetchPriority="high"
                sizes="(min-width:1280px) 1216px, 100vw"
              />
            </div>
            <div className={s.reading}>
              {showContents && (
                <>
                  <aside>
                    <OnThisPage items={toc} />
                  </aside>
                  <details>
                    <summary>On this page</summary>
                    <ol>
                      {toc.map((item) => (
                        <li key={item.id}>
                          <a href={"#" + item.id}>{item.heading}</a>
                        </li>
                      ))}
                    </ol>
                  </details>
                </>
              )}
              <div className={s.column}>
                {article.reviewedNote && (
                  <p className={s.review}>{article.reviewedNote}</p>
                )}
                <ArticleBody sections={sections} />
                {!!article.takeaways.length && (
                  <section id="key-takeaways" className={s.takeaways}>
                    <h2>Key takeaways</h2>
                    <ol>
                      {article.takeaways.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ol>
                  </section>
                )}
                {!!article.sources.length && (
                  <section id="sources" className={s.sources}>
                    <h2>Sources</h2>
                    <p>
                      Numbered references point to the sources below. Frameworks
                      and analysis reflect NairobiX’s own reasoning. Examples
                      are composites and do not represent clients.
                    </p>
                    <ol>
                      {article.sources.map((source, i) => (
                        <li key={source.url} id={"source-" + (i + 1)}>
                          <a
                            href={source.url}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            {source.title}
                          </a>{" "}
                          — {source.publisher}
                          {source.note && <p>{source.note}</p>}
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
              </div>
            </div>
          </Container>
        </article>
        {related.length > 0 && (
          <section className={s.more}>
            <Container>
              <p className={s.label}>Related reading</p>
              <h2>Continue exploring.</h2>
              <div className={s.grid}>
                {related.map((item) => (
                  <Story key={item.slug} article={item} kind="related" />
                ))}
              </div>
            </Container>
          </section>
        )}
        <section>
          <Container className={s.invitation}>
            <div>
              <h2>Put ideas into practice.</h2>
              <p>Explore how NairobiX could help your business move forward.</p>
              <Button
                href={engagement.href + "?solution=" + relatedSolutionIds[0]}
              >
                Get started{" "}
                <ArrowUpRight size={18} className="ml-3" aria-hidden />
              </Button>
            </div>
            <nav aria-label="Related solutions">
              <h3 className={s.label}>Related solutions</h3>
              {solutions.map(({ id, title, detail }) => (
                <Link href={"/solutions/" + id} key={id}>
                  <span>
                    {title}
                    <small>{detail}</small>
                  </span>
                  <ArrowUpRight aria-hidden />
                </Link>
              ))}
            </nav>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
