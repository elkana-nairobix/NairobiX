"use client";

import { metaTracking, newEventId, trackEvent } from "@/lib/analytics";
import { measureAction } from "@/lib/measurement";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FieldError } from "@/components/forms/FormField";
import { choices, limits, validateRequest, type Errors, type RequestFields, type TextField } from "@/lib/engagement";
import styles from "./page.module.css";

const stages = [
  { title: "Your needs", heading: "What can we help you with?", hint: "Select one or more solutions.", fields: ["solutions"] },
  { title: "Your business", heading: "Tell us about your business.", hint: "A little context goes a long way.", fields: ["company", "website", "objectives"] },
  { title: "Your details", heading: "How can we reach you?", hint: "We'll review your requirements and get in touch.", fields: ["name", "email", "phone"] },
] as const;

const labels = {
  company: ["COMPANY / BUSINESS NAME", "Your business name", "text", "organization"],
  website: ["WEBSITE OR SOCIAL MEDIA LINK", "https:// (optional)", "url", "url"],
  objectives: ["WHAT WOULD YOU LIKE TO ACHIEVE?", "Tell us what you have in mind...", "", "off"],
  name: ["YOUR NAME", "Full name", "text", "name"],
  email: ["EMAIL ADDRESS", "Your email", "email", "email"],
  phone: ["PHONE NUMBER", "Your phone number (optional)", "tel", "tel"],
};

const empty: RequestFields = { solutions: [], company: "", website: "", objectives: "", name: "", email: "", phone: "" };

export function RequestForm({ initial }: { initial: string[] }) {
  const [data, setData] = useState({ ...empty, solutions: initial });
  const [step, setStep] = useState(0);
  const [backward, setBackward] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "pending" | "retry" | "uncertain" | "done">("idle");
  const heading = useRef<HTMLHeadingElement>(null);
  const reference = useRef("");
  const locked = useRef(false);
  const moved = useRef(false);
  const stage = stages[step];
  const done = status === "done";
  const pending = status === "pending";

  useEffect(() => {
    if (!moved.current && !done) return;
    heading.current?.focus({ preventScroll: true });
    if (window.innerWidth < 900 || (heading.current?.getBoundingClientRect().top ?? 0) < 80) {
      heading.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [step, done]);

  function move(to: number) {
    moved.current = true;
    setErrors({});
    setBackward(to < step);
    setStep(to);
  }

  function update<K extends keyof RequestFields>(name: K, value: RequestFields[K]) {
    setData(current => ({ ...current, [name]: value }));
    setErrors(current => ({ ...current, [name]: undefined }));
    if (status === "retry") setStatus("idle");
  }

  function select(id: string) {
    const current = data.solutions;
    if (current.includes(id)) update("solutions", current.filter(item => item !== id));
    else update("solutions", id === "guidance" ? [id] : [...current.filter(item => item !== "guidance"), id]);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    const result = validateRequest(data);
    const invalid: Errors = {};
    for (const field of stage.fields) {
      if (result.errors[field]) invalid[field] = result.errors[field];
    }
    const first = Object.keys(invalid)[0];
    if (first) {
      const form = event.currentTarget;
      setErrors(invalid);
      requestAnimationFrame(() => form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
      return;
    }
    if (step < 2) return move(step + 1);

    locked.current = true;
    setStatus("pending");
    try {
      reference.current ||= "NX-GS-" + crypto.randomUUID();
      const eventId = newEventId();
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "get-started",
          Lead_Reference: reference.current,
          ...result.values,
          ...(eventId ? { Tracking: metaTracking(eventId) } : {}),
        }),
        signal: AbortSignal.timeout(65000),
      });
      if ([400, 422, 429].includes(response.status)) {
        locked.current = false;
        setStatus("retry");
        return;
      }
      const payload = await response.json();
      if (response.ok && payload.success === true) {
        trackEvent("generate_lead", { form_type: "get_started" }, { eventId });
        setData(empty);
        reference.current = "";
        setStatus("done");
      } else if (response.ok && payload.success === false) {
        locked.current = false;
        setStatus("retry");
      } else {
        setStatus("uncertain");
      }
    } catch {
      setStatus("uncertain");
    }
  }

  function field(name: TextField) {
    const [label, placeholder, type, autoComplete] = labels[name];
    const props = {
      name, placeholder, autoComplete, value: data[name], maxLength: limits[name],
      required: name !== "website" && name !== "phone",
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update(name, event.target.value),
    };
    return (
      <div key={name}>
        <label className={styles.field}>
          {label}
          {name === "objectives" ? <textarea rows={5} {...props} /> : <input type={type} {...props} />}
        </label>
        <FieldError id={`${name}-error`} message={errors[name]} />
      </div>
    );
  }

  if (done) return (
    <div className={styles.panel}>
      <div className={styles.confirm} role="status">
        <svg aria-hidden="true" viewBox="0 0 96 96" width="96" fill="none" stroke="var(--color-primary)">
          <circle cx="48" cy="48" r="47" stroke="#444" />
          <circle cx="48" cy="48" r="36" />
          <path d="M32 48l11 11 22-23" strokeWidth="2" pathLength="1" />
        </svg>
        <Eyebrow className="mt-9 font-mono">REQUEST RECEIVED</Eyebrow>
        <h2 ref={heading} tabIndex={-1}>This is the beginning.</h2>
        <p>Thank you for reaching out to NairobiX. We&apos;ll review your requirements and get in touch to discuss the next steps.</p>
        <p>We&apos;ve received your request.</p>
        <Link href="/" className="mt-9 inline-flex items-center gap-3 py-3 font-medium hover:text-[var(--color-primary)]">
          Return to homepage <ArrowUpRight size={18} aria-hidden />
        </Link>
      </div>
    </div>
  );

  return (
    <form onChangeCapture={() => measureAction("enquiry_start", { form_type: "get_started" })} className={styles.panel} onSubmit={submit} noValidate aria-label="Get started">
      <div className="flex justify-between font-mono text-xs tracking-wider" aria-live="polite">
        <span><span className="text-[var(--color-primary)]">0{step + 1}</span> / 03</span>
        {stage.title}
      </div>
      <div className="mt-3 flex gap-2" aria-hidden>
        {stages.map(({ title }, index) => (
          <span key={title} className={`h-0.5 flex-1 motion-safe:transition-colors ${index <= step ? "bg-[var(--color-primary)]" : "bg-white/20"}`} />
        ))}
      </div>
      <fieldset disabled={pending || status === "uncertain"} key={step} className={styles.stage} data-back={backward}>
        <h2 id="question" ref={heading} tabIndex={-1}>{stage.heading}</h2>
        <p id="hint" className="mt-2 text-sm text-white/75">{stage.hint}</p>
        {step === 0 ? (
          <fieldset aria-labelledby="question" aria-describedby="hint" className="mt-5 grid gap-2">
            {choices.map(({ id, pillar, title, detail }) => (
              <label key={id} className={styles.choice}>
                <input type="checkbox" name="solutions" value={id} checked={data.solutions.includes(id)}
                  onChange={() => select(id)} className="sr-only" aria-invalid={Boolean(errors.solutions)}
                  aria-describedby={errors.solutions ? "solutions-error" : undefined} />
                <span>
                  {pillar && <span className={styles.pillar}>{pillar}</span>}
                  <span className="block font-medium">{title}</span>
                  <span className="block text-[13px] leading-5 text-white/70">{detail}</span>
                </span>
                <span className={styles.indicator}><Check size={15} strokeWidth={2.5} aria-hidden /></span>
              </label>
            ))}
            <FieldError id="solutions-error" message={errors.solutions} />
          </fieldset>
        ) : (
          <div className="mt-7 grid gap-6">
            {stage.fields.map(key => key === "solutions" ? null : field(key))}
            {step === 2 && <p className="text-sm leading-6 text-white/70">
              Your information will be used to respond to your request.{" "}
              <Link className="underline underline-offset-4 hover:text-white" href="/privacy-policy">Privacy Policy</Link>
            </p>}
          </div>
        )}
        {status === "retry" && <p role="alert" className="mt-4 text-sm text-red-200">We couldn&apos;t submit your request right now. Please try again.</p>}
        <div className={styles.actions}>
          {step > 0 && <button type="button" className="min-h-11 px-1 text-sm hover:text-[var(--color-primary)]" onClick={() => { setStatus("idle"); move(step - 1); }}>Back</button>}
          <Button type="submit" disabled={pending || status === "uncertain"} className="gap-2" size="md">
            {pending ? "Submitting request…" : status === "retry" ? "Try again" : step === 2 ? "Submit request" : "Continue"}
            {!pending && <ArrowUpRight size={17} aria-hidden />}
          </Button>
        </div>
      </fieldset>
      <span role="status" className="sr-only">{pending ? "Submitting request…" : ""}</span>
      {status === "uncertain" && <p role="alert" className="mt-4 text-sm text-red-200">
        We couldn’t confirm delivery. Please <Link href="/contact" className="underline">contact us</Link> before retrying.
      </p>}
    </form>
  );
}
