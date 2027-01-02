import Image from "next/image";
import { Compass, MessagesSquare, ScanSearch } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { engagement } from "@/lib/navigation";
import { initialSolutions } from "@/lib/engagement";
import { pageMetadata } from "@/lib/seo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RequestForm } from "./RequestForm";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: engagement.label,
  path: engagement.href,
  description: "Tell NairobiX about your business and what you want to achieve. Get started with marketing, technology and digital transformation solutions.",
});

const nextSteps = [
  { Icon: ScanSearch, title: "We understand.", body: "We review your requirements and learn more about your business." },
  { Icon: Compass, title: "We explore.", body: "We identify relevant opportunities across marketing and technology." },
  { Icon: MessagesSquare, title: "We connect.", body: "We get in touch to discuss the right way forward." },
];

export default async function GetStartedPage({ searchParams }: PageProps<"/get-started">) {
  const selected = initialSolutions((await searchParams).solution);
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-[#09090b] text-white">
        <section className={styles.split}>
          <div className={styles.photo}>
            {/* Existing library, cottonbro studio, Pexels 8571684 */}
            <Image src="/images/photography/pexels-cottonbro-8571684.jpg" alt="" fill loading="eager" fetchPriority="high"
              sizes="(min-width: 1440px) 700px, (min-width: 900px) 48vw, 100vw" />
            <div className={styles.intro}>
              <Eyebrow className="font-mono">GET STARTED</Eyebrow>
              <h1>Great things start with an idea.</h1>
              <p>Tell us what you have in mind. Together, we can explore what&apos;s possible for your business.</p>
              <svg aria-hidden="true" viewBox="0 0 200 110" fill="none">
                <path d="M15 110 L175 30 M15 80 L145 15" stroke="#666" strokeWidth=".7" />
                <path d="M15 95 L175 15 M110 15 H175 V80" stroke="var(--color-primary)" strokeWidth="1.3" />
              </svg>
              <p className={styles.caption}>MARKETING. TECHNOLOGY. POSSIBILITIES.</p>
            </div>
          </div>
          <RequestForm key={selected.join()} initial={selected} />
        </section>
        <section className="border-t border-white/10 bg-[#101012]">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
            <Eyebrow className="font-mono">WHAT HAPPENS NEXT</Eyebrow>
            <h2 className="mt-4 font-display text-3xl tracking-tight sm:text-4xl">From your idea to the right approach.</h2>
            <ol className="mt-8 grid divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
              {nextSteps.map(({ Icon, title, body }, index) => (
                <li key={title} className="py-6 first:pt-0 last:pb-0 md:px-8 md:py-0 md:first:pl-0 md:last:pr-0">
                  <span className="flex items-center gap-3 font-mono text-xs text-[var(--color-primary)]">
                    <Icon size={23} strokeWidth={1.4} aria-hidden /> 0{index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-2xl">{title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-white/75">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
