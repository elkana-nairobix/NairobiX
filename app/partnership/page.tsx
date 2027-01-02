import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Faq } from "@/components/faq";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/ui/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { faqPageJsonLd, webPageJsonLd } from "@/lib/structured-data";
import { pillars } from "@/lib/navigation";
import { Examples } from "./Examples";
import editorial from "../solutions/solutions.module.css";
import s from "./network.module.css";

const title = "Opportunity Network";
const description = "Partner with NairobiX through business referrals and existing client projects. Connect your business relationships with Marketing and Technology solutions.";
const path = "/partnership";
export const metadata = pageMetadata({ title, description, path });

const routes = [
  {
    name: "Referral partnerships",
    lead: "You make the introduction.",
    copy: "Know a business that needs marketing or technology support? With their permission, introduce us. NairobiX explores the brief, prepares a proposal and manages any work the business agrees to.",
    href: "/partner?interest=referrals", action: "Apply for referrals",
  },
  {
    name: "Client partnerships",
    lead: "You bring us into a project.",
    copy: "Extend what you can offer a client you already serve. NairobiX can take on a defined part of the work as a subcontractor, deliver alongside you or work under your brand by agreement.",
    href: "/partner?interest=projects", action: "Apply for client projects",
  },
];
const process = [
  ["Apply", "Tell us about your work, the businesses you know and how you could collaborate."],
  ["Review", "We check your background, relationships and fit with our capabilities. We may ask for more information."],
  ["Agree", "If there’s a fit, we discuss verification, client ownership, responsibilities and commercial terms."],
  ["Collaborate", "After approval and agreement, introduce a business or bring NairobiX into a client project."],
];
const questions = [
  { question: "Who can apply?", answer: "Individuals and organizations can apply. What matters is your relationship with businesses, your authority to act and a realistic way to introduce or support a client." },
  { question: "Do I need a project ready today?", answer: "No. If you have established relationships, describe the kinds of businesses you work with and the needs you expect to encounter." },
  { question: "Can I choose both pathways?", answer: "Yes. Select Both on the application. You might refer one business directly and bring NairobiX into another client’s project." },
  { question: "How are fees and payments agreed?", answer: "We discuss any referral compensation, eligibility and payment conditions separately. For client projects, we agree pricing, deliverables and payment responsibilities for the specific scope." },
  { question: "Can NairobiX deliver under my brand?", answer: "We can consider white-label delivery where the scope, client permissions and our capacity allow it. We agree who communicates with the client, how work is presented and what stays confidential before starting." },
  { question: "Does applying guarantee approval?", answer: "No. We review every application individually. Approval requires verification and agreement on terms. Applying does not guarantee work, payment or access to a workspace." },
];

// Two distinct routes converge into NairobiX’s upward arrow.
function Convergence() {
  return (
    <svg className={s.drawing} viewBox="0 0 540 430" role="img" aria-labelledby="routes-title">
      <title id="routes-title">Introductions and existing client projects connect with NairobiX’s Marketing and Technology capabilities.</title>
      <g fill="none">
        <path stroke="#fff" opacity=".26" strokeDasharray="3 6" d="M16 117H517M16 354H517M266 40V397M486 23V397M20 400 506 14"/>
        {Array.from({ length: 18 }, (_, i) => (
          <g key={i} strokeWidth="1.1" opacity={.28 + i * .04}>
            <path d={`M20 ${117 + i * 3} C170 ${117 + i * 3} 154 ${282 + i * 3} 286 ${212 + i * 3} L486 ${52 + i * 3}`} stroke="#f3f0ea" />
            <path d={`M20 ${303 + i * 3} C174 ${303 + i * 3} 210 ${322 + i * 2} 306 ${246 + i * 2} L486 ${102 + i * 2}`} stroke="var(--color-primary)" />
          </g>
        ))}
        <path d="M354 52H486V184" stroke="var(--color-primary)" strokeWidth="8"/>
        <path className={s.signal} pathLength="1" d="M20 354C174 354 210 356 306 280L486 136" stroke="var(--color-primary)" strokeWidth="3"/>
      </g>
      <g fill="currentColor" fontSize="18">
        <text x="20" y="97">01 / Introduction</text>
        <text x="20" y="390">02 / Client project</text>
        <text x="500" y="294" textAnchor="end" fontSize="32" fontWeight="600">Nairobi<tspan fill="var(--color-primary)">X</tspan></text>
        <text x="500" y="327" textAnchor="end">Marketing + Technology</text>
      </g>
    </svg>
  );
}

export default function PartnershipPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ name: title, description, path })} />
      <JsonLd data={faqPageJsonLd(questions)} />
      <SiteHeader />
      <main id="main-content" className="bg-[#09090b] text-white">
        <div className={editorial.page}>
          <section>
            <Container className={s.hero}>
              <div>
                <p className={editorial.label}>Opportunity Network</p>
                <h1>Good business<br />starts with the<br /><span>right relationships.</span></h1>
                <p className={s.intro}>Introduce a business to NairobiX or bring our marketing and technology expertise into a project for a client you already serve.</p>
                <div className={s.actions}>
                  <Button href="/partner" className="gap-3">Apply to Partner <ArrowUpRight size={18} aria-hidden /></Button>
                  <a href="#network">Explore Partnerships <ArrowDown size={17} aria-hidden /></a>
                </div>
              </div>
              <Convergence />
            </Container>
          </section>

          <section className={`${editorial.paper} scroll-mt-20`} id="network">
            <Container>
              <p className={editorial.label}>Partnership pathways</p>
              <h2>Two ways to work together.</h2>
              <div className={s.routes}>
                {routes.map((route, index) => (
                  <article key={route.name}>
                    <span className={editorial.label}>0{index + 1}</span>
                    <h3>{route.name}</h3>
                    <div>
                      <p className="mb-2 font-semibold">{route.lead}</p>
                      <p>{route.copy}</p>
                      <Link className={editorial.action} href={route.href}>{route.action} <ArrowUpRight size={18} aria-hidden /></Link>
                    </div>
                  </article>
                ))}
              </div>
              <p className="mt-6 max-w-3xl">You can apply for both. Share client information only with permission, and agree on confidentiality and who will lead the conversation before making an introduction.</p>
            </Container>
          </section>

          <section className={s.practice}>
            <Container>
              <p className={editorial.label}>Collaboration in practice</p>
              <h2>What does your client need?</h2>
              <p className="text-white/75">Three fictional examples show how partners could share the work.</p>
              <Examples />
              <div className={s.capabilities}>
                {pillars.map(({ title, links }, index) => (
                  <div key={title}>
                    <h3>{title}</h3>
                    <p>{index === 0 ? "Build visibility, engage the right audience and create opportunities for your client." : "Build digital experiences, simplify repetitive work and connect customer information with business operations."}</p>
                    <div>{links.map(link => <Link key={link.href} href={link.href}>{link.label} <ArrowUpRight size={16} aria-hidden /></Link>)}</div>
                  </div>
                ))}
              </div>
            </Container>
          </section>

          <section id="how-it-works" className={`${editorial.paper} scroll-mt-20`}>
            <Container>
              <div className={s.qualify}>
                <div>
                  <p className={editorial.label}>Who should apply</p>
                  <h2>Built around genuine business relationships.</h2>
                </div>
                <div>
                  <p>You might run an agency, advise businesses, represent a service provider or lead a technology company. What matters is who you work with and where NairobiX can help.</p>
                  <p>Established relationships and a credible route to future work are enough to apply. You don’t need an immediate project.</p>
                  <p>This is a commercial partnership enquiry. We don’t recruit employees or freelancers here.</p>
                </div>
              </div>
              <ol className={s.steps}>
                {process.map(([stage, copy], i) => (
                  <li key={stage}>
                    <span className={editorial.label}>0{i + 1}</span>
                    <h3>{stage}</h3>
                    <p>{copy}</p>
                  </li>
                ))}
              </ol>
            </Container>
          </section>
        </div>
        <section id="faq" className="scroll-mt-20">
          <Container className={s.faq}>
            <div>
              <p className={editorial.label}>Partnership questions</p>
              <h2 className="mt-5 font-display text-4xl tracking-tight sm:text-5xl">Before you apply.</h2>
              <Link className="mt-6 inline-flex items-center gap-2 underline decoration-orange-500 underline-offset-4" href="/contact">Ask a question <ArrowUpRight size={18} aria-hidden /></Link>
            </div>
            <Faq items={questions} single />
          </Container>
        </section>
        <CTASection eyebrow="Opportunity Network" tone="deep" title="Let’s explore what we can do together."
          description="Tell us about your business relationships and the opportunities you see.">
          <Button href="/partner" className="gap-3">Apply to Partner <ArrowUpRight size={18} aria-hidden /></Button>
        </CTASection>
      </main>
      <SiteFooter />
    </>
  );
}
