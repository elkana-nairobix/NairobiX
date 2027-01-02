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
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  webPageJsonLd,
} from "@/lib/structured-data";
import { engagement, pillars } from "@/lib/navigation";
import faq from "@/components/home/HomeFaq.module.css";
import { Workspace } from "./Workspace";
import s from "./crm.module.css";

const path = "/solutions/crm-business-systems";
const title = "CRM & Business Systems";
const description =
  "NairobiX helps businesses manage customer relationships, connect operations and organize business information through CRM implementation, business management systems and integrations.";
export const metadata = pageMetadata({ title, description, path });
const steps = [
  [
    "Understand",
    "Understand your customer relationships, business processes, existing information and team requirements.",
    "Reliable information",
    "Data quality, migration and validation.",
  ],
  [
    "Build",
    "Configure the right system, organize information and establish clear responsibilities.",
    "Appropriate access",
    "Permissions, responsibilities and control.",
  ],
  [
    "Connect",
    "Bring relevant applications, business records and operational processes together.",
    "Team adoption",
    "Training, documentation and usable interfaces.",
  ],
  [
    "Optimize",
    "Support adoption, review how the system is used and refine it as requirements evolve.",
    "Room to evolve",
    "Maintainable configurations and ongoing improvement.",
  ],
];
const platforms = [
  [
    "Customer relationships",
    ["Zoho CRM", "hero/icons/zoho-crm.png"],
    ["HubSpot", "showcase/hubspot.svg"],
    ["Salesforce", "hero/icons/salesforce.png"],
  ],
  ["Business management", ["Zoho One", "hero/icons/zoho-one.png"]],
  [
    "Connected applications",
    ["Microsoft 365", "hero/icons/microsoft-365.svg"],
    ["n8n", "hero/icons/n8n.svg"],
  ],
] as const;
const activities = [
  [
    "Managing relationships.",
    "Clients · Projects · Appointments.",
    "/images/solutions/crm/5673481.webp",
    "A consultant reviewing documents with two people across a table",
  ],
  [
    "Managing transactions.",
    "Customers · Orders · Inventory.",
    "/images/photography/pexels-spoton-pos-2160258094-37594420.jpg",
    "Processing a transaction at a counter",
  ],
  [
    "Managing digital services.",
    "Accounts · Subscriptions · Support.",
    "/images/photography/pexels-divinetechygirl-1181745.jpg",
    "Colleagues collaborating on a video call",
  ],
];
const questions = [
  [
    "What is the difference between CRM and business management systems?",
    "CRM focuses primarily on customer relationships and sales. Business management systems can also support projects, orders, inventory and everyday operations.",
  ],
  [
    "Can you work with our existing systems?",
    "Where suitable, we can improve, configure or integrate your existing applications instead of replacing them unnecessarily.",
  ],
  [
    "Can you migrate our existing business information?",
    "We can plan and implement supported data migrations, considering data quality, compatibility, security and validation.",
  ],
  [
    "Can the system be customized for our business?",
    "We configure supported systems around your processes, information requirements and team responsibilities.",
  ],
  [
    "Will our team receive training and support?",
    "Training, documentation and ongoing support can be included according to the agreed implementation requirements.",
  ],
  [
    "How much does implementation cost?",
    "Costs depend on software licensing, customization, migration, integrations, training and ongoing support.",
  ],
].map(([question, answer]) => ({ question, answer }));
function Start() {
  return (
    <Button href={engagement.href + "?solution=crm-business-systems"}>
      Get started <ArrowUpRight size={19} className="ml-3" aria-hidden />
    </Button>
  );
}
export default function Crm() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ name: title, description, path })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
          { name: title, path },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: title,
          description,
          url: SITE_URL + path,
          provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        }}
      />
      <JsonLd data={faqPageJsonLd(questions)} />
      <SiteHeader />
      <main id="main-content" className={s.page}>
        <section>
          <Container>
            <div className={s.hero}>
              <div>
                <p className={s.label}>
                  Technology / CRM &amp; Business Systems
                </p>
                <h1>
                  Bring your business
                  <br />
                  <em>together.</em>
                </h1>
                <p>
                  Connected systems that help you manage customer relationships,
                  organize business operations and see the bigger picture.
                </p>
                <div className={s.actions}>
                  <Start />
                  <a href="#capabilities">
                    Explore our capabilities <ArrowDown size={18} />
                  </a>
                </div>
              </div>
              <div className={s.heroPic}>
                <Image
                  src="/images/solutions/crm/9430884.webp"
                  alt="A team discussing plans around a worktable in a sunlit studio"
                  fill
                  sizes="(max-width: 760px) 100vw, 46vw"
                  loading="eager" fetchPriority="high"
                />
              </div>
            </div>
            <div className={s.strip}>
              {["Relationships", "Operations", "Visibility"].map((x, i) => (
                <span key={x}>
                  <b>0{i + 1} /</b> {x}
                </span>
              ))}
            </div>
          </Container>
        </section>
        <section className={s.paper}>
          <Container className={s.intro}>
            <div>
              <p className={s.label}>Our perspective</p>
              <h2>Better business begins with a clearer picture.</h2>
              <p>
                Your customers, people and processes are already connected by
                the work they do.
              </p>
              <p>
                Your systems should reflect that connection. We bring
                information and business activities together so your teams can
                work with greater clarity and control.
              </p>
            </div>
            <div className={s.plans}>
              <Image
                src="/images/solutions/crm/7731400.webp"
                alt="Colleagues working through the details of a printed agreement"
                fill
                sizes="(max-width:760px) 100vw, 36vw"
              />
            </div>
            <div className={s.signature}>
              <ArrowUpRight size={60} strokeWidth={1.3} />
              <small>
                Connected information.
                <br />
                Better coordination.
              </small>
            </div>
          </Container>
        </section>
        <Workspace />
        <section>
          <Container>
            <p className={s.label}>Built around your business</p>
            <h2>Your business is not a template.</h2>
            <p>
              Different businesses need different systems. We configure
              technology around the way you work.
            </p>
            <div className={s.gallery}>
              {activities.map(([title, copy, src, alt], i) => (
                <figure key={title}>
                  <div>
                    <Image
                      fill
                      src={src}
                      alt={alt}
                      sizes={
                        i === 0
                          ? "(max-width:760px) 100vw, 50vw"
                          : "(max-width:760px) 100vw, 28vw"
                      }
                    />
                  </div>
                  <figcaption>
                    <h3>{title}</h3>
                    {copy}
                  </figcaption>
                </figure>
              ))}
              <div>
                <ArrowUpRight size={80} strokeWidth={1.2} />
                <h3>Managing everyday work.</h3>Teams · Projects ·
                Responsibilities · Reporting.
              </div>
            </div>
          </Container>
        </section>
        <section className={s.paper}>
          <Container>
            <p className={s.label}>Our approach</p>
            <h2>Built around the way you work.</h2>
            <div className={s.steps}>
              {steps.map(([key, text], i) => (
                <div key={key}>
                  <span>
                    0{i + 1}
                    <ArrowUpRight />
                  </span>
                  <h3>{key}</h3>
                  {text}
                </div>
              ))}
            </div>
            <div className={s.band}>
              <div>
                <p className={s.label}>Built for everyday use</p>
                <h3>Good systems need more than good software.</h3>
              </div>
              <div className={s.principles}>
                {steps.map(([, , key, text]) => (
                  <div key={key}>
                    <b>{key}</b>
                    {text}
                  </div>
                ))}
              </div>
            </div>
            <div className={s.band}>
              <div>
                <p className={s.label}>Platforms &amp; technology</p>
                <h3>The right systems for your business.</h3>Technology selected
                around your requirements, existing applications and long-term
                needs.
                <p className={s.note}>
                  We use Zoho CRM. The other platforms shown are examples we can
                  evaluate with you.
                </p>
              </div>
              <div className={s.platforms}>
                {platforms.map(([group, ...tools]) => (
                  <div className={s.tools} key={group}>
                    <small>{group}</small>
                    {tools.map(([name, file]) => (
                      <span key={name}>
                        <Image
                          alt=""
                          width={38}
                          height={26}
                          src={"/images/technology/" + file}
                        />
                        {name}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>
        <section>
          <Container className={s.questions}>
            <div>
              <p className={s.label}>Common questions</p>
              <h2>Before we connect your business.</h2>
            </div>
            <div className={faq.list}>
              {questions.map(({ question, answer }, i) => (
                <details key={question}>
                  <summary>
                    <span aria-hidden className="font-mono text-xs">
                      0{i + 1}
                    </span>
                    {question}
                    <span aria-hidden className={faq.indicator} />
                  </summary>
                  <div className={faq.answer}>
                    <p>{answer}</p>
                  </div>
                </details>
              ))}
            </div>
            <div>
              Have another question?{" "}
              <OpenChatButton className={s.link} aria-haspopup="dialog">
                Ask Nia <ArrowUpRight size={18} aria-hidden />
              </OpenChatButton>
            </div>
          </Container>
        </section>
        <section className={s.end}>
          <Container>
            <div className={s.close}>
              <div>
                <p className={s.label}>Your next move</p>
                <h2>What could work better together?</h2>
                <p>
                  Tell us how your business works. Together, we can explore the
                  right systems to bring it all together.
                </p>
                <Start />
              </div>
              <div className={s.photo}>
                <Image
                  src="/images/solutions/crm/8554065.webp"
                  alt="Colleagues walking together through a glass-lined workplace"
                  fill
                  sizes="100vw"
                />
              </div>
            </div>
            <nav aria-label="Related solutions" className={s.related}>
              <p className={s.label}>Explore related solutions</p>
              {pillars
                .flatMap((p) => p.links)
                .filter((item) => item.href !== path)
                .map(({ label, href }) => (
                  <Link href={href} key={href}>
                    {label}
                    <ArrowUpRight size={18} aria-hidden />
                  </Link>
                ))}
            </nav>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
