import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactForm } from "@/components/forms/contact-form";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { CONTACT_EMAIL, BOOKING_URL } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Talk to us", description: "Tell NairobiX what you are working on and start a conversation about the right next step.", path: "/contact" });

export default function ContactPage() {
  return <><SiteHeader /><main id="main-content" className="bg-[#070707] text-white">
    <Section tone="warmth" id="enquiry">
      <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <Eyebrow>START A CONVERSATION</Eyebrow>
          <Heading as="h1" variant="display-lg" className="mt-5">Let&apos;s talk about what&apos;s next.</Heading>
          <p className="mt-6 max-w-lg text-lg leading-8 text-[var(--text-secondary)]">Tell us what you are working on, the challenge you are facing, or the opportunity you want to explore. You don&apos;t need a finished brief to begin.</p>
          <div className="mt-10 border-t border-white/10 pt-7">
            <h2 className="font-display text-2xl">What happens next?</h2>
            <p className="mt-3 max-w-md leading-7 text-[var(--text-secondary)]">We review your message, consider what you need and get in touch about an appropriate next step.</p>
            <p className="mt-6 text-sm text-white/70">Prefer to choose a time? <Link href={BOOKING_URL} className="font-semibold text-white underline decoration-[var(--color-primary)] underline-offset-4">Book a consultation</Link>.</p>
            <p className="mt-4 text-sm text-white/70">Or email <a className="text-white underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
          </div>
        </div>
        <div className="border border-white/10 bg-[#171513] p-6 sm:p-8 lg:p-10"><ContactForm /></div>
      </div>
    </Section>
  </main><SiteFooter /></>;
}
