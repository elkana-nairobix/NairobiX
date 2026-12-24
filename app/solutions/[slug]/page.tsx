import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { breadcrumbJsonLd, faqPageJsonLd, webPageJsonLd } from "@/lib/structured-data";
import { SOLUTIONS } from "@/lib/solutions";

export function generateStaticParams() { return SOLUTIONS.map(({ id }) => ({ slug: id })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const solution = SOLUTIONS.find((item) => item.id === slug);
  return pageMetadata({ title: solution?.title ?? "Solution", description: solution?.description ?? "Explore NairobiX solutions.", path: `/solutions/${slug}` });
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = SOLUTIONS.find((item) => item.id === slug);
  if (!solution) notFound();
  const related = SOLUTIONS.filter((item) => item.id !== solution.id).slice(0, 2);
  return <>
    <JsonLd data={webPageJsonLd({ name: solution.title, description: solution.description, path: `/solutions/${solution.id}` })} />
    <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }, { name: solution.title, path: `/solutions/${solution.id}` }])} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: solution.title, description: solution.description, url: `${SITE_URL}/solutions/${solution.id}`, provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL } }} />
    <JsonLd data={faqPageJsonLd(solution.faqs)} />
    <SiteHeader /><main id="main-content" className="bg-[#070707] text-white">
      <Section tone="map" spacing="hero"><nav aria-label="Breadcrumb" className="mb-10 text-sm text-white/60"><Link href="/solutions" className="hover:text-white">Solutions</Link><span aria-hidden="true"> / </span><span aria-current="page" className="text-white/85">{solution.title}</span></nav>
        <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-end"><div><Eyebrow>{solution.pillar.toUpperCase()} / {solution.title.toUpperCase()}</Eyebrow><Heading as="h1" variant="display-lg" className="mt-5">{solution.heading}</Heading></div><div><p className="text-lg leading-8 text-[var(--text-secondary)]">{solution.description}</p><div className="mt-8"><Button href="/contact" variant="primary">Talk to us</Button></div></div></div>
      </Section>
      <Section tone="friction"><div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16"><div><Eyebrow>THE CHALLENGE</Eyebrow><Heading as="h2" variant="display-md" className="mt-4">Start with the problem, not the tool.</Heading></div><p className="max-w-2xl text-xl leading-9 text-white/80">{solution.challenge}</p></div></Section>
      <Section tone="architecture"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16"><div><Eyebrow>CAPABILITIES</Eyebrow><Heading as="h2" variant="display-md" className="mt-4">What we can help you do.</Heading></div><ul className="border-t border-white/15">{solution.capabilities.map((item, i) => <li key={item} className="grid grid-cols-[3rem_1fr] border-b border-white/15 py-4"><span className="font-mono text-xs leading-7 text-[var(--color-primary)]">0{i + 1}</span><span className="text-lg leading-7 text-white/85">{item}</span></li>)}</ul></div></Section>
      <Section tone="warmth"><Eyebrow>IN PRACTICE</Eyebrow><Heading as="h2" variant="display-md" className="mt-4 max-w-2xl">Where this can make a difference.</Heading><div className="mt-12 grid gap-8 md:grid-cols-3">{solution.applications.map((item, i) => <article key={item.title} className="border-t border-white/20 pt-6"><span className="font-mono text-xs text-[var(--color-primary)]">0{i + 1}</span><h3 className="mt-4 font-display text-2xl">{item.title}</h3><p className="mt-3 leading-7 text-[var(--text-secondary)]">{item.description}</p></article>)}</div></Section>
      <Section tone="blueprint"><div className="grid gap-10 lg:grid-cols-2 lg:gap-20"><div><Eyebrow>OUR APPROACH</Eyebrow><Heading as="h2" variant="display-md" className="mt-4">Thoughtful from the start.</Heading><p className="mt-6 text-lg leading-8 text-[var(--text-secondary)]">{solution.approach}</p><p className="mt-6 font-mono text-xs uppercase leading-7 tracking-[.14em] text-white/60">Understand <span className="text-[var(--color-primary)]">→</span> Build <span className="text-[var(--color-primary)]">→</span> Connect <span className="text-[var(--color-primary)]">→</span> Optimize</p></div><div><Eyebrow>DESIGNED FOR</Eyebrow><ul className="mt-5 border-t border-white/15">{solution.outcomes.map((item) => <li key={item} className="border-b border-white/15 py-5 text-lg leading-7 text-white/85">{item}</li>)}</ul><p className="mt-5 text-sm leading-6 text-white/50">Objectives and results depend on the needs and circumstances of each business.</p></div></div></Section>
      {solution.technology && <Section tone="technical" spacing="compact"><div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-16"><Eyebrow>TECHNOLOGY IN CONTEXT</Eyebrow><p className="max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">{solution.technology}</p></div></Section>}
      <Section tone="graphite"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16"><div><Eyebrow>QUESTIONS</Eyebrow><Heading as="h2" variant="display-md" className="mt-4">Good to know.</Heading></div><Faq items={solution.faqs} single /></div></Section>
      <Section tone="core"><Eyebrow>CONNECTED CAPABILITIES</Eyebrow><Heading as="h2" variant="heading-lg" className="mt-4">Explore related solutions.</Heading><div className="mt-8 grid gap-4 sm:grid-cols-2">{related.map((item) => <Link key={item.id} href={`/solutions/${item.id}`} className="border-t border-white/15 py-5 text-lg hover:text-[var(--color-primary)]">{item.title} <span aria-hidden="true">→</span></Link>)}</div></Section>
      <Section tone="focus" seam="signal"><div className="max-w-2xl"><Heading as="h2" variant="display-md">Let’s talk about what you need.</Heading><p className="mt-5 text-lg leading-8 text-[var(--text-secondary)]">Share the challenge or opportunity on your mind. We’ll work out a useful next step together.</p><div className="mt-8"><Button href="/contact" variant="primary">Talk to us</Button></div></div></Section>
    </main><SiteFooter />
  </>;
}
