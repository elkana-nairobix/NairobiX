import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Faq } from "@/components/faq";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { HeroSystem } from "@/components/home/HeroSystem";
import { ScenarioShowcase } from "@/components/home/ScenarioShowcase";
import { ProcessLine } from "@/components/home/ProcessLine";
import { CASE_STUDIES, HERO_IMAGE } from "@/lib/site-data";
import { SOLUTIONS } from "@/lib/solutions";
import { homeMetadata } from "@/lib/seo";

export const metadata = homeMetadata();
const faqs = [
  { question: "What does NairobiX do?", answer: "NairobiX helps businesses grow and transform through marketing and technology, from focused projects to connected solutions." },
  { question: "Can you help with one specific challenge?", answer: "Yes. We can focus on a particular need or connect several capabilities where that makes sense for your business." },
  { question: "How do I know where to start?", answer: "Tell us what you are working on. We will discuss your needs and an appropriate next step with you." },
  { question: "What kinds of organizations do you work with?", answer: "We work with businesses and organizations of different sizes and industries, according to their needs." },
  { question: "How much does an engagement cost?", answer: "The cost depends on the scope and requirements. We discuss these with you before agreeing the work." },
];
const stages = [
  { step: "Understand", description: "We listen to your goals, challenges and context before defining the work." },
  { step: "Build", description: "We develop the strategy, experience or system your priorities call for." },
  { step: "Connect", description: "We bring the right people, channels and technologies together around the business." },
  { step: "Optimize", description: "We learn from results and refine what is working as your needs evolve." },
];

export default function HomePage() {
  return <><SiteHeader /><main id="main-content" className="bg-[#121212] text-white">
    <section data-nia-hide-launcher className="relative isolate overflow-hidden border-b border-white/10">
      <Image src={HERO_IMAGE.src} alt="" fill preload sizes="100vw" className="homepage-hero-photo object-cover object-center" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#030304] via-[#030304]/90 to-[#030304]/55" />
      <Container className="relative grid gap-14 py-20 sm:py-24 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:py-32">
        <div className="max-w-2xl"><Eyebrow>GROWTH &amp; DIGITAL TRANSFORMATION PARTNER</Eyebrow>
          <h1 className="mt-6 text-balance font-display text-5xl font-medium leading-[1.06] tracking-tight sm:text-6xl xl:text-7xl">Marketing and technology. <span className="text-[var(--color-primary)]">Connected for growth.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--text-secondary)]">NairobiX helps businesses grow and transform through marketing and technology. Together, we turn challenges into practical solutions that work across your business.</p>
          <div className="mt-9 flex flex-wrap gap-4"><Button href="/contact">Talk to us →</Button><Button href="/solutions" variant="secondary">Explore solutions →</Button></div>
        </div><HeroSystem />
      </Container>
    </section>
    <Section tone="warmth"><div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20"><div><Eyebrow>THE OPPORTUNITY</Eyebrow><Heading variant="display-md" className="mt-4">Good ideas work harder when the pieces connect.</Heading></div><div className="max-w-2xl space-y-5 text-lg leading-8 text-[var(--text-secondary)]"><p>Reaching the right audience is only part of the work. Your website, customer conversations, internal processes and information all shape what happens next.</p><p>We bring marketing and technology together around the needs of your business—whether you need a focused improvement or a more connected way of working.</p></div></div></Section>
    <Section tone="steel" border="top" id="solutions"><div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20"><div><Eyebrow>OUR SOLUTIONS</Eyebrow><Heading variant="display-md" className="mt-4">Two complementary disciplines. One business perspective.</Heading><p className="mt-5 max-w-md leading-7 text-[var(--text-secondary)]">Start with the challenge in front of you. We&apos;ll help identify the capabilities that make sense together.</p><Link href="/solutions" className="mt-7 inline-flex min-h-12 items-center font-semibold text-white hover:text-[var(--color-primary)]">Explore all solutions →</Link></div><div className="border-t border-white/20">{SOLUTIONS.map((solution, index) => <Link key={solution.id} href={`/solutions/${solution.id}`} className="group grid gap-2 border-b border-white/10 py-6 sm:grid-cols-[3rem_1fr] sm:gap-5"><span className="font-mono text-xs text-[var(--color-primary)]">0{index + 1}</span><div><p className="text-xs uppercase tracking-[.18em] text-white/50">{solution.pillar}</p><h3 className="mt-2 font-display text-2xl group-hover:text-[var(--color-primary)]">{solution.title} <span aria-hidden="true">↗</span></h3><p className="mt-2 max-w-xl leading-7 text-[var(--text-secondary)]">{solution.description}</p></div></Link>)}</div></div></Section>
    <Section tone="ink" border="top"><div className="mb-10 max-w-2xl"><Eyebrow>PUTTING IT TOGETHER</Eyebrow><Heading variant="display-md" className="mt-4">See how the work can connect.</Heading><p className="mt-4 leading-7 text-[var(--text-secondary)]">These illustrative scenarios show possible approaches, not client results.</p></div><ScenarioShowcase scenarios={CASE_STUDIES} /></Section>
    <Section tone="technical" border="top"><div className="mb-12 max-w-2xl"><Eyebrow>HOW WE WORK</Eyebrow><Heading variant="display-md" className="mt-4">A clear path from challenge to progress.</Heading><p className="mt-4 leading-7 text-[var(--text-secondary)]">The work is shaped around your requirements, with a practical approach from first conversation through ongoing improvement.</p></div><ProcessLine stages={stages} /></Section>
    <Section tone="core" border="top" id="faq"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20"><div><Eyebrow>QUESTIONS</Eyebrow><Heading variant="display-md" className="mt-4">A useful place to start.</Heading></div><Faq items={faqs} single /></div></Section>
    <Section tone="focus" border="top"><div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><div className="max-w-2xl"><Eyebrow>LET&apos;S GET STARTED</Eyebrow><Heading variant="display-md" className="mt-4">What would you like to make possible?</Heading><p className="mt-5 text-lg leading-8 text-[var(--text-secondary)]">Tell us what you&apos;re working on. We&apos;ll explore the next step together.</p></div><Button href="/contact">Talk to us →</Button></div></Section>
  </main><SiteFooter /></>;
}
