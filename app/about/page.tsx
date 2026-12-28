import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { GRAIN_DATA_URI } from "@/components/ui/ImageFrame";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { engagement } from "@/lib/navigation";
import { pageMetadata } from "@/lib/seo";
import { webPageJsonLd } from "@/lib/structured-data";
import styles from "./page.module.css";

const title = "About NairobiX | Growth & Digital Transformation Partner";
const description = "Learn about NairobiX, a Growth & Digital Transformation Partner bringing marketing and technology together to help businesses grow, operate smarter and transform.";
const path = "/about";
const base = pageMetadata({ title: "About NairobiX", description, path });

export const metadata: Metadata = {
  ...base,
  title: { absolute: title },
  description,
  openGraph: { ...base.openGraph, title, description },
  twitter: { ...base.twitter, title, description },
};

const principles = [
  ["Business first.", "We begin with what a business needs to achieve, not with a predetermined service or technology."],
  ["Purpose over complexity.", "We believe the right solution is the one that creates meaningful value, not necessarily the most complicated one."],
  ["Better together.", "We look beyond individual activities to understand how people, marketing, technology and operations can work together."],
  ["Progress is continuous.", "We believe businesses should be able to learn, adapt and improve as their needs evolve."],
];

function PerspectiveDiagram() {
  return (
    <svg className={styles.diagram} viewBox="0 0 560 404" fill="none" role="img"
      aria-label="Marketing and technology work together to support business progress.">
      <defs>
        <clipPath id="marketing-circle"><circle cx="174" cy="165" r="151" /></clipPath>
        <pattern id="intersection-lines" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
          <path d="M0 0V7" stroke="currentColor" strokeOpacity=".52" />
        </pattern>
      </defs>
      <g stroke="#ffffff" strokeOpacity=".18" strokeDasharray="2 6">
        <path d="M0 165H560M174 0V331M386 0V331" />
      </g>
      <g stroke="#989795">
        <circle cx="174" cy="165" r="151" />
        <circle cx="386" cy="165" r="151" />
      </g>
      <g clipPath="url(#marketing-circle)">
        <circle cx="386" cy="165" r="151" fill="currentColor" fillOpacity=".07" />
        <circle cx="386" cy="165" r="151" fill="url(#intersection-lines)" />
      </g>
      <path d="M280 57.46a151 151 0 0 1 0 215.08 151 151 0 0 1 0-215.08Z" stroke="currentColor" />
      <path d="M280 167v176m-9-10 9 10 9-10" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="280" cy="165" r="6" fill="currentColor" />
      <g fill="#fff" textAnchor="middle">
        <text x="133" y="149">Marketing</text>
        <text x="424" y="149">Technology</text>
        <text x="280" y="383" fill="currentColor" className={styles.outcome}>BUSINESS PROGRESS</text>
      </g>
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      <JsonLd data={{ ...webPageJsonLd({ name: title, description, path }), "@type": "AboutPage" }} />
      <SiteHeader />
      <main id="main-content" className={styles.story}>
        <section className={styles.hero}>
          <Image src="/images/photography/pexels-mukula-igavinchi-443985808-15496542.jpg"
            alt="Nairobi's skyline and expressway under an overcast sky." fill preload sizes="100vw" />
          <div aria-hidden className={styles.grain} style={{ backgroundImage: `url("${GRAIN_DATA_URI}")` }} />
          <Container className={styles.identity}>
            <div>
              <Eyebrow>ABOUT NAIROBIX</Eyebrow>
              <h1>Progress begins with a different perspective.</h1>
              <p>We are a Growth &amp; Digital Transformation Partner, bringing marketing and technology together to help businesses move forward.</p>
            </div>
            <div className={styles.captions}>
              <span>ROOTED IN NAIROBI</span>
              <span>MARKETING <b>×</b> TECHNOLOGY</span>
            </div>
          </Container>
        </section>

        <section className={styles.paper}>
          <Container className={styles.purpose}>
            <Reveal>
              <Eyebrow className={styles.lightLabel}>OUR PURPOSE</Eyebrow>
              <h2>Helping businesses move forward.</h2>
              <div className={styles.prose}>
                <p>Every business has ambitions. Reaching new customers, creating better experiences, improving operations or building something entirely new.</p>
                <p>But moving forward isn&apos;t always about doing more. It&apos;s about making the right decisions and bringing the right capabilities together.</p>
                <p>NairobiX exists to help businesses grow, operate smarter and transform through effective marketing and innovative technology solutions.</p>
              </div>
              <p className={styles.signature}>Meaningful progress. Built around your business.</p>
            </Reveal>
            <Reveal className={styles.portrait}>
              <Image src="/images/photography/pexels-a-darmel-7710088.jpg"
                alt="A professional arranging handwritten notes on a planning board." fill
                sizes="(min-width: 1280px) 510px, (min-width: 800px) 42vw, 100vw" />
            </Reveal>
          </Container>
        </section>

        <section className={styles.perspective}>
          <Container>
            <Reveal>
              <Eyebrow>OUR PERSPECTIVE</Eyebrow>
              <h2>Marketing and technology belong together.</h2>
              <p className={styles.subtitle}>Different disciplines. Complementary capabilities. A shared purpose.</p>
            </Reveal>
            <div className={styles.pillars}>
              <Reveal><PerspectiveDiagram /></Reveal>
              <div>
                <div className={styles.discipline}>
                  <p>01 — MARKETING</p>
                  <h3>Creating opportunities.</h3>
                  <p>Helping businesses reach the right people, build stronger relationships and create meaningful demand.</p>
                </div>
                <div className={styles.discipline}>
                  <p>02 — TECHNOLOGY</p>
                  <h3>Building possibilities.</h3>
                  <p>Creating better digital experiences, smarter processes and systems that support business ambitions.</p>
                </div>
              </div>
            </div>
            <div className={styles.bridge}>
              <p>Each can create value independently. Together, they can help businesses achieve more.</p>
              <Link href="/solutions" className="group inline-flex min-h-11 items-center gap-3 font-medium hover:text-[var(--color-primary)]">
                Explore our solutions <ArrowUpRight aria-hidden className="text-[var(--color-primary)] motion-safe:transition-transform motion-safe:group-hover:translate-x-1" size={20} />
              </Link>
            </div>
          </Container>
        </section>

        <section id="how-we-work" className={styles.guides}>
          <Container>
            <Reveal>
              <Eyebrow>WHAT GUIDES US</Eyebrow>
              <h2>The thinking behind the work.</h2>
            </Reveal>
            <ol>
              {principles.map(([name, detail], index) => (
                <li key={name}>
                  <span aria-hidden>0{index + 1}</span>
                  <h3>{name}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className={styles.roots}>
          <Image src="/images/photography/nairobi-skyline.webp" alt="A view across Nairobi’s tree-lined city centre." fill sizes="100vw" />
          <Container>
            <Reveal className={styles.cityCopy}>
              <Eyebrow>OUR ROOTS</Eyebrow>
              <h2>Rooted in Nairobi. <span>Open to possibilities everywhere.</span></h2>
              <div className={styles.prose}>
                <p>Nairobi is part of our identity — a city shaped by ambition, creativity, enterprise and constant change.</p>
                <p>That perspective informs how we approach business challenges: with curiosity, adaptability and an appreciation for different ways of working.</p>
                <p>Our approach is not limited to a particular industry, business size or market. It begins with the business and where it wants to go.</p>
              </div>
            </Reveal>
          </Container>
        </section>

        <section className={styles.paper}>
          <Container className={styles.future}>
            <div>
              <Eyebrow className={styles.lightLabel}>LOOKING AHEAD</Eyebrow>
              <h2>The future is something we build.</h2>
              <p className={styles.prose}>We want to see more businesses equipped to grow, adapt and make the most of what&apos;s possible through marketing and technology.</p>
              <Button href={engagement.href} className="mt-8 gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">
                {engagement.label} <ArrowUpRight aria-hidden size={18} />
              </Button>
            </div>
            <Reveal>
              <svg aria-hidden viewBox="0 0 200 110" fill="none">
                <path d="M15 110 L175 30 M15 80 L145 15" stroke="#bbb4a9" strokeWidth=".6" />
                <path d="M15 95 L175 15 M110 15 H175 V80" stroke="var(--color-primary)" strokeWidth="1.2" />
              </svg>
            </Reveal>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
