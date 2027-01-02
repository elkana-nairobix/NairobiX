import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { engagement } from "@/lib/navigation";
import { pageMetadata } from "@/lib/seo";
import { webPageJsonLd } from "@/lib/structured-data";
import { AskNia, Journey } from "./Journey";
import { Catalogue } from "./Catalogue";
import s from "./solutions.module.css";

const title = "Marketing & Technology Solutions";
const description = "Explore NairobiX's digital marketing, web and digital solutions, AI and automation, and CRM and business systems. Find the right solution for your business.";
const path = "/solutions";

export const metadata = pageMetadata({ title, description, path });

const approaches = [
  ["A specific project.", "A website, campaign, automation or system implementation with a defined objective."],
  ["Ongoing support.", "Continued marketing, technical support and optimization as your business evolves."],
  ["A connected partnership.", "Marketing and technology capabilities working together towards broader business objectives."],
];

function Perspective() {
  return (
    <svg className={s.perspective} viewBox="0 0 560 350" fill="none" stroke="#929399" aria-hidden>
      <path opacity=".5" strokeDasharray="3 5" d="M10 302H550M12 54H552M482 8V345M72 12V340M8 340 550 12"/>
      <g strokeWidth=".85">
        {Array.from({length: 10}, (_, i) => (
          <path key={i} transform={`translate(${i*39} ${-i*23.6})`}
            opacity={.24+i*.067} d="M34 228H130V324M34 228V324H130" />
        ))}
      </g>
      <path opacity=".78" d="M34 228 385 15.6M130 324 481 111.6M34 324 385 111.6"/>
      <path className={s.draw} pathLength="1" d="M34 324 482 53H304M482 53V231" stroke="var(--color-primary)" strokeWidth="3"/>
    </svg>
  );
}

function Motif({ index }: { index: number }) {
  return (
    <svg width="142" viewBox="0 0 160 92" aria-hidden fill="none" stroke="#919193">
      <path strokeDasharray="2 4" opacity=".6" d="M0 46H158M74 0V92"/>
      {Array.from({length: 7}, (_, i) => (
        <g key={i} opacity={.4+i*.09}>
          {index === 0 && <rect x={35+i*6} y={7+i*6} width={78-i*12} height={78-i*12}/>}
          {index === 1 && <ellipse cx="74" cy="46" rx="48" ry="26" transform={`rotate(${i*12-36} 74 46)`}/>}
          {index === 2 && <path transform={`translate(${i*6} 0)`} d="M8 46 56 10 104 46 56 82Z"/>}
        </g>
      ))}
      <path stroke="var(--color-primary)" strokeWidth="2" d={[
        "M74 46 121 2H98M121 2V25",
        "M26 46a48 26 0 0 1 96 0l-10-10m10 10 9-11",
        "M44 46 74 23.5 104 46 74 68.5Z",
      ][index]}/>
    </svg>
  );
}

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ name: title, description, path })} />
      <SiteHeader />
      <main id="main-content" className={s.page}>
        <section className={s.hero}>
          <Container>
            <div className={s.lead}>
              <div>
                <p className={s.label}>NairobiX · Solutions</p>
                <h1>Your ambition.<br /><span>Our capabilities.</span></h1>
                <p>Marketing and technology solutions built around what your business wants to achieve.</p>
                <a className={s.action} href="#solutions">Explore our solutions <ArrowDown aria-hidden size={19}/></a>
              </div>
              <Perspective />
            </div>
            <div className={s.pillars}>
              <div><span className={s.label}>01 / Marketing</span>Create opportunities.</div>
              <div><span className={s.label}>02 / Technology</span>Build possibilities.</div>
            </div>
          </Container>
        </section>

        <section id="solutions" tabIndex={-1} className={s.catalogue}>
          <Container>
            <p className={s.label}>Our solutions</p>
            <h2>Expertise with purpose.</h2>
            <Catalogue />
          </Container>
        </section>

        <section className={s.paper}>
          <Container>
            <p className={s.label}>The bigger picture</p>
            <h2>Good solutions work.<br />Connected solutions can do more.</h2>
            <p>Explore how marketing and technology can work together across a business journey.</p>
            <Journey />
            <p className={s.summary}>Start with one solution or bring several together. The right approach depends on your business.</p>
          </Container>
        </section>

        <section className={s.work}>
          <Container>
            <p className={s.label}>Working together</p>
            <h2>The right approach starts with your business.</h2>
            <p>Engage us for a specific requirement or a broader business ambition.</p>
            <ol>
              {approaches.map(([name, detail], i) => (
                <li key={name}>
                  <Motif index={i}/>
                  <h3><span className={s.label}>0{i+1}</span>{name}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className={s.close}>
          <Image fill sizes="(min-width: 760px) 70vw, 100vw" alt="A man carrying a sewing machine through a busy market." src="/images/photography/home-acquire-grow.webp"/>
          <Container className="relative">
            <p className={s.label}>Your next step</p>
            <h2>What would you<br />like to achieve?</h2>
            <p>Tell us what you have in mind. We&apos;ll explore the right solution for your business.</p>
            <Button href={engagement.href} className="mt-7 gap-3">{engagement.label}<ArrowUpRight size={18} aria-hidden/></Button>
            <div className={s.assist}>
              <p>Not sure which solution you need?<br />Explore your options with Nia.</p>
              <AskNia/>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
