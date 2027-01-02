import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { featured, INSIGHTS } from "@/lib/insights";
import { Journal } from "./Journal";
import { Story, Compass } from "./Story";
import s from "./journal.module.css";

const description =
  "Explore NairobiX's perspectives on business, digital marketing, digital experiences, AI, automation and connected business systems.";
export const metadata = pageMetadata({
  title: "Insights",
  description,
  path: "/insights",
});

export default function InsightsPage() {
  const [lead, ...support] = featured;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Insights",
          description,
          url: SITE_URL + "/insights",
          hasPart: INSIGHTS.map(({ slug, title }) => ({
            "@type": "Article",
            headline: title,
            url: SITE_URL + "/insights/" + slug,
          })),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ])}
      />
      <SiteHeader />
      <main id="main-content" className={s.page}>
        <section>
          <Container>
            <div className={s.mast}>
              <div>
                <p className={s.label}>Nairobi X / Insights</p>
                <h1>
                  A different perspective.
                  <br />
                  <span>A better way forward.</span>
                </h1>
                <p>
                  Ideas, perspectives and practical thinking at the intersection
                  of business, marketing and technology.
                </p>
              </div>
              <Compass />
            </div>
            <div className={s.strip}>
              <span>Business.</span>
              <span>Marketing.</span>
              <span>Technology.</span>
            </div>
          </Container>
        </section>
        {lead && (
          <section className={s.features}>
            <Container>
              <div className={s.rubric}>
                <p className={s.label}>The editor&apos;s selection</p>
                <h2>Featured insights</h2>
              </div>
              <div className={s.featured}>
                <Story article={lead} kind="lead" />
                {support.length > 0 && (
                  <div>
                    {support.map((item) => (
                      <Story key={item.slug} article={item} kind="support" />
                    ))}
                  </div>
                )}
              </div>
            </Container>
          </section>
        )}
        <section id="journal" className={s.paper}>
          <Container>
            <Journal
              entries={INSIGHTS.map((article) => {
                const { slug, title, description, category, dek, tags } =
                  article;
                return {
                  slug,
                  title,
                  description,
                  category,
                  dek,
                  tags,
                  story: <Story article={article} />,
                };
              })}
            />
          </Container>
        </section>
        <section>
          <Container className={s.close}>
            <div>
              <p className={s.label}>From perspective to possibility</p>
              <h2>Good ideas deserve to go further.</h2>
              <p>
                Explore how marketing and technology could make a difference in
                your business.
              </p>
              <Button href="/solutions">
                Explore our solutions{" "}
                <ArrowUpRight className="ml-3" size={18} aria-hidden />
              </Button>
            </div>
            <Compass />
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
