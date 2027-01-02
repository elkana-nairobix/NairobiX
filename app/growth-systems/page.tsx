import { solutionPath } from "@/lib/solution-path";
import { engagement } from "@/lib/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SOLUTION_CATEGORIES, ALL_SOLUTIONS, BOOKING_URL } from "@/lib/site-data";
import type { SolutionDetail } from "@/lib/site-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { GRAIN_DATA_URI, ImageFrame } from "@/components/ui/ImageFrame";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { webPageJsonLd, serviceListJsonLd } from "@/lib/structured-data";
import { SolutionArchitecture } from "@/components/solutions/SolutionArchitecture";
import { NiaSectionCue } from "@/components/nia/NiaSectionCue";

const TITLE = "Growth Systems";
const DESCRIPTION =
  "Explore how NairobiX connects marketing, sales, CRM, automation and digital infrastructure into a growth system built around your business.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/growth-systems" });

// Each capability group gets its own environment (see globals.css).
const GROUP_TONE = {
  "acquire-grow": "acquire",
  "convert-scale": "convert",
  "build-innovate": "build",
} as const;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The Growth Systems overview. Journey: what NairobiX builds (hero) → how the
 * capabilities connect (interactive architecture) → what each one solves
 * (capability modules, grouped) → you don't have to choose alone (the
 * Growth Assessment). Each solution's full detail stays on its own page;
 * this page answers "what is it, and how does it connect?".
 */
export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ name: TITLE, description: DESCRIPTION, path: "/growth-systems" })} />
      <JsonLd data={serviceListJsonLd(SOLUTION_CATEGORIES)} />
      <SiteHeader />
      <main id="main-content" className="bg-[#070808] text-white">
        {/* Hero — a real business environment, with the system promise as the copy. */}
        <section className="relative isolate overflow-hidden border-b border-white/10">
          <div className="absolute inset-0">
            <Image
              src="/images/photography/growth sytems page S1.jpg"
              alt="A business professional studies performance charts in an office."
              fill
              loading="eager" fetchPriority="high"
              sizes="100vw"
              className="growth-systems-hero-photo object-cover object-[64%_center] brightness-[0.72] saturate-[0.82]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070808] via-[#070808]/88 to-[#070808]/28" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070808] via-transparent to-[#070808]/25" />
            <div
              className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
              style={{ backgroundImage: `url("${GRAIN_DATA_URI}")` }}
            />
          </div>
          <Container className="relative pb-10 pt-20 sm:pb-12 sm:pt-24 lg:pb-14 lg:pt-28">
            <div className="max-w-2xl">
              <Eyebrow>NAIROBIX · GROWTH SYSTEMS</Eyebrow>
              <Heading as="h1" variant="display-lg" className="mt-5">
                Connected systems.<br className="hidden sm:block" /> Better business growth.
              </Heading>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--text-secondary)]">
                Marketing, sales, CRM, automation and digital infrastructure — brought together around how your business actually operates.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
                <Button href={engagement.href} variant="primary" className="min-h-12">
                  {engagement.label}
                </Button>
                <Button href={BOOKING_URL} variant="secondary" className="min-h-12">
                  Book a consultation →
                </Button>
              </div>
            </div>

            <nav aria-label="Growth Systems capability groups" className="mt-14 lg:mt-16">
              <ol className="relative grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-0">
                <span aria-hidden="true" className="absolute left-[16.667%] right-[16.667%] top-[3.5px] hidden h-px bg-white/15 sm:block" />
                {SOLUTION_CATEGORIES.map((category, index) => (
                  <li key={category.id} className="relative flex sm:justify-center">
                    <a
                      href={`#${category.id}`}
                      className="group flex min-h-11 items-center gap-3 sm:flex-col sm:gap-3 sm:text-center"
                    >
                      <span
                        aria-hidden="true"
                        className="relative z-10 h-2 w-2 flex-none rounded-full border border-[var(--color-primary)] bg-[#070808] transition-colors group-hover:bg-[var(--color-primary)]"
                      />
                      <span>
                        <span className="block font-mono text-[10px] tracking-[0.2em] text-white/40">GROUP {pad(index + 1)}</span>
                        <span className="mt-1 block text-sm font-semibold text-white/85 transition-colors group-hover:text-white">
                          {category.title} <span aria-hidden="true" className="text-[var(--color-primary)]">↓</span>
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </Container>
        </section>

        {/* System architecture — how the six solutions connect. */}
        <Section tone="architecture" border="top">
          <NiaSectionCue reaction="bounce" />
          <div className="mb-12 max-w-2xl">
            <Eyebrow>SYSTEM ARCHITECTURE</Eyebrow>
            <Heading variant="display-md" className="mt-4" as="h2">
              How the six growth capabilities connect.
            </Heading>
            <p className="mt-4 text-base leading-7 text-[var(--text-secondary)]">
              Select a solution to see where it sits in the system — and what it connects to on
              either side.
            </p>
          </div>
          <SolutionArchitecture categories={SOLUTION_CATEGORIES} />
        </Section>

        {/* The three groups, each in its own environment. */}
        {SOLUTION_CATEGORIES.map((category, groupIndex) => (
          <div key={category.id} id={category.id} className="scroll-mt-20">
            <Section tone={GROUP_TONE[category.id as keyof typeof GROUP_TONE] ?? "core"} border="top">
              <Reveal>
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-primary)]">
                      Group {pad(groupIndex + 1)}
                    </p>
                    <Heading variant="display-md" className="mt-3" as="h2">
                      {category.title}
                    </Heading>
                  </div>
                  <p className="max-w-md text-base leading-7 text-[var(--text-secondary)]">{category.intro}</p>
                </div>
              </Reveal>

              <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12 lg:gap-6">
                {category.items.map((item) => (
                  <Reveal key={item.id} delay={80}>
                    <CapabilityModule
                      item={item}
                      number={ALL_SOLUTIONS.findIndex((solution) => solution.id === item.id) + 1}
                    />
                  </Reveal>
                ))}
              </div>
            </Section>
          </div>
        ))}

        {/* The conclusion of the architecture: you don't have to choose alone. */}
        <Section tone="focus" border="top">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow className="justify-center">NOT SURE WHERE TO START</Eyebrow>
            <Heading variant="display-md" className="mt-4">
              Tell us what you want to achieve.
            </Heading>
            <p className="mt-5 text-lg leading-8 text-[var(--text-secondary)]">
              Describe your priorities and we’ll help you choose the right combination of marketing and technology.
            </p>

            {/* Six parts of one system; a business selects the ones it needs. */}
            <div aria-hidden="true" className="mx-auto mt-10 max-w-sm">
              <div className="relative flex items-center justify-between">
                <span className="absolute inset-x-0 top-1/2 h-px bg-white/15" />
                {ALL_SOLUTIONS.map((solution, index) => (
                  <span
                    key={solution.id}
                    className={`relative h-2.5 w-2.5 rounded-full border ${
                      index === 2 || index === 3
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)]"
                        : "border-white/30 bg-[var(--section-bg)]"
                    }`}
                  />
                ))}
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-tertiary)]">
                Six capabilities · the combination that fits
              </p>
            </div>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Button href={engagement.href} variant="primary">
                {engagement.label}
              </Button>
              <Button href={BOOKING_URL} variant="secondary">
                Book a consultation →
              </Button>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}

/**
 * One solution as a module of the larger system: number and name, the
 * business problem, what NairobiX builds, outcomes, the connected path it
 * belongs to (its authored systemFlow), and the way into its full page.
 */
function CapabilityModule({ item, number }: { item: SolutionDetail; number: number }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-black/15">
      <Link
        href={solutionPath(item.id)}
        className="relative block aspect-[16/10] overflow-hidden"
        aria-label={`Explore ${item.title}`}
      >
        <ImageFrame
          src={item.image}
          alt={item.imageAlt}
          aspect="wide"
          className="h-full rounded-none"
          sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070707]/55 via-transparent to-transparent" />
        <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[var(--color-primary)] transition-transform duration-300 ease-out group-hover:scale-x-100" />
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em]">
          <span className="text-[var(--color-primary)]">{pad(number)}</span>
          <span aria-hidden="true" className="h-px w-6 bg-white/20" />
          <span className="text-white/60">{item.title}</span>
        </p>
        <Heading variant="heading-lg" as="h3" className="mt-4">
          {item.heading}
        </Heading>

        <p className="mt-4 text-base leading-7 text-[var(--text-secondary)]">{item.description}</p>

        <ul className="mt-5 grid gap-2.5 border-t border-white/10 pt-5">
          {item.ideal.slice(0, 3).map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm leading-6 text-white/80">
              <span aria-hidden="true" className="mt-[10px] h-px w-3 flex-none bg-[var(--color-primary)]" />
              {point}
            </li>
          ))}
        </ul>

        <Link
          href={solutionPath(item.id)}
          className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-7 text-sm font-semibold text-white transition-colors hover:text-white"
        >
          Explore {item.title}
          <span
            aria-hidden="true"
            className="inline-block text-white/80 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-hover:text-[var(--color-primary)]"
          >
            →
          </span>
        </Link>
      </div>
    </article>
  );
}
