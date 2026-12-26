import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Faq } from "@/components/faq";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { ImageFrame, GRAIN_DATA_URI } from "@/components/ui/ImageFrame";
import { CTASection } from "@/components/ui/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { HeroSystem } from "@/components/home/HeroSystem";
import { CapabilitySystem } from "@/components/home/CapabilitySystem";
import { GrowthBreakdown } from "@/components/home/GrowthBreakdown";
import { TechnologyMatrix } from "@/components/home/TechnologyMatrix";
import { ScenarioShowcase } from "@/components/home/ScenarioShowcase";
import { SolutionPathways } from "@/components/home/SolutionPathways";
import { ProcessLine } from "@/components/home/ProcessLine";
import { WhyNairobixList } from "@/components/home/WhyNairobixList";
import { InsightsPreview } from "@/components/home/InsightsPreview";
import { AssessmentStages } from "@/components/home/AssessmentStages";
import { CtaSystemLine } from "@/components/home/CtaSystemLine";
import { INSIGHTS } from "@/lib/insights";
import { IndustryStrip } from "@/components/industries/IndustryStrip";
import { Reveal } from "@/components/ui/Reveal";
import { NiaSectionCue } from "@/components/nia/NiaSectionCue";
import { HOME_TITLE, HOME_DESCRIPTION, homeMetadata } from "@/lib/seo";
import { faqPageJsonLd, webPageJsonLd } from "@/lib/structured-data";
import {
  BOOKING_URL,
  HOME_SOLUTIONS,
  CASE_STUDIES,
  FAQS,
  HERO_IMAGE,
  WHAT_WE_DO,
  CONNECTED_CAPABILITIES,
  PROBLEMS_WE_SOLVE,
  PROBLEM_BREAK_POINTS,
  TECHNOLOGY_PREVIEW,
  HOME_PROCESS,
  HOME_WHY_NAIROBIX,
} from "@/lib/site-data";

const GROWTH_MAP_PIECES = [
  { label: "Marketing", x: 6, y: 10 },
  { label: "CRM", x: 64, y: 8 },
  { label: "Website", x: 70, y: 32 },
  { label: "WhatsApp", x: 8, y: 56 },
  { label: "Sales", x: 58, y: 60 },
  { label: "Automation", x: 18, y: 84 },
  { label: "Data", x: 76, y: 84 },
];

export const metadata: Metadata = homeMetadata();

export default function HomePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ name: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" })} />
      <JsonLd data={faqPageJsonLd(FAQS.slice(0, 5))} />
      <SiteHeader />
      <main id="main-content" className="bg-[#121212] text-white">
        {/* 1. Hero */}
        <section data-nia-hide-launcher className="relative isolate overflow-hidden border-b border-white/10">
          <div className="absolute inset-0">
            <Image
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fill
              preload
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

          <Container className="relative pt-16 sm:pt-20 lg:pt-28">
            <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-12 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] xl:gap-16">
              <div className="flex max-w-2xl flex-col lg:pb-2">
                <div className="hero-rise" style={{ animationDelay: "150ms" }}>
                  <Eyebrow>NAIROBIX / GROWTH SYSTEMS</Eyebrow>
                </div>
                <h1
                  className="hero-rise order-1 mt-7 text-balance font-display text-[2.375rem] font-medium leading-[1.08] tracking-tight text-white sm:text-[3.5rem] lg:order-none lg:text-[2.875rem] xl:text-[3.75rem]"
                  style={{ animationDelay: "300ms" }}
                >
                  Growth handled as one
                  <br className="hidden sm:inline" /> connected system.
                  <span className="mt-4 block text-[0.56em] leading-tight text-white/70 sm:mt-6">
                    Every growth lever, working from one plan.
                  </span>
                </h1>
                <p
                  className="hero-rise order-3 mt-6 max-w-xl text-base leading-7 text-[var(--text-secondary)] lg:order-none lg:mt-8 lg:text-lg lg:leading-8"
                  style={{ animationDelay: "450ms" }}
                >
                  Campaigns can create demand; sales follow-up, customer experience and reporting
                  decide what happens next. NairobiX connects those moving parts, so opportunities
                  are easier to see, act on and improve.
                </p>
                <div
                  className="hero-rise order-2 mt-6 flex flex-col gap-3 sm:flex-row sm:gap-4 lg:order-none lg:mt-9"
                  style={{ animationDelay: "600ms" }}
                >
                  <Button href="/business-growth-audit" variant="primary" className="min-h-12">
                    Unlock Your Growth
                  </Button>
                  <Button href={BOOKING_URL} variant="secondary" className="min-h-12">
                    Talk to Us →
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
                Marketing, CRM, automation and AI — planned and delivered as one system.
              </p>
            </div>
          </Container>
        </section>

        {/* 02 — What NairobiX does · business + human context (warmth) */}
        <Section tone="warmth">
          {/* Continuation of the hero's system line through this section's
              top padding (the negative margin cancels exactly that padding),
              landing on a node above the eyebrow. */}
          <div aria-hidden="true" className="relative -mt-20 h-14 sm:-mt-24 sm:h-18 lg:-mt-28 lg:h-22">
            <span className="absolute left-[3px] top-0 h-[calc(100%-7px)] w-px bg-gradient-to-b from-white/12 to-white/5" />
            <span className="absolute bottom-0 left-0 h-[7px] w-[7px] rounded-full border border-white/25" />
          </div>
          {/* Mobile order: copy → capability system → image. Desktop: copy
              beside the image, with the capability line spanning beneath. */}
          <div className="mt-6 grid gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-x-16 lg:gap-y-24">
            <Reveal>
              <div>
                <Eyebrow>{WHAT_WE_DO.eyebrow}</Eyebrow>
                <Heading variant="display-md" className="mt-4">
                  {WHAT_WE_DO.title}
                </Heading>
                <p className="mt-6 max-w-lg text-lg leading-8 text-[var(--text-secondary)]">
                  {WHAT_WE_DO.summary}
                </p>
                <div className="mt-12 max-w-md sm:mt-14">
                  <span aria-hidden="true" className="block h-px w-8 bg-[var(--color-primary)]" />
                  <p className="mt-5 font-display text-2xl font-medium leading-snug tracking-tight text-white/90 sm:text-[1.75rem]">
                    {WHAT_WE_DO.statement}
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120} className="order-last lg:order-none">
              <figure className="relative">
                <div className="relative">
                  <ImageFrame
                    src="/images/photography/pexels-a-darmel-7710088.jpg"
                    alt="A man arranging separate sticky notes across a wall while planning."
                    aspect="landscape"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                    {GROWTH_MAP_PIECES.map((piece) => (
                      <span
                        key={piece.label}
                        className="absolute flex items-center gap-1.5 rounded-sm bg-[#070707]/70 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/85 backdrop-blur-[2px] sm:text-[10px]"
                        style={{ left: `${piece.x}%`, top: `${piece.y}%` }}
                      >
                        <span className="h-1.5 w-1.5 rounded-full border border-white/60" />
                        {piece.label}
                      </span>
                    ))}
                  </div>
                </div>
                <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-tertiary)]">
                  The pieces — each working on its own
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-2">
              <CapabilitySystem items={CONNECTED_CAPABILITIES} />
            </Reveal>
          </div>
        </Section>

        {/* 03 — Growth Systems · an operating system of components (steel) */}
        <Section tone="steel" border="top" seam="node" id="solutions" className="scroll-mt-[72px]">
          <Reveal>
            <div className="mb-10 max-w-2xl sm:mb-12">
              <Eyebrow>GROWTH SYSTEMS</Eyebrow>
              <Heading variant="display-md" className="mt-4">
                Growth gains momentum when the right parts work together.
              </Heading>
              <p className="mt-4 text-lg leading-8 text-[var(--text-secondary)]">
                Three growth pathways. Six connected capabilities.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SolutionPathways pathways={HOME_SOLUTIONS} />
          </Reveal>
        </Section>

        {/* 04 — Where growth gets stuck · friction (friction) */}
        <Section tone="friction" border="top">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>WHERE GROWTH GETS STUCK</Eyebrow>
              <Heading variant="display-md" className="mt-4">
                If any of this sounds familiar, you&apos;re not alone.
              </Heading>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-12 lg:mt-16">
              <GrowthBreakdown problems={PROBLEMS_WE_SOLVE} breakPoints={PROBLEM_BREAK_POINTS} />
            </div>
          </Reveal>
        </Section>

        {/* Industries · relevance, straight after the problems they shape (business).
            The same photographic strip as the /industries hero — one shared
            component, so the cards are identical on both pages. */}
        <Section tone="paper">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <Eyebrow className="text-[#c2410c]">INDUSTRIES WE UNDERSTAND</Eyebrow>
              <Heading variant="display-md" className="mt-4 !text-[#121212]">
                Growth systems designed around your industry&apos;s realities.
              </Heading>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <IndustryStrip linkBase="/industries" />
          </Reveal>
        </Section>

        {/* 06 — Systems & technology · precision (technical) */}
        <Section tone="technical" border="top" seam="node">
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end lg:gap-16">
              <div>
                <Eyebrow>SYSTEMS &amp; TECHNOLOGY</Eyebrow>
                <Heading variant="display-md" className="mt-4">
                  The technology behind the system.
                </Heading>
              </div>
              <p className="max-w-md text-lg leading-8 text-[var(--text-secondary)] lg:justify-self-end">
                We connect the platforms and technologies that help businesses attract, convert,
                operate and grow.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-12 lg:mt-16">
              <TechnologyMatrix items={TECHNOLOGY_PREVIEW} />
            </div>
          </Reveal>
        </Section>

        {/* 11 — Illustrative scenarios · selected, image-led feature */}
        <Section tone="ink" border="top" spacing="compact">
          <Reveal>
            <div className="mb-8 max-w-2xl">
              <Eyebrow>ILLUSTRATIVE SCENARIOS</Eyebrow>
              <Heading variant="display-md" className="mt-4">
                A connected system, in context.
              </Heading>
              <p className="mt-3 text-sm leading-6 text-[var(--text-tertiary)]">
                Explore a representative business situation and the system path NairobiX could build.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <ScenarioShowcase scenarios={CASE_STUDIES.slice(0, 3)} />
          </Reveal>
        </Section>

        {/* 07 — How NairobiX works · architecture (blueprint) */}
        <Section tone="blueprint" border="top">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>HOW NAIROBIX ENGAGES</Eyebrow>
              <Heading variant="display-md" className="mt-4">
                One clear path from your business needs to a connected solution.
              </Heading>
              <p className="mt-4 max-w-xl text-base leading-7 text-[var(--text-secondary)]">
                Start with a structured review, agree on the strongest opportunities, then build and improve the system with the NairobiX team.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-12 lg:mt-16">
              <ProcessLine stages={HOME_PROCESS} />
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button href="/business-growth-audit" variant="primary">
                Unlock Your Growth
              </Button>
              <Button href={BOOKING_URL} variant="secondary">
                Talk to Us →
              </Button>
            </div>
          </Reveal>
        </Section>

        {/* 08 — Why NairobiX · human context (photo) */}
        <Section tone="photo" border="top">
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
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <ImageFrame
              src="/images/photography/home-why-nairobix.webp"
              alt="A dramatic upward view of glass office towers in Nairobi's central business district."
              aspect="landscape"
              sizes="(min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
              className="lg:hidden"
            />
            <div aria-hidden="true" className="hidden lg:block" />
            <Reveal>
              <div>
                <Eyebrow>WHY NAIROBIX</Eyebrow>
                <Heading variant="display-md" className="mt-4">
                  One partner for the systems that drive growth.
                </Heading>
                <div className="mt-10">
                  <WhyNairobixList reasons={HOME_WHY_NAIROBIX} />
                </div>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* 12 — Insights · knowledge (editorial) */}
        <Section tone="editorial">
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#c2410c]">INSIGHTS</p>
                <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-[#141414] sm:text-4xl">
                  Ideas for building better businesses.
                </h2>
              </div>
              <p className="max-w-md text-lg leading-8 text-black/65 lg:justify-self-end">
                Practical thinking on growth, digital systems, automation, AI and the technology
                behind modern businesses.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-12">
              <InsightsPreview articles={INSIGHTS} tone="light" />
            </div>
          </Reveal>
          <div className="mt-12 border-t border-black/10 pt-6">
            <Link
              href="/insights"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#141414]/85 transition-colors duration-300 hover:text-[#141414]"
            >
              Explore all insights
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-hover:text-[var(--color-primary)]"
              >
                →
              </span>
            </Link>
          </div>
        </Section>

        {/* 13 — Growth Assessment · focus, the primary conversion point (focus) */}
        <Section tone="focus" seam="signal">
          <NiaSectionCue reaction="attentive" />
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
              <div>
                <Eyebrow>GROWTH ASSESSMENT</Eyebrow>
                <Heading variant="display-md" className="mt-4">
                  Find the opportunities your business is leaving on the table.
                </Heading>
                <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--text-secondary)]">
                  A structured review of your growth, sales and operating systems — designed to
                  identify gaps, prioritize opportunities and define the next practical step.
                </p>
                <div className="mt-8">
                  <Button href="/business-growth-audit" variant="primary">
                    Unlock Your Growth
                  </Button>
                </div>
                <p className="mt-4 max-w-md text-sm leading-6 text-[var(--text-tertiary)]">
                  After you submit, NairobiX reviews your responses and comes back with clear
                  priorities and a proposed approach — before anything begins.
                </p>
              </div>

              <AssessmentStages />
            </div>
          </Reveal>
        </Section>

        {/* 14 — FAQ · clarity (clear) */}
        <Section tone="clear" border="top">
          <div className="mb-8 max-w-2xl">
            <Eyebrow>FAQ</Eyebrow>
            <Heading variant="display-md" className="mt-4">
              Questions businesses often ask
            </Heading>
          </div>
          <Faq items={FAQS.slice(0, 5)} single />
        </Section>

        {/* 15 — Final CTA · confidence, closure (deep) */}
        <CTASection
          title="Ready to build a stronger growth system?"
          description="Start with a clear view of where your business is today."
          tone="deep"
          spacing="compact"
          detail={<CtaSystemLine />}
        >
          <Button href="/business-growth-audit" variant="primary">
            Unlock Your Growth
          </Button>
          <Button href={BOOKING_URL} variant="secondary">
            Talk to Us →
          </Button>
        </CTASection>
      </main>
      <SiteFooter />
    </>
  );
}
