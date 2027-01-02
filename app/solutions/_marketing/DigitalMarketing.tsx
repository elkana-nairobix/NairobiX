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
import { Capabilities } from "./Capabilities";
import { Campaign } from "./Campaign";
import s from "./marketing.module.css";

const path = "/solutions/digital-marketing";
const title = "Digital Marketing Services";
const description = "Reach the right customers with NairobiX's digital marketing services, including marketing strategy, social media, paid advertising, SEO and customer engagement.";
export const marketingMetadata = pageMetadata({ title, description, path });
const start = engagement.href + "?solution=digital-marketing";

const objectives = [
  ["Build awareness.", "Introduce your business to the right audiences."],
  ["Generate opportunities.", "Encourage relevant enquiries and customer interest."],
  ["Support sales.", "Create marketing experiences that encourage purchasing decisions."],
  ["Strengthen relationships.", "Stay relevant beyond the first interaction."],
];

const steps = [
  ["Understand", "Learn about your business, customers, objectives and existing marketing activities."],
  ["Build", "Develop the strategy, campaigns, content and creative assets required."],
  ["Connect", "Align marketing channels with relevant customer experiences and business systems."],
  ["Optimize", "Review performance, identify opportunities and refine the approach."],
];

const measures = [
  ["Visibility", "Reach and search presence."],
  ["Engagement", "Relevant audience interactions."],
  ["Acquisition", "Enquiries and customer actions."],
  ["Efficiency", "Cost and campaign performance."],
];

const tools = [
  ["Google Ads", "hero/icons/google-ads"],
  ["Meta Ads", "meta"],
  ["Google Analytics", "hero/icons/analytics"],
  ["Google Search Console", "hero/icons/search-console"],
];

const questions = [
  ["Can I engage NairobiX for a specific marketing service?", "Yes. We can work on a defined requirement, such as advertising, SEO or content, or develop a broader marketing approach based on your objectives."],
  ["How much does digital marketing cost?", "Costs depend on the scope, channels, creative requirements and level of ongoing support. We discuss your requirements before proposing an approach and associated costs."],
  ["Is advertising spend included?", "Advertising budgets and service fees are identified separately in the proposed scope, so you understand where your investment goes."],
  ["Can you work with our existing marketing accounts?", "Yes, where appropriate. We review existing accounts, assets and activities before recommending changes, using authorized access."],
  ["How long does it take to see results?", "Timing depends on the channel, market, starting position and objectives. Paid campaigns and organic search typically operate on different timelines."],
  ["How will we know whether our marketing is working?", "We agree on relevant performance measures based on your objectives and use available data to review progress and guide improvements."],
].map(([question, answer]) => ({question, answer}));

function Start() {
  return <Button href={start}>Get started <ArrowUpRight className="ml-3" size={19} aria-hidden/></Button>;
}

export function DigitalMarketing() {
  return <>
    <JsonLd data={webPageJsonLd({ name: title, description, path })}/>
    <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }, { name: "Digital Marketing", path }])}/>
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "Service", name: title, description, url: SITE_URL + path,
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    }}/>
    <JsonLd data={faqPageJsonLd(questions)}/>
    <SiteHeader/>
    <main id="main-content" className={s.page}>
      <section className={s.hero}>
        <Image fill loading="eager" fetchPriority="high" sizes="100vw" src="/images/solutions/content-studio.webp" alt="A creator setting up her phone and studio light for a recording."/>
        <Container>
          <div className={s.lead}>
            <p className={s.label}>Marketing / Digital Marketing</p>
            <h1>Be seen.<br/>Be relevant.<br/>Be chosen<span>.</span></h1>
            <p>Digital marketing that connects your business with the right people and turns interest into meaningful opportunities.</p>
            <div className={s.actions}><Start/><a href="#capabilities">Explore our capabilities <ArrowDown size={18} aria-hidden/></a></div>
          </div>
          <div className={s.strip}>
            {["Strategy","Creativity","Performance"].map((word,i)=><div key={word}><span>0{i+1}</span>{word}</div>)}
          </div>
        </Container>
      </section>

      <section className={s.paper}>
        <Container className={s.perspective}>
          <div>
            <p className={s.label}>Our perspective</p>
            <h2>Attention is everywhere.<br/>Relevance makes the difference.</h2>
            <p>Marketing is not simply about being visible. It&apos;s about being understood, remembered and considered by the people who matter to your business.</p>
            <p>We bring strategy, creativity and technology together to make every marketing effort more purposeful.</p>
          </div>
          <div className={s.city}>
            <Image fill sizes="(min-width:960px) 37vw,100vw" src="/images/photography/nairobi-skyline.webp" alt="Nairobi skyline."/>
            <ArrowUpRight aria-hidden strokeWidth={1.2}/>
          </div>
        </Container>
      </section>

      <section id="capabilities" className={s.dark}>
        <Container>
          <p className={s.label}>Our capabilities</p>
          <h2>Everything with a purpose.</h2>
          <p>Explore the marketing capabilities that can support your business objectives.</p>
          <Capabilities/>
          <Link href={start} className={s.link}>Discuss your marketing needs <ArrowUpRight aria-hidden size={19}/></Link>
        </Container>
      </section>

      <section className={s.paper}>
        <Container>
          <p className={s.label}>Marketing in motion</p>
          <h2>One idea. Many touchpoints.</h2>
          <p>A consistent message can take different forms depending on where and how your customers discover your business.</p>
          <Campaign/>
        </Container>
      </section>

      <section className={s.dark}>
        <Container>
          <p className={s.label}>Your business objectives</p>
          <h2>Different ambitions. The right approach.</h2>
          <div className={s.goals}>
            <div><Image fill sizes="(min-width:960px) 42vw,100vw" src="/images/photography/home-acquire-grow.webp" alt="Customers browsing a clothing stall."/></div>
            <ol>{objectives.map(([name,copy],i)=><li key={name}>
              <span className={s.number}>0{i+1}</span><div><h3>{name}</h3><p>{copy}</p></div>
            </li>)}</ol>
          </div>
        </Container>
      </section>

      <section className={s.paper}>
        <Container>
          <p className={s.label}>Our approach</p>
          <h2>Creative thinking. Clear direction.</h2>
          <ol className={s.steps}>{steps.map(([name,copy],i)=><li key={name}>
            <span className={s.number}>0{i+1}</span><h3>{name}</h3><p>{copy}</p>
          </li>)}</ol>
          <div className={s.measure}>
            <div><h3>Measure what matters.</h3><p>Success measures are selected according to your business objectives.</p></div>
            <dl>{measures.map(([name,copy])=><div key={name}><dt>{name}</dt><dd>{copy}</dd></div>)}</dl>
          </div>
          <div className={s.tools}>
            <div><p className={s.label}>Platforms &amp; technology</p><h3>The right tools for the objective.</h3></div>
            <ul>{tools.map(([name,logo])=><li key={name}>
              <Image width={54} height={34} src={`/images/technology/${logo}.svg`} alt=""/>{name}
            </li>)}</ul>
          </div>
        </Container>
      </section>

      <section className={s.dark}>
        <Container className={s.questions}>
          <div><p className={s.label}>Common questions</p><h2>Before we get started.</h2></div>
          <div className={faq.list}>
            {questions.map(({question,answer},i)=><details key={question}>
              <summary><span aria-hidden className="font-mono text-xs">0{i+1}</span>{question}<span aria-hidden className={faq.indicator}/></summary>
              <div className={faq.answer}><p>{answer}</p></div>
            </details>)}
          </div>
          <div>Have another question? <OpenChatButton className={s.link} aria-haspopup="dialog">Ask Nia <ArrowUpRight size={18} aria-hidden/></OpenChatButton></div>
        </Container>
      </section>

      <section className={s.close}>
        <Image fill sizes="(max-width:700px) 100vw, 57vw" src="/images/photography/executive-portrait.webp" alt=""/>
        <Container>
          <p className={s.label}>Your next move</p>
          <h2>Let&apos;s give your business more reasons to be chosen.</h2>
          <p>Tell us what you want to achieve. We&apos;ll explore the right marketing approach for your business.</p>
          <Start/>
        </Container>
      </section>
      <Container as="nav" className={s.related}>
        <p className={s.label}>Explore related solutions</p>
        {pillars[1].links.map(({label,href})=><Link href={href} key={href}>{label}<ArrowUpRight size={18} aria-hidden/></Link>)}
      </Container>
    </main>
    <SiteFooter/>
  </>;
}
