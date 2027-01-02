import { engagement } from "@/lib/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Faq } from "@/components/faq";
import { BOOKING_URL, CONTACT_EMAIL, FAQS } from "@/lib/site-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { OpenChatButton } from "@/components/open-chat-button";
import { ContactForm } from "@/components/forms/contact-form";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { GRAIN_DATA_URI } from "@/components/ui/ImageFrame";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { faqPageJsonLd, webPageJsonLd } from "@/lib/structured-data";

const TITLE = "Contact: Start a Conversation";
const DESCRIPTION =
  "Tell NairobiX what is slowing growth or what you are trying to build. Discuss a project, book a consultation, or send a general enquiry.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/contact" });

const LABEL = "font-mono text-[10px] uppercase tracking-[0.2em]";

// Conversion hierarchy: Project enquiry (primary) → Consultation → general enquiry.
const PATHS = [
  {
    number: "01",
    kind: "Recommended first step",
    title: "Discuss a project",
    forWho: "For businesses that want to clarify priorities and explore practical improvements.",
    what: "Tell us about a marketing or technology need, or ask for help deciding where to begin.",
    cta: engagement.label,
    href: engagement.href,
    primary: true,
  },
  {
    number: "02",
    kind: "Direct conversation",
    title: "Business Growth Consultation",
    forWho: "For businesses ready to discuss a specific challenge or opportunity.",
    what: "Choose a time for a focused conversation with the team about what you're working on.",
    cta: "Book a consultation",
    href: BOOKING_URL,
    primary: false,
  },
  {
    number: "03",
    kind: "Other",
    title: "General enquiry",
    forWho: "For general questions and other enquiries.",
    what: "A short message to the team, routed to the right person.",
    cta: "Send a message",
    href: "#enquiry",
    primary: false,
  },
];

// What happens after a general enquiry — no response time is promised.
const NEXT_STEPS = [
  "We receive your message and its context.",
  "NairobiX reviews the enquiry.",
  "We identify the appropriate next step.",
  "You move to the relevant assessment, consultation or conversation.",
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ name: TITLE, description: DESCRIPTION, path: "/contact" })} />
      <JsonLd data={faqPageJsonLd(FAQS)} />
      <SiteHeader />
      <main id="main-content" className="bg-[#070707] text-white">
        {/* 01 — Hero */}
        <section className="relative isolate overflow-hidden border-b border-white/10 [--section-bg:#070707]">
          <div className="pointer-events-none absolute inset-0">
            <Image
              src="/images/photography/contact page S2.jpg"
              alt="A team shares ideas around a table during a business meeting."
              fill
              loading="eager" fetchPriority="high"
              sizes="100vw"
              className="object-cover object-[72%_center] brightness-[0.68] saturate-[0.82] sm:object-[58%_center] lg:object-[center_46%]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#070707]/95 via-[#070707]/78 to-[#070707]/25 sm:from-[#070707] sm:via-[#070707]/86 sm:to-[#070707]/42" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#070707]/95 via-[#070707]/10 to-[#070707]/10 sm:from-[#070707] sm:via-[#070707]/20 sm:to-[#070707]/40" />
            <div aria-hidden="true" className="absolute inset-0 opacity-[0.05] mix-blend-overlay" style={{ backgroundImage: `url("${GRAIN_DATA_URI}")` }} />
          </div>
          <Container className="relative z-10 py-14 sm:py-20 lg:py-24">
            <div className="max-w-2xl">
              <Eyebrow>NAIROBIX · CONTACT</Eyebrow>
              <Heading as="h1" variant="display-lg" className="mt-5 max-w-2xl">
                Let&apos;s talk.
              </Heading>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--text-secondary)]">
                Have a question or enquiry?<br />
                Whether you&apos;d like more information about NairobiX, discuss a potential collaboration, or simply get in touch, send us a message.
              </p>
              <dl className="mt-12 grid max-w-xl gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div>
                  <dt className={`${LABEL} text-white/45`}>Email</dt>
                  <dd className="mt-2">
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-base font-medium text-white hover:text-[var(--color-primary)]">
                      {CONTACT_EMAIL}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className={`${LABEL} text-white/45`}>Based in</dt>
                  <dd className="mt-2 text-base font-medium text-white">Nairobi, Kenya</dd>
                </div>
              </dl>
            </div>
          </Container>
        </section>

        {/* 02 — Three ways to start */}
        <Section tone="core" spacing="lead">
          <div className="max-w-2xl">
            <Eyebrow>WAYS TO START</Eyebrow>
            <Heading variant="display-md" className="mt-4">
              Choose the conversation that fits where you are.
            </Heading>
          </div>
          <ol className="mt-10 grid border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-white/10">
            {PATHS.map((path) => (
              <li key={path.number} className="relative flex flex-col border-b border-white/10 py-7 last:border-b-0 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0">
                {path.primary ? (
                  <span aria-hidden="true" className="absolute -top-px left-0 h-[2px] w-24 bg-[var(--color-primary)] md:w-[calc(100%-2rem)]" />
                ) : null}
                <p className={`${LABEL} ${path.primary ? "text-[var(--color-primary)]" : "text-white/45"}`}>
                  Path {path.number} · {path.kind}
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-white">{path.title}</h3>
                <p className="mt-2.5 text-base leading-7 text-white/80">{path.forWho}</p>
                <p className="mt-2 text-sm leading-6 text-white/55">{path.what}</p>
                <div className="mt-auto pt-6">
                  <Link
                    href={path.href}
                    className={`group inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold transition ${
                      path.primary
                        ? "bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:bg-[var(--color-primary-strong)]"
                        : "border border-white/15 text-white hover:border-white/30 hover:bg-white/[0.04]"
                    }`}
                  >
                    {path.cta}
                    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                      {path.href.startsWith("#") ? "↓" : "→"}
                    </span>
                  </Link>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[var(--text-secondary)]">
            Introducing a business or looking for help on a client project?{" "}
            <Link className="text-white underline decoration-orange-500 underline-offset-4" href="/partnership">Explore the Opportunity Network</Link>.
          </p>
        </Section>

        {/* 03 — General enquiry: what happens next, beside the form */}
        <Section tone="graphite" id="enquiry" className="scroll-mt-[72px]">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Eyebrow>START A CONVERSATION</Eyebrow>
              <Heading variant="display-md" className="mt-4">
                Send us a message.
              </Heading>
              <p className="mt-5 text-base leading-7 text-[var(--text-secondary)]">
                A few details and a little context are enough.
              </p>
              <div className="mt-10">
                <p className={`${LABEL} text-white/50`}>What happens next</p>
                <ol className="mt-5 space-y-5">
                  {NEXT_STEPS.map((step, i) => (
                    <li key={step} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3">
                      <span className="font-mono text-xs leading-6 text-[var(--color-primary)]">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[15px] leading-6 text-white/80">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <dl className="mt-10 grid gap-5 border-t border-white/10 pt-6 text-sm sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <dt className={`${LABEL} text-white/45`}>Email</dt>
                  <dd className="mt-2">
                    <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-white hover:text-[var(--color-primary)]">
                      {CONTACT_EMAIL}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className={`${LABEL} text-white/45`}>Based in</dt>
                  <dd className="mt-2 font-medium text-white">Nairobi, Kenya</dd>
                </div>
                <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
                  <dt className={`${LABEL} text-white/45`}>Prefer to talk first?</dt>
                  <dd className="mt-2">
                    <OpenChatButton className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[var(--color-primary)]">
                      Talk to Nia <span aria-hidden="true">→</span>
                    </OpenChatButton>
                  </dd>
                </div>
              </dl>
            </div>
            <div className="border border-white/10 bg-[#171513] p-6 sm:p-8 lg:p-10">
              <ContactForm />
            </div>
          </div>
        </Section>

        {/* 04 — Before you reach out: context beside the questions */}
        <Section tone="core" border="top">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Eyebrow>BEFORE YOU REACH OUT</Eyebrow>
              <Heading as="h2" variant="display-md" className="mt-4">
                Common questions
              </Heading>
              <p className="mt-5 text-base leading-7 text-[var(--text-secondary)]">
                You may already have a specific requirement, or you may simply know that something in the business
                needs to work better. These are some of the questions we hear most often.
              </p>
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-sm text-white/60">Still unsure where to start?</p>
                <Link
                  href={engagement.href}
                  className="group mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] hover:text-white"
                >
                  {engagement.label}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>
            <Faq items={FAQS} single />
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
