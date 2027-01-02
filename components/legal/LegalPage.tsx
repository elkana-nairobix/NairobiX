import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CookiePreferencesButton } from "@/components/privacy/CookieConsent";
import { CONTACT_EMAIL } from "@/lib/site-data";
import {
  LEGAL_DOCUMENTS,
  LEGAL_ORDER,
  type LegalDocumentKey,
} from "@/lib/legal/documents";
import { JsonLd } from "@/components/JsonLd";
import { webPageJsonLd } from "@/lib/structured-data";

type Section = { id: string; title: string; body: ReactNode };
const number = (i: number) => String(i + 1).padStart(2, "0");
const label = "font-mono text-xs uppercase tracking-[.15em]";
export function LegalPage({
  document,
  sections,
}: {
  document: LegalDocumentKey;
  sections: Section[];
}) {
  const doc = LEGAL_DOCUMENTS[document];
  const all: Section[] = [
    ...sections,
    {
      id: "contact",
      title: "Changes and contact",
      body: (
        <>
          <p>
            We update this{" "}
            {document === "terms"
              ? "document as our website or services change. Updates do not amend signed agreements."
              : "policy when our practices or legal obligations change."}{" "}
            The date above identifies this version.
          </p>
          <p>
            For questions{document !== "terms" ? " or privacy requests" : ""},
            email NairobiX at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {LEGAL_ORDER.filter((k) => k !== document).map((k) => (
              <Link key={k} href={LEGAL_DOCUMENTS[k].href}>
                {LEGAL_DOCUMENTS[k].title} ↗
              </Link>
            ))}
            <CookiePreferencesButton />
          </div>
        </>
      ),
    },
  ];
  const contents = (
    <nav aria-label="Document sections">
      <ol>
        {all.map(({ id, title }, i) => (
          <li key={id}>
            <a
              className="flex gap-4 py-2 text-sm hover:underline underline-offset-4"
              href={`#${id}`}
            >
              <span className="font-mono text-xs leading-5 text-[#805132]">
                {number(i)}
              </span>
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          name: doc.title,
          description: doc.summary,
          path: doc.href,
        })}
      />
      <SiteHeader />
      <main
        id="main-content"
        className="bg-[#eeeae2] text-[#201f1c] [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4"
      >
        <header className="bg-[#111] text-white pt-10 lg:pt-16">
          <Container>
            <div className="relative pb-7 lg:pb-10">
              <p className={label + " text-orange-400"}>Nairobi X / Legal</p>
              <h1 className="mt-6 font-display text-[clamp(2.1rem,6vw,5.25rem)] font-normal tracking-[-.05em] leading-[1.06]">
                {doc.title}
              </h1>
              <p className="mt-5 max-w-xl md:max-w-[72%] lg:max-w-xl text-base sm:text-lg text-white/75">
                {doc.summary}
              </p>
              <p className="mt-7 text-sm text-white/65">
                Last updated{" "}
                <time dateTime={doc.lastUpdatedISO} className="ml-2 text-white">
                  {doc.lastUpdated}
                </time>
              </p>
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                className="absolute right-0 -top-2 w-9 md:top-0 md:w-[16%] md:max-w-48"
              >
                <path
                  d="M0 10H190V200M10 0V190H200"
                  stroke="#fff"
                  strokeOpacity=".22"
                  fill="none"
                />
                <path
                  d="M10 190 190 10M55 10H190V145"
                  stroke="#f97316"
                  strokeWidth="13"
                  fill="none"
                />
              </svg>
            </div>
            <nav
              aria-label="Legal documents"
              className="flex items-stretch gap-3 sm:gap-10 border-t border-white/20 text-xs sm:text-base"
            >
              {LEGAL_ORDER.map((k) => (
                <Link
                  key={k}
                  href={LEGAL_DOCUMENTS[k].href}
                  aria-current={k === document ? "page" : undefined}
                  className="flex items-center py-4 border-b-[3px] border-transparent text-white/70 hover:text-white aria-[current=page]:border-orange-500 aria-[current=page]:text-white"
                >
                  {LEGAL_DOCUMENTS[k].title}
                </Link>
              ))}
            </nav>
          </Container>
        </header>
        <Container className="grid lg:grid-cols-[29%_1fr] gap-x-[9%] items-start pt-6 lg:pt-14 pb-16">
          <aside className="hidden lg:block sticky top-28 max-h-[calc(100dvh-8rem)] overflow-auto">
            <p className={label + " pb-4 mb-3 border-b border-black/25"}>
              Contents
            </p>
            {contents}
          </aside>
          <details className="lg:hidden border-b border-black/25 mb-8">
            <summary className="cursor-pointer py-3">Contents</summary>
            {contents}
          </details>
          <article aria-label={doc.title} className="max-w-[70ch] min-w-0 text-base sm:text-lg">
            {all.map(({ id, title, body }, i) => (
              <section
                id={id}
                key={id}
                tabIndex={-1}
                className="scroll-mt-28 border-t first:border-0 border-black/20 py-9 first:pt-0"
              >
                <h2 className="flex gap-4 items-baseline font-display text-3xl sm:text-[2.35rem] leading-tight tracking-tight">
                  <span className="text-sm font-mono text-[#99501c]">
                    {number(i)}
                  </span>
                  {title}
                </h2>
                <div className="mt-5 space-y-4 leading-[1.75] text-[#44413c] [&_a]:underline [&_button]:underline underline-offset-4 decoration-orange-700 [&_button]:cursor-pointer [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-2">
                  {body}
                </div>
              </section>
            ))}
          </article>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
