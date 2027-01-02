import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { engagement } from "@/lib/navigation";
import { pageMetadata } from "@/lib/seo";
import { webPageJsonLd } from "@/lib/structured-data";
import { Intersection, Standards } from "./Studies";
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

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 200 110" fill="none" className={styles.arrow}>
      <path d="M15 110 175 30 M15 80 145 15 M175 0V105 M90 15H200" stroke="currentColor" opacity=".35" strokeWidth=".45" />
      <path pathLength="1" d="M15 95 175 15 M110 15H175V80" stroke="var(--color-primary)" strokeWidth="1.25" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      <JsonLd data={{ ...webPageJsonLd({ name: title, description, path }), "@type": "AboutPage" }} />
      <SiteHeader />
      <main id="main-content" className={styles.story}>
        <section>
          <div className={styles.hero}>
            <Image src="/images/photography/pexels-mukula-igavinchi-443985808-15496542.jpg"
              alt="Nairobi Expressway curving through the city beneath an overcast sky." fill loading="eager" fetchPriority="high" sizes="100vw" />
            <Container className="relative">
              <div className={styles.panel}>
                <Eyebrow className={styles.label}>NAIROBIX · ABOUT</Eyebrow>
                <h1>Progress begins<br /> with a different<br /> perspective.<Arrow /></h1>
                <p>Growth &amp; Digital Transformation Partner.</p>
                <p>Bringing marketing and technology together to help businesses move forward.</p>
              </div>
            </Container>
          </div>
          <Container className={styles.strip}>
            <div><Eyebrow className={styles.label}>Our roots</Eyebrow>Nairobi, Kenya.</div>
            <div><Eyebrow className={styles.label}>Our disciplines</Eyebrow>Marketing &amp; Technology.</div>
            <div><Eyebrow className={styles.label}>Our focus</Eyebrow>Business progress.</div>
            <a href="#who" aria-label="Discover who we are">
              <svg aria-hidden width="24" height="38" fill="none" stroke="currentColor"><path d="M12 1V36M3 27l9 9 9-9"/></svg>
            </a>
          </Container>
        </section>

        <section id="who" className={styles.paper}>
          <Container className={styles.feature}>
            <div>
              <Eyebrow className={styles.label}>Who we are</Eyebrow>
              <h2>Business at the heart.<br />Possibility at the centre.</h2>
            </div>
            <Reveal className={styles.portrait}>
              <Image src="/images/photography/pexels-a-darmel-7710088.jpg" fill
                alt="A professional arranging handwritten notes on a planning board."
                sizes="(min-width: 1280px) 475px, (min-width: 760px) 40vw, 100vw" />
            </Reveal>
            <div className={styles.copy}>
              <p>NairobiX is a Growth &amp; Digital Transformation Partner built around a simple belief: businesses deserve solutions that reflect their ambitions.</p>
              <p>We bring marketing and technology together to help businesses reach customers, create better experiences and operate smarter.</p>
              <p>From a business taking its first digital steps to one transforming the way it operates, our starting point is always the business itself.</p>
              <hr />
              <Eyebrow className={styles.label}>Our purpose</Eyebrow>
              <h3>To help businesses grow, operate smarter and transform.</h3>
            </div>
          </Container>
        </section>

        <section className={styles.dark}>
          <Container>
            <Eyebrow className={styles.label}>The Intersection</Eyebrow>
            <h2>Where marketing meets technology.</h2>
            <p>Two disciplines. A broader perspective on business.</p>
            <Intersection />
            <Link href="/solutions" className={styles.link}>
              Explore our solutions <ArrowUpRight aria-hidden size={20} />
            </Link>
          </Container>
        </section>

        <section id="how-we-work" className={styles.paper}>
          <Container>
            <Eyebrow className={styles.label}>The NairobiX Standard</Eyebrow>
            <h2>Good work is never an accident.</h2>
            <p>The principles that guide how we think, design and build.</p>
            <Standards />
          </Container>
        </section>

        <section className={styles.roots}>
          <Image src="/images/photography/nairobi-skyline.webp" alt="Nairobi city centre rising above a canopy of trees." fill sizes="100vw" />
          <Container className="relative">
            <Eyebrow className={styles.label}>Our roots</Eyebrow>
            <h2>Rooted in Nairobi.<br />Open to the world.</h2>
            <h3>A city that never stops imagining what&apos;s next.</h3>
            <div className={styles.copy}>
              <p>Nairobi is part of our identity. Its ambition, creativity and entrepreneurial spirit inspire how we approach business and technology.</p>
              <p>Our thinking is not confined to a particular industry, business size or geographical market.</p>
            </div>
            <p className={styles.geo}>NAIROBI · KENYA / 1.29° S · 36.82° E</p>
          </Container>
        </section>

        <section className={styles.paper}>
          <Container className={styles.future}>
            <div>
              <Eyebrow className={styles.label}>Looking ahead</Eyebrow>
              <h2>The future is<br /> something we build.</h2>
              <p>Better experiences. Smarter businesses. New possibilities.</p>
              <p>Let&apos;s explore what&apos;s next for your business.</p>
              <Button href={engagement.href} className="mt-8 gap-3">
                {engagement.label} <ArrowUpRight aria-hidden size={18} />
              </Button>
            </div>
            <Reveal><Arrow /></Reveal>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
