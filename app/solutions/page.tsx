import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { webPageJsonLd } from "@/lib/structured-data";
import { SOLUTION_PILLARS } from "@/lib/solutions";

const description = "Explore NairobiX marketing and technology solutions, from digital marketing to websites, AI, automation and business systems.";
export const metadata: Metadata = pageMetadata({ title: "Solutions", description, path: "/solutions" });

export default function SolutionsPage() {
  return <>
    <JsonLd data={webPageJsonLd({ name: "Solutions", description, path: "/solutions" })} />
    <SiteHeader />
    <main id="main-content" className="bg-[#070707] text-white">
      <Section tone="map" spacing="hero">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
          <div><Eyebrow>NAIROBIX SOLUTIONS</Eyebrow><Heading as="h1" variant="display-lg" className="mt-5">Marketing and technology, working together.</Heading></div>
          <p className="max-w-lg text-lg leading-8 text-[var(--text-secondary)]">A clear message brings people closer. The right digital experiences and systems help you serve them well. We connect both around what your business needs.</p>
        </div>
        <nav aria-label="Solution pillars" className="mt-12 flex flex-wrap gap-8 border-t border-white/15 pt-6">
          {SOLUTION_PILLARS.map((pillar) => <a key={pillar.id} href={`#${pillar.id}`} className="inline-flex min-h-11 items-center gap-3 text-sm font-semibold hover:text-[var(--color-primary)]">{pillar.title}<span aria-hidden="true" className="text-[var(--color-primary)]">↓</span></a>)}
        </nav>
      </Section>
      {SOLUTION_PILLARS.map((pillar, pillarIndex) => <Section key={pillar.id} id={pillar.id} tone={pillarIndex === 0 ? "warmth" : "architecture"} border="top" className="scroll-mt-20">
        <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-16"><div><Eyebrow>0{pillarIndex + 1} / {pillar.title.toUpperCase()}</Eyebrow><Heading as="h2" variant="display-md" className="mt-4">{pillar.title}</Heading></div><p className="max-w-2xl text-xl leading-8 text-white/80">{pillar.description}</p></div>
        <div className="mt-12 border-t border-white/15">
          {pillar.solutions.map((solution, index) => <article key={solution.id} className="grid gap-6 border-b border-white/15 py-9 md:grid-cols-[3rem_1fr_1fr] md:gap-8 lg:py-12">
            <span className="font-mono text-xs text-[var(--color-primary)]">0{index + 1}</span>
            <div><h3 className="font-display text-3xl leading-tight text-white">{solution.title}</h3><p className="mt-4 max-w-md leading-7 text-[var(--text-secondary)]">{solution.description}</p><Link href={`/solutions/${solution.id}`} className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-[var(--color-primary)]">Explore {solution.title} <span aria-hidden="true">→</span></Link></div>
            <ul className="grid content-start gap-2 text-sm leading-6 text-white/75 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">{solution.capabilities.map((capability) => <li key={capability} className="flex gap-2"><span aria-hidden="true" className="text-[var(--color-primary)]">—</span>{capability}</li>)}</ul>
          </article>)}
        </div>
      </Section>)}
      <Section tone="focus" seam="signal"><div className="max-w-2xl"><Eyebrow>START A CONVERSATION</Eyebrow><Heading as="h2" variant="display-md" className="mt-4">You don’t have to choose the solution first.</Heading><p className="mt-5 text-lg leading-8 text-[var(--text-secondary)]">Tell us what you are working toward. We’ll explore the challenge and the right combination of capabilities together.</p><div className="mt-8"><Button href="/contact" variant="primary">Talk to us</Button></div></div></Section>
    </main><SiteFooter />
  </>;
}
