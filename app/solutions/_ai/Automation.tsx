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
import { NiaMark } from "@/components/nia/NiaMark";
import { Exhibition } from "./Exhibition";
import { Day } from "./Day";
import s from "./ai.module.css";

const path = "/solutions/ai-automation";
const title = "AI & Automation Solutions";
const description =
  "NairobiX helps businesses work smarter through AI assistants, business process automation, intelligent workflows and connected business applications.";
export const automationMetadata = pageMetadata({ title, description, path });
const steps = [
  [
    "Understand",
    "Identify repetitive work and meaningful opportunities for improvement.",
    "Human oversight",
    "People remain involved in important decisions.",
  ],
  [
    "Build",
    "Design intelligent solutions around clear tasks and business rules.",
    "Information protection",
    "Appropriate access and data handling.",
  ],
  [
    "Connect",
    "Integrate relevant applications, information and workflows.",
    "Reliable workflows",
    "Validation and exception handling.",
  ],
  [
    "Optimize",
    "Test reliability, review outcomes and refine the experience.",
    "Visibility and control",
    "Reviewable and traceable actions.",
  ],
];
const platforms = [
  [
    "Artificial intelligence",
    ["OpenAI", "showcase/openai.svg"],
    ["Claude", "hero/icons/claude.png"],
    ["Gemini", "hero/icons/gemini.png"],
  ],
  [
    "Automation",
    ["n8n", "hero/icons/n8n.svg"],
    ["Make", "hero/icons/make.svg"],
    ["Zapier", "hero/icons/zapier.svg"],
  ],
  [
    "Connected business",
    ["Zoho", "showcase/zoho.svg"],
    ["WhatsApp", "showcase/whatsapp.svg"],
  ],
] as const;
const questions = [
  [
    "Where can AI and automation help my business?",
    "Common opportunities include customer assistance, repetitive administration, document processing and connecting business applications. The right starting point depends on how your business works.",
  ],
  [
    "Do we need to replace our existing systems?",
    "Not necessarily. Where suitable, we integrate with the applications and systems your business already uses.",
  ],
  [
    "Can AI make mistakes?",
    "Yes. Appropriate knowledge sources, validation, testing and human review help reduce risks and manage errors.",
  ],
  [
    "Will our team remain in control?",
    "We define which tasks can be automated and where human decisions, permissions or approvals are required.",
  ],
  [
    "How is our business information protected?",
    "Data handling, access permissions, retention and platform requirements are considered when designing the solution.",
  ],
  [
    "How much does AI and automation cost?",
    "Costs depend on workflow complexity, integrations, technology usage and ongoing support requirements.",
  ],
].map(([question, answer]) => ({ question, answer }));
function Start() {
  return (
    <Button href={engagement.href + "?solution=ai-automation"}>
      Get started <ArrowUpRight size={19} className="ml-3" aria-hidden />
    </Button>
  );
}
export function Automation() {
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
                <p className={s.label}>Technology / AI &amp; Automation</p>
                <h1>
                  Less repetition.
                  <br />
                  <em>More possibility.</em>
                </h1>
                <p>
                  Practical AI and automation that help your business work
                  smarter, serve customers better and simplify everyday
                  operations.
                </p>
                <div className={s.actions}>
                  <Start />
                  <a href="#capabilities">
                    Explore our capabilities <ArrowDown size={18} />
                  </a>
                </div>
              </div>
              <div className={s.photo}>
                <Image
                  src="/images/photography/pexels-a-darmel-7710088.jpg"
                  alt="A professional reviewing handwritten notes on a planning board"
                  fill
                  sizes="(max-width: 740px) 100vw, 45vw"
                  loading="eager" fetchPriority="high"
                />
              </div>
            </div>
            <div className={s.strip}>
              {["Intelligence", "Automation", "Integration"].map((x, i) => (
                <span key={x}>
                  <b>0{i + 1} /</b> {x}
                </span>
              ))}
            </div>
          </Container>
        </section>
        <section className={s.paper}>
          <Container className={s.split}>
            <div className={s.team}>
              <Image
                src="/images/photography/pexels-pavel-danilyuk-7654609 (1).jpg"
                alt="Colleagues comparing paperwork beside a laptop"
                fill
                sizes="(max-width: 740px) 100vw, 38vw"
              />
            </div>
            <div>
              <p className={s.label}>Our perspective</p>
              <h2>Technology should make work more human.</h2>
              <p>
                Not every task needs your team’s attention. And not every
                decision should be left to technology.
              </p>
              <p>
                We build intelligent solutions that handle routine work, support
                better decisions and give people more room to focus on what
                matters.
              </p>
              <div className={s.signature}>
                <ArrowUpRight size={48} />
                Intelligence with purpose.
                <br />
                People at the centre.
              </div>
            </div>
          </Container>
        </section>
        <section id="capabilities">
          <Container>
            <p className={s.label}>Our capabilities</p>
            <h2>Intelligence, where it matters.</h2>
            <p>
              Explore practical ways AI and automation could support your
              business.
            </p>
            <Exhibition />
            <p className={s.disclosure}>
              Interactive illustrative experiences. Not client projects or live
              commercial systems.
            </p>
          </Container>
        </section>
        <section className={s.paper}>
          <Container>
            <p className={s.label}>Intelligence in action</p>
            <h2>A working day, reimagined.</h2>
            <p>One customer enquiry. Two ways of working.</p>
            <Day />
            <p className={s.disclosure}>
              Interactive simulation. No emails, customer records or tasks are
              actually created.
            </p>
            <div className={s.roles}>
              <div>
                <small>Technology</small>
                <h3>Handles routine work.</h3>Information extraction,
                organization and preparation.
              </div>
              <div>
                <small>People</small>
                <h3>Retain important decisions.</h3>Judgement, commitments and
                approvals.
              </div>
            </div>
          </Container>
        </section>
        <section>
          <Container className={s.split}>
            <div>
              <p className={s.label}>Intelligence in practice</p>
              <h2>Meet Nia.</h2>
              <p>
                Built for the NairobiX experience, Nia helps visitors explore
                our solutions and find relevant information.
              </p>
              <p>
                An example of how intelligent assistance can become part of a
                business’s digital experience.
              </p>
              <OpenChatButton className={s.link} aria-haspopup="dialog">
                Experience Nia <ArrowUpRight size={18} />
              </OpenChatButton>
            </div>
            <div className={s.nia}>
              <div>
                <NiaMark width={34} height={34} /> Nia{" "}
                <small>Illustrative preview</small>
              </div>
              <p>Where could automation help my business?</p>
              <p>
                Think about the last customer enquiry you received. Did someone
                copy the details into another system or set a follow-up reminder
                by hand? Those are two places we could start.
              </p>
              <div>
                <small>Built for NairobiX</small> Internal digital experience
              </div>
            </div>
          </Container>
        </section>
        <section className={s.paper}>
          <Container>
            <p className={s.label}>Our approach</p>
            <h2>
              Start with the work.
              <br />
              Not the technology.
            </h2>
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
                <p className={s.label}>Responsible intelligence</p>
                <h3>Smarter systems. Human direction.</h3>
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
                <h3>The right intelligence for the requirement.</h3>Technology
                selected around your business, not the other way around.
              </div>
              <div className={s.platforms}>
                {platforms.map(([group, ...tools]) => (
                  <div className={s.tools} key={group}>
                    <small>{group}</small>
                    {tools.map(([name, file]) => (
                      <span key={name}>
                        <Image
                          alt=""
                          width={32}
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
              <h2>Before we get started.</h2>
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
                <h2>What could work smarter in your business?</h2>
                <p>
                  Tell us how your business works today. Together, we can
                  explore what could work better tomorrow.
                </p>
                <Start />
              </div>
              <div className={s.photo}>
                <Image
                  src="/images/photography/pexels-kaypics-27926809.jpg"
                  alt="A vendor arranging fresh produce at a market stall"
                  fill
                  sizes="(max-width:740px) 100vw, 42vw"
                />
              </div>
            </div>
            <nav aria-label="Related solutions" className={s.related}>
              <p className={s.label}>Explore related solutions</p>
              {pillars
                .flatMap((p) => p.links)
                .filter(
                  (item) =>
                    !item.href.endsWith("/ai-solutions") && item.href !== path,
                )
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
