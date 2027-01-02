import { solutionPath } from "@/lib/solution-path";
import { engagement } from "@/lib/navigation";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import styles from "./SolutionShowcase.module.css";

// Historical keys still identify individual showcase artwork.
const offerings = [
  {
    pillar: "MARKETING",
    title: "Digital Marketing",
    statement: "Reach the right customers.",
    slug: "digital-marketing",
    photo: "content-studio",
    position: "54% 60%",
  },
  {
    pillar: "TECHNOLOGY",
    title: "Web & Digital Solutions",
    statement: "Build better digital experiences.",
    slug: "web-digital-solutions",
    photo: "web-design-workspace",
    position: "34% 48%",
  },
  {
    pillar: "TECHNOLOGY",
    title: "AI & Automation",
    statement: "Make everyday work smarter.",
    slug: "ai-solutions",
    photo: "voice-assistant",
    position: "44% 24%",
  },
  {
    pillar: "TECHNOLOGY",
    title: "CRM & Business Systems",
    statement: "Connect your business operations.",
    slug: "crm-sales",
    photo: "dispatch-tablet",
    position: "47% 45%",
  },
];

function Arrow() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 16 16 4M5 4h11v11" />
    </svg>
  );
}

export function SolutionShowcase({ standalone = false }: { standalone?: boolean }) {
  const CardTitle = standalone ? "h2" : "h3";
  return (
    <Section tone="steel" spacing="compact" border="top" seam="node" id="solutions" className={styles.section}>
      <div className={styles.layout}>
        <header>
          <Eyebrow>OUR SOLUTIONS</Eyebrow>
          <Heading as={standalone ? "h1" : "h2"} variant="display-md" className="mt-4 text-balance">
            {standalone ? "Marketing and technology solutions" : "Solutions for your business."}
          </Heading>
          {standalone && (
            <p className="mt-5 max-w-xl leading-7 text-[var(--text-secondary)]">
              Choose a solution for a specific need or connect your marketing with the technology behind it.
              For example, a campaign can bring people to your website, where an enquiry goes straight to your CRM for follow-up.
            </p>
          )}
        </header>
        <div className={styles.grid}>
          {offerings.map(({ pillar, title, statement, slug, photo, position }, index) => (
            <Reveal key={slug} delay={index * 55}>
              <Link href={solutionPath(slug)} className={styles.panel}>
                <Image
                  fill
                  src={`/images/solutions/${photo}.webp`}
                  alt=""
                  sizes="(min-width: 1280px) 598px, (min-width: 768px) 48vw, 100vw"
                  style={{ objectPosition: position }}
                />
                {slug === "ai-solutions" && (
                  <svg aria-hidden="true" className={styles.voice} viewBox="0 0 104 40">
                    <path
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      d="M2 19v2 M7 17v6 M12 13v14 M17 16v8 M22 10v20 M27 4v32 M32 12v16 M37 16v8 M42 18v4 M47 14v12 M52 9v22 M57 13v14 M62 17v6 M67 11v18 M72 6v28 M77 14v12 M82 17v6 M87 15v10 M92 18v4 M97 19v2"
                    />
                  </svg>
                )}
                <span className={styles.arrow}><Arrow /></span>
                <div className={styles.copy}>
                  <span className="font-mono text-[10px] tracking-[0.18em]">{pillar}</span>
                  <CardTitle className="mt-2 font-display font-medium tracking-tight">{title}</CardTitle>
                  <p className="mt-2 text-sm leading-5 text-white/90 sm:text-base">{statement}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <Link href={standalone ? engagement.href : "/solutions"} className={styles.all}>
          {standalone ? engagement.label : "View all solutions"} <Arrow />
        </Link>
      </div>
    </Section>
  );
}
