import { ContactForm } from "@/components/forms/contact-form";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import styles from "./HomeClosing.module.css";

export function HomeClosing({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  return (
    <Section id="enquiries" tone="deep" border="top" className="scroll-mt-20">
      <div className="grid items-start gap-9 md:grid-cols-2 md:gap-12 lg:gap-24">
        <div>
          <Eyebrow className="font-mono">{standalone ? "Get started" : "GET IN TOUCH"}</Eyebrow>
          <Title className={styles.title}>Good things begin with a conversation.</Title>
          <p className="mt-6 max-w-sm text-base leading-7 text-[var(--text-secondary)] lg:text-lg">
            {standalone
              ? "Tell us about your marketing or technology needs. If you’re unsure where to start, share what you want to achieve."
              : "Tell us a little about your business and what you have in mind."}
          </p>
          <svg className="mt-6 w-36 md:mt-12 md:w-3/5" aria-hidden="true" viewBox="0 0 200 110" fill="none">
            <path d="M15 110 L175 30 M15 80 L145 15" stroke="#39393c" strokeWidth=".7" />
            <path d="M15 95 L175 15 M110 15 H175 V80" stroke="var(--color-primary)" strokeWidth="1.25" />
          </svg>
        </div>
        <div className={styles.fields}>
          <ContactForm editorial />
        </div>
      </div>
    </Section>
  );
}
