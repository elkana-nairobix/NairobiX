import { engagement } from "@/lib/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HomeFaq, HOME_FAQS } from "@/components/home/HomeFaq";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { ImageFrame, GRAIN_DATA_URI } from "@/components/ui/ImageFrame";
import { HomeClosing } from "@/components/home/HomeClosing";
import { JsonLd } from "@/components/JsonLd";
import { HeroSystem } from "@/components/home/HeroSystem";
import styles from "./growth-gap.module.css";
import step from "./business-interlude.module.css";
import { GrowthBreakdown } from "@/components/home/GrowthBreakdown";
import { TechnologyShowcase } from "@/components/home/TechnologyShowcase";
import { ScenarioShowcase } from "@/components/home/ScenarioShowcase";
import { SolutionShowcase } from "@/components/home/SolutionShowcase";
import { ProcessLine } from "@/components/home/ProcessLine";
import { WhyNairobixList } from "@/components/home/WhyNairobixList";
import { InsightsPreview } from "@/components/home/InsightsPreview";
import { INSIGHTS } from "@/lib/insights";
import { Reveal } from "@/components/ui/Reveal";
import { HOME_TITLE, HOME_DESCRIPTION, homeMetadata } from "@/lib/seo";
import { faqPageJsonLd, webPageJsonLd } from "@/lib/structured-data";
import {
  HERO_IMAGE,
  WHAT_WE_DO,
  HOME_PROCESS,
  HOME_WHY_NAIROBIX,
} from "@/lib/site-data";

const GROWTH_GOALS = [
  { label: "Reach more customers", side: "left", top: "9%" },
  { label: "Stronger relationships", side: "left", top: "47%" },
  { label: "Better experiences", side: "left", top: "76%" },
  { label: "More opportunities", side: "right", top: "9%" },
  { label: "Greater efficiency", side: "right", top: "66%" },
  { label: "Better decisions", side: "right", top: "85%" },
];

export const metadata: Metadata = homeMetadata();

export default function HomePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ name: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" })} />
      <JsonLd data={faqPageJsonLd(HOME_FAQS)} />
      <SiteHeader />
      <main id="main-content" className="bg-[#121212] text-white">
        {/* 1. Hero */}
        <section data-nia-hide-launcher className="relative isolate overflow-hidden border-b border-white/10">
          <div className="absolute inset-0">
            <Image
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fill
              loading="eager" fetchPriority="high"
              sizes="100vw"
              className="homepage-hero-photo object-cover object-[center_56%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030304] via-[#030304]/70 to-[#030304]/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#030304] via-[#030304]/50 to-transparent" />
            <div
              className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
              style={{ backgroundImage: `url("${GRAIN_DATA_URI}")` }}
            />
          </div>

          <Container className="relative pt-10 sm:pt-20 lg:pt-28">
            <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-12 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] xl:gap-16">
              <div className="flex max-w-2xl flex-col lg:pb-2">
                <div className="hero-rise" style={{ animationDelay: "150ms" }}>
                  <Eyebrow className="text-balance">Growth &amp; Digital Transformation Partner</Eyebrow>
                </div>
                <h1
                  className="hero-rise order-1 mt-7 text-balance font-display text-[2.375rem] font-medium leading-[1.08] tracking-tight text-white sm:text-[min(7.4vw,3.5rem)] lg:order-none lg:text-[min(4vw,2.875rem)] xl:text-[3.25rem]"
                  style={{ animationDelay: "300ms" }}
                >
                  Marketing and technology.
                  <br className="hidden sm:inline" /> Connected for growth.
                </h1>
                <p
                  className="hero-rise order-3 mt-6 max-w-xl text-base leading-7 text-white max-lg:text-shadow-[0_1px_3px_rgb(0_0_0/0.9)] lg:order-none lg:mt-8 lg:text-lg lg:leading-8"
                  style={{ animationDelay: "450ms" }}
                >
                  We help businesses reach customers, build better digital experiences and operate smarter.
                </p>
                <div
                  className="hero-rise order-2 mt-6 flex flex-col gap-3 sm:flex-row sm:gap-4 lg:order-none lg:mt-9"
                  style={{ animationDelay: "600ms" }}
                >
                  <Button href={engagement.href} variant="primary" className="min-h-12">
                    {engagement.label}
                  </Button>
                  <Button href="#solutions" variant="secondary" className="min-h-12">
                    Explore solutions
                  </Button>
                </div>
              </div>

              <div className="hero-rise relative w-full max-w-xl lg:max-w-none" style={{ animationDelay: "750ms" }}>
                <HeroSystem />
                {/* The rail's line continues out of the panel into the
                    transition band below — offset matches HeroSystem's rail
                    x (border + column padding + node offset). */}
                <span
                  aria-hidden="true"
                  className="hero-draw-y absolute left-[35px] top-full h-16 w-px bg-white/12 sm:left-[39px] lg:h-20"
                  style={{ animationDelay: "1300ms" }}
                />
              </div>
            </div>

            {/* Transition band: the system line runs across and drops into
                the next section, so the page reads as one continuous
                system rather than stacked blocks. */}
            <div className="relative mt-16 pb-12 sm:pb-14 lg:mt-20">
              <span
                aria-hidden="true"
                className="hero-draw-x absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/20 via-white/12 to-white/5"
                style={{ animationDelay: "1300ms" }}
              />
              <span
                aria-hidden="true"
                className="absolute -top-[3px] left-0 h-[7px] w-[7px] rounded-full border border-[var(--color-primary)] bg-[#030304]"
              />
              <span aria-hidden="true" className="absolute bottom-0 left-[3px] top-[4px] w-px bg-white/12" />
              <p className="pl-8 pt-6 text-sm leading-6 text-[var(--text-tertiary)]">
                Marketing and technology, working together.
              </p>
            </div>
          </Container>
        </section>

        {/* 02 — The Growth Gap */}
        <Section tone="warmth" spacing="compact">
          <div aria-hidden="true" className="relative -mt-12 h-6 sm:-mt-16 sm:h-10">
            <span className="absolute left-[3px] top-0 h-[calc(100%-7px)] w-px bg-gradient-to-b from-white/12 to-white/5" />
            <span className="absolute bottom-0 left-0 h-[7px] w-[7px] rounded-full border border-white/25" />
          </div>
          <div className="mt-6 grid gap-8 sm:gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
            <Reveal>
              <div>
                <Eyebrow>{WHAT_WE_DO.eyebrow}</Eyebrow>
                <Heading variant="display-md" className="mt-4 text-balance">
                  Growth takes more than marketing.
                </Heading>
                <p className="mt-6 max-w-lg text-lg leading-8 text-[var(--text-secondary)]">
                  Reaching customers is only part of the equation. Businesses also need better digital
                  experiences, efficient operations and connected systems.
                </p>
                <div className="mt-7 max-w-md lg:mt-10">
                  <span aria-hidden="true" className="block h-px w-8 bg-[var(--color-primary)]" />
                  <p className="mt-5 font-display text-2xl font-medium leading-snug tracking-tight text-white/90 sm:text-[1.75rem]">
                    Marketing and technology work better together.
                  </p>
                </div>
              </div>
            </Reveal>
            <figure>
              <div className={styles.photo}>
                <ImageFrame
                  src="/images/photography/pexels-a-darmel-7710088.jpg"
                  alt="A man arranging sticky notes on a planning board."
                  aspect="square"
                  sizes="(min-width: 1280px) 548px, (min-width: 1024px) 45vw, 100vw"
                />
                <Reveal className={styles.connection}>
                  <svg aria-hidden="true" viewBox="0 0 100 100" fill="none">
                    <path
                      d="M6 9 V91 Q6 95 10 95 H90 Q94 95 94 91 V9"
                      pathLength="1"
                    />
                  </svg>
                </Reveal>
                <ul className="pointer-events-none absolute inset-0 font-mono text-white">
                  {GROWTH_GOALS.map(({ label, side, top }) => (
                    <li key={label} className={styles.goal} data-side={side} style={{ top }}>
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
              <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-tertiary)]">
                Different goals. One direction.
              </figcaption>
            </figure>
          </div>
        </Section>

        {/* 03 — Solutions */}
        <SolutionShowcase />

        {/* 04 — Business Challenges */}
        <Section tone="friction" border="top" spacing="compact">
          <Reveal className="motion-reduce:animate-none motion-reduce:transform-none motion-reduce:opacity-100">
            <Eyebrow>BUSINESS CHALLENGES</Eyebrow>
            <Heading variant="display-md" className="mt-4 text-balance">
              Does this sound familiar?
            </Heading>
          </Reveal>
          <GrowthBreakdown />
        </Section>

        <Section tone="editorial" spacing="compact">
          <Reveal className={step.spread}>
            <Eyebrow className={step.eyebrow}>BUILT AROUND YOUR BUSINESS</Eyebrow>
            <div className={step.copy}>
              <h2 className="font-display">
                Every business is different.{" "}
                <span>So is its next step.</span>
              </h2>
              <Link href={engagement.href} className={step.link}>
                <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 29 28 4M7 4h21v21" />
                </svg>
                <span>See what&apos;s possible for your business</span>
              </Link>
            </div>
            {/* Photograph by Ono Kosuki, Pexels 5999955. */}
            <div className={step.portrait}>
              <Image
                src="/images/photography/approaching-stone-steps.webp"
                alt="A businesswoman strides towards broad stone steps in the sunlight."
                fill
                sizes="(min-width: 1280px) 448px, (min-width: 768px) 37vw, 84vw"
                className="object-cover object-bottom"
              />
              <svg aria-hidden="true" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2">
                <path pathLength="1" d="M2 78 77 3M15 3h62v62" />
              </svg>
            </div>
            <div className={step.rule} aria-hidden="true" />
          </Reveal>
        </Section>

        {/* 06 — Systems & technology */}
        <TechnologyShowcase />

        {/* 07 — In practice */}
        <Section id="in-practice" className="scroll-mt-20" tone="ink" border="top" spacing="compact">
          <Reveal>
            <div className="mb-5 max-w-2xl">
              <Eyebrow>IN PRACTICE</Eyebrow>
              <Heading variant="display-md" className="mt-4">
                See what&apos;s possible.
              </Heading>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <ScenarioShowcase />
          </Reveal>
        </Section>

        {/* 07 — How we work */}
        <Section id="how-we-work" className="scroll-mt-20" tone="blueprint" border="top" spacing="compact">
          <Reveal>
            <Eyebrow className="flex items-center gap-3 font-mono before:h-px before:w-8 before:bg-current">
              HOW WE WORK
            </Eyebrow>
            <Heading variant="display-md" className="mt-4 text-balance">
              From understanding to implementation.
            </Heading>
          </Reveal>
          <Reveal delay={90} className="mt-9 md:mt-12">
            <ProcessLine stages={HOME_PROCESS} />
          </Reveal>
          <div className="mt-8 pl-8 md:mt-10 md:pl-0">
            <Button href={engagement.href} variant="primary" className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              {engagement.label}
            </Button>
          </div>
        </Section>

        {/* 08 — Why NairobiX · human context (photo) */}
        <Section tone="photo" border="top" spacing="compact">
          {/* Desktop: the photograph is the section's environment — it runs
              full-height from the page edge and dissolves into the black
              behind the reasons, rather than sitting in a frame. Mobile: a
              4:3 block above the content. */}
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[48%] lg:block">
            <Image
              src="/images/photography/home-why-nairobix.webp"
              alt="A dramatic upward view of glass office towers in Nairobi's central business district."
              fill
              sizes="48vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#070707]/35" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#070707]/45 to-[#070707]" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#070707]/55 via-transparent to-[#070707]/70" />
            <div
              className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
              style={{ backgroundImage: `url("${GRAIN_DATA_URI}")` }}
            />
          </div>
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <ImageFrame
              src="/images/photography/home-why-nairobix.webp"
              alt="A dramatic upward view of glass office towers in Nairobi's central business district."
              aspect="landscape"
              sizes="(min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
              className="sm:max-h-96 lg:hidden"
            />
            <div aria-hidden="true" className="hidden lg:block" />
            <Reveal>
              <div>
                <Eyebrow className="font-mono">WHY NAIROBIX</Eyebrow>
                <Heading variant="display-md" className="mt-4 text-balance">
                  One partner. Connected expertise.
                </Heading>
                <div className="mt-7">
                  <WhyNairobixList reasons={HOME_WHY_NAIROBIX} />
                </div>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* 12 — Insights · knowledge (editorial) */}
        <Section tone="editorial" spacing="compact">
          <Reveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#a8380b]">INSIGHTS</p>
            <h2 className="mt-4 text-balance font-display text-3xl font-medium tracking-tight text-[#141414] sm:text-4xl">
              Ideas for building better businesses.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8 sm:mt-10">
              <InsightsPreview articles={INSIGHTS} tone="light" />
            </div>
          </Reveal>
          <div className="mt-8 border-t border-black/10 pt-4">
            <Link
              href="/insights"
              className="group inline-flex min-h-11 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current gap-2 text-sm font-semibold text-[#141414]/85 transition-colors duration-300 hover:text-[#141414]"
            >
              View all insights
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1.5 group-hover:text-[var(--color-primary)]"
              >
                →
              </span>
            </Link>
          </div>
        </Section>

        <HomeFaq />

        <HomeClosing />
      </main>
      <SiteFooter />
    </>
  );
}
