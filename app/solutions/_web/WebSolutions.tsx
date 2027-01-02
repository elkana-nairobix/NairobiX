import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { OpenChatButton } from "@/components/open-chat-button";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { breadcrumbJsonLd, faqPageJsonLd, webPageJsonLd } from "@/lib/structured-data";
import { engagement, pillars } from "@/lib/navigation";
import faq from "@/components/home/HomeFaq.module.css";
import { TECHNOLOGY_PREVIEW } from "@/lib/site-data";
import { Exhibition, Craft } from "./Exhibition";
import s from "./web.module.css";

const path = "/solutions/web-digital-solutions";
const title = "Web & Digital Solutions";
const description = "NairobiX designs and develops websites, e-commerce experiences, web applications and digital platforms built around your business.";
export const webMetadata = pageMetadata({ title, description, path });
const tools = TECHNOLOGY_PREVIEW.filter(tool => ["Next.js","React","Figma","Shopify","WordPress","Tailwind CSS"].includes(tool.name));
const principles = [
  ["Design","Visual clarity","Every element has a purpose."],
  ["Experience","Ease of use","Built around real people."],
  ["Engineering","Built to work","Responsive and maintainable."],
];
const steps = [
  ["Understand","Define the purpose, users and business requirements."],
  ["Build","Design and develop the right digital experience."],
  ["Connect","Integrate relevant tools, information and business processes."],
  ["Optimize","Test, refine and support ongoing improvements."],
];
const questions = [
  ["Can you redesign our existing website?","Yes. We can review your existing website and recommend improvements or a complete redesign according to your requirements."],
  ["Do you build more than websites?","Yes. Our capabilities include e-commerce, web applications, digital platforms and portals."],
  ["How much does a digital project cost?","Costs depend on the scope, functionality, design requirements and integrations involved. We discuss your requirements before proposing an approach."],
  ["How long will my project take?","Timelines are agreed according to the complexity and requirements of your project."],
  ["Will I be able to manage my website?","Where appropriate, we provide content management functionality and handover guidance."],
  ["Do you provide ongoing maintenance and support?","Ongoing support and improvements can be arranged according to your business requirements."],
].map(([question,answer]) => ({question,answer}));

function Start() {
  return <Button href={engagement.href + "?solution=web-digital-solutions"}>Get started <ArrowUpRight className="ml-3" size={19} aria-hidden/></Button>;
}

export function WebSolutions() {
  return <>
    <JsonLd data={webPageJsonLd({ name:title, description, path })}/>
    <JsonLd data={breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Solutions",path:"/solutions"},{name:title,path}])}/>
    <JsonLd data={{
      "@context":"https://schema.org", "@type":"Service", name:title, description, url:SITE_URL + path,
      provider:{"@type":"Organization",name:SITE_NAME,url:SITE_URL},
    }}/>
    <JsonLd data={faqPageJsonLd(questions)}/>
    <SiteHeader/>
    <main id="main-content" className={s.page}>
      <section>
        <Container>
          <div className={s.hero}>
            <div>
              <p className={s.label}>Technology / Web &amp; Digital Solutions</p>
              <h1>Built with purpose.<br/>Designed to perform<span>.</span></h1>
              <p>Websites, applications and digital platforms built around your business.</p>
              <div className={s.actions}><Start/><a href="#build">Explore what we build <ArrowDown size={18} aria-hidden/></a></div>
            </div>
            <div className={s.studio}>
              <Image fill loading="eager" fetchPriority="high" sizes="(max-width:760px) 100vw, 44vw" alt="Reviewing hand-drawn interface layouts on a whiteboard." src="/images/photography/pexels-divinetechygirl-1181345.jpg"/>
            </div>
          </div>
          <div className={s.strip}>
            {["Design","Engineering","Experience"].map((name,i) => <div key={name}><span>0{i+1} /</span> {name}</div>)}
          </div>
        </Container>
      </section>
      <section className={s.paper}>
        <Container className={s.pair}>
          <div className={s.desk}>
            <Image fill sizes="(max-width:760px) 100vw, 42vw" src="/images/solutions/web-design-workspace.webp" alt="Designing a site across laptop and desktop displays."/>
            <ArrowUpRight strokeWidth={1.2} aria-hidden/>
          </div>
          <div>
            <p className={s.label}>Our perspective</p>
            <h2>Looking good is only the beginning.</h2>
            <p>A great digital experience should be as useful as it is beautiful.</p>
            <p>We bring design and engineering together to create experiences that serve real people and meaningful business needs.</p>
          </div>
        </Container>
      </section>
      <section className={s.ink} id="build">
        <Container>
          <p className={s.label}>What we build</p>
          <h2>More than a website.</h2>
          <p>Digital experiences built around the way your business works.</p>
          <Exhibition/>
        </Container>
      </section>
      <section className={s.paper}>
        <Container>
          <p className={s.label}>Digital craftsmanship</p>
          <h2>Every detail matters.</h2>
          <p>Thoughtful design. Intuitive experiences. Reliable engineering.</p>
          <Craft/>
          <div className={s.principles}>
            {principles.map(([name,heading,copy],i) => <div key={name}>
              <span className={s.label}>0{i+1} / {name}</span><h3>{heading}</h3>{copy}
            </div>)}
          </div>
        </Container>
      </section>
      <section className={s.ink}>
        <Container className={s.work}>
          <div>
            <p className={s.label}>Built with purpose</p>
            <h2>We believe in what we build.</h2>
            <h3>The NairobiX digital experience.</h3>
            <p>Our own website brings together design, digital technology and customer experience.</p>
            <Link className={s.link} href="/#in-practice">In Practice <ArrowUpRight aria-hidden size={19}/></Link>
          </div>
          <figure>
            <Image width={1280} height={800} sizes="(max-width:760px) 80vw, 45vw" src="/images/solutions/web/solutions.webp" alt="NairobiX Solutions on desktop."/>
            <Image width={390} height={844} sizes="(max-width:760px) 24vw, 14vw" src="/images/solutions/web/request.webp" alt="Mobile enquiry with Web & Digital Solutions selected."/>
            <figcaption>Solution discovery / Guided enquiry</figcaption>
          </figure>
        </Container>
      </section>
      <section className={s.paper}>
        <Container>
          <p className={s.label}>Our approach</p>
          <h2>From possibility to reality.</h2>
          <ol className={s.steps}>{steps.map(([name,copy],i) => <li key={name}>
            <span className={s.label}>0{i+1}</span><h3>{name}</h3><p>{copy}</p>
          </li>)}</ol>
          <p className={s.quality}>We plan for responsive design, accessibility, performance and security, with maintainable code and integrations that fit your business.</p>
          <div className={s.tech}>
            <div><p className={s.label}>Technology</p><h3>The right technology for the job.</h3>
              <p>Technology is selected according to your requirements.</p></div>
            <ul>{tools.map(({name,logo}) => <li key={name}><Image width={33} height={33} src={logo} alt=""/>{name}</li>)}</ul>
          </div>
        </Container>
      </section>
      <section className={s.ink}>
        <Container className={s.questions}>
          <div><p className={s.label}>Common questions</p><h2>Before we build.</h2></div>
          <div className={faq.list}>
            {questions.map(({question,answer},i) => <details key={question}>
              <summary><span aria-hidden className="font-mono text-xs">0{i+1}</span>{question}<span aria-hidden className={faq.indicator}/></summary>
              <div className={faq.answer}><p>{answer}</p></div>
            </details>)}
          </div>
          <div>Have another question? <OpenChatButton className={s.link} aria-haspopup="dialog">Ask Nia <ArrowUpRight size={18} aria-hidden/></OpenChatButton></div>
        </Container>
      </section>
      <section className={s.end}>
        <Container>
          <div className={s.close}>
            <div>
              <p className={s.label}>Your next move</p>
              <h2>What would you like to build?</h2>
              <p>Tell us what you have in mind. Together, we can explore the right digital solution for your business.</p>
              <Start/>
            </div>
            <svg viewBox="0 0 400 280" fill="none" aria-hidden>
              <path d="M0 20H400M0 260H400M70 0V280M310 0V280M50 280L330 0M70 20L310 260" stroke="#ffffff46"/>
              {[0,1,2,3].map(i => <path key={i} d="M70 260L310 20H125M310 20V205" transform={`translate(${-i*18} ${i*18})`}
                stroke="currentColor" strokeWidth={i ? 1 : 8} opacity={1-i*.22}/>)}
            </svg>
          </div>
          <nav aria-label="Related solutions" className={s.related}>
            <p className={s.label}>Explore related solutions</p>
            {pillars.flatMap(p => p.links).filter(item => item.href !== path).map(({label,href}) =>
              <Link href={href} key={href}>{label}<ArrowUpRight size={18} aria-hidden/></Link>)}
          </nav>
        </Container>
      </section>
    </main>
    <SiteFooter/>
  </>;
}
