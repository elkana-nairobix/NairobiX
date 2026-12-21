import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { webPageJsonLd } from "@/lib/structured-data";

const TITLE = "Talk to Us";
const DESCRIPTION =
  "Choose a time for a 30-minute online consultation with NairobiX. Let's talk about your business and where you want to take it.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/book" });

const MONO = "font-mono text-[10px] uppercase tracking-[0.2em]";

export default function BookPage() {

  return (
    <>
      <JsonLd data={webPageJsonLd({ name: TITLE, description: DESCRIPTION, path: "/book" })} />
      <SiteHeader />
      <main id="main-content" className="bg-[#070707] text-white">
        <section className="border-b border-white/10">
          <Container className="grid gap-12 py-10 sm:py-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:py-20">
            <div className="lg:sticky lg:top-32 lg:self-start lg:pt-5">
              <Eyebrow>NAIROBIX / CONSULTATION</Eyebrow>
              <Heading as="h1" variant="display-lg" className="mt-6 max-w-xl">
                A better conversation starts here.
              </Heading>
              <p className="mt-6 max-w-md text-base leading-7 text-[var(--text-secondary)] sm:text-lg sm:leading-8">
                Choose a time that works for you. Let&apos;s talk about your business and where you want to take it.
              </p>
              <dl className="mt-10 grid grid-cols-3 border-y border-white/10 py-5">
                {[
                  ["Duration", "30 minutes"],
                  ["Format", "Online"],
                  ["Timezone", "EAT · UTC+3"],
                ].map(([term, value]) => (
                  <div key={term} className="pr-2 sm:pr-4">
                    <dt className={`${MONO} text-white/40`}>{term}</dt>
                    <dd className="mt-2 text-xs font-medium leading-5 text-white sm:text-sm">{value}</dd>
                  </div>
                ))}
              </dl>
              <div aria-hidden="true" className="mt-8 flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.18em] text-white/30">
                <span className="h-px w-8 bg-[var(--color-primary)]" /> Nairobi · East Africa
              </div>
            </div>
            <BookingFlow />
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
