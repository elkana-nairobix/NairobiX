import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { OpenChatButton } from "@/components/open-chat-button";
import { NiaMark } from "@/components/nia/NiaMark";
import styles from "./HomeFaq.module.css";

export const HOME_FAQS = [
  {
    question: "What does NairobiX do?",
    answer:
      "NairobiX is a Growth & Digital Transformation Partner helping businesses grow, operate smarter and transform through marketing and technology. Our solutions include Digital Marketing, Web & Digital Solutions, AI & Automation, and CRM & Business Systems.",
  },
  {
    question: "What industries and types of businesses do you work with?",
    answer:
      "We work with startups, small and medium-sized businesses, established companies and larger organisations across industries including retail and e-commerce, SaaS and technology, healthcare, real estate, hospitality, education, financial services, professional services, manufacturing and logistics.\n\nWe are not limited to specific industries. Our approach is shaped by your business objectives, challenges and needs.",
  },
  {
    question: "Can I engage NairobiX for a specific solution?",
    answer:
      "Absolutely. Whether you need a website, a marketing campaign, an automation solution or a CRM implementation, we can help with a specific project. We also offer ongoing support and integrated marketing and technology solutions for businesses with broader needs.",
  },
  {
    question: "Can you work with our existing systems and technologies?",
    answer:
      "Yes. We review your existing tools, platforms and processes to understand what can be improved, connected or extended. Where appropriate, we work with what you already have rather than introducing unnecessary replacements.",
  },
  {
    question: "How much does it cost to work with NairobiX?",
    answer:
      "Pricing depends on your objectives, the scope of work and the solutions required. We discuss your needs and provide a tailored proposal outlining the deliverables, costs and approach before work begins. Ongoing support can also be arranged based on your requirements.",
  },
  {
    question: "How do I get started with NairobiX?",
    answer:
      "Simply get in touch and tell us about your business, what you want to achieve or the challenges you are facing. You don't need to have everything figured out. We'll discuss your needs and help determine the most suitable way forward.",
  },
];

export function HomeFaq() {
  return (
    <Section id="faq" className="scroll-mt-20" tone="clear" spacing="compact">
      <div className="grid gap-8 sm:gap-10 lg:grid-cols-[36%_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-14 lg:py-6">
        <Reveal>
          <Eyebrow className="flex items-center gap-3 font-mono before:h-px before:w-8 before:bg-current">
            FAQ
          </Eyebrow>
          <Heading variant="display-md" className="mt-4">
            Questions businesses <span className="whitespace-nowrap">often ask</span>
          </Heading>
        </Reveal>
        <Reveal className={`${styles.list} lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start`}>
          {HOME_FAQS.map(({ question, answer }, index) => (
            <details key={question}>
              <summary>
                <span aria-hidden="true" className="font-mono text-xs">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {question}
                <span aria-hidden="true" className={styles.indicator} />
              </summary>
              <div className={styles.answer}>
                {answer.split("\n\n").map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </details>
          ))}
        </Reveal>
        <Reveal className="lg:col-start-1 lg:row-start-2">
          <div className="max-w-[16rem] lg:before:block lg:before:h-px lg:before:w-16 lg:before:bg-white/25">
            <h3 className="lg:mt-6 font-display text-2xl font-medium tracking-tight">Still curious?</h3>
            <p className="mt-3 text-balance leading-7 text-[var(--text-secondary)]">
              Ask Nia to discover more about NairobiX and what&apos;s possible for your business.
            </p>
            <OpenChatButton
              aria-haspopup="dialog"
              className="group mt-5 inline-flex cursor-pointer items-center gap-3 font-medium transition-colors hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span className="grid size-11 place-items-center rounded-full bg-[var(--color-primary)] text-white">
                <NiaMark className="size-5" />
              </span>
              Ask Nia
              <span aria-hidden="true" className="text-xl motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">↗</span>
            </OpenChatButton>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
