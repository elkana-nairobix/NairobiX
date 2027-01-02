"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FieldError } from "./FormField";
import { OpportunityApplicationReceived } from "./OpportunityApplicationReceived";
import { getAttributionPayload, getLeadSource } from "@/lib/attribution";
import { adTrackingAllowed, trackEvent } from "@/lib/analytics";
import {
  applicants, interests, limits, opportunities, pathways, validateApplication,
  type Errors, type Field, type Pathway, type TextField,
} from "@/lib/partnership";
import s from "@/app/partner/application.module.css";

export function GrowthPartnerForm({ initial }: { initial: Pathway | "" }) {
  const [organization, setOrganization] = useState(false);
  const [interest, setInterest] = useState(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [phase, setPhase] = useState<"editing" | "pending" | "received">("editing");
  const [failure, setFailure] = useState("");
  const reference = useRef("");
  const locked = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const application = { ...Object.fromEntries(fields), acknowledged: fields.has("acknowledged") };
    const { errors: invalid } = validateApplication(application);
    setErrors(invalid);
    setFailure("");
    const first = Object.keys(invalid)[0];
    if (first) {
      requestAnimationFrame(() => form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
      return;
    }

    locked.current = true;
    setPhase("pending");
    try {
      reference.current ||= "NX-ON-" + crypto.randomUUID();
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "partner", ...application, Lead_Reference: reference.current,
          Marketing_Channel: getLeadSource(),
          Attribution: adTrackingAllowed() ? getAttributionPayload() : undefined,
        }),
        signal: AbortSignal.timeout(40000),
      });
      if (response.status === 429) setFailure("Please wait a minute before trying again. Your answers are still here.");
      else if (response.status === 400) setFailure("Please check your answers and try again.");
      else if (response.ok && (await response.json()).success === true) {
        setPhase("received");
        trackEvent("partnership_application", { form_type: "partner" });
        return;
      } else throw new Error("Unconfirmed");
    } catch {
      setFailure("We couldn’t confirm receipt. Your answers are still here. Please contact us if you’re unsure whether to retry.");
    }
    locked.current = false;
    setPhase("editing");
  }

  if (phase === "received") return <OpportunityApplicationReceived />;

  const pending = phase === "pending";
  function props(field: Field, hint?: string) {
    return {
      name: field, required: field !== "profile",
      "aria-invalid": !!errors[field],
      "aria-describedby": [hint, errors[field] && field + "-error"].filter(Boolean).join(" ") || undefined,
    };
  }
  function error(field: Field) {
    return <FieldError id={field + "-error"} message={errors[field]} />;
  }
  function input(field: TextField, label: string, autoComplete?: string) {
    return (
      <div>
        <label htmlFor={field}>{label}</label>
        <input {...props(field)} className={s.text} type={field === "email" ? "email" : "text"}
          autoComplete={autoComplete} id={field} maxLength={limits[field]}
          inputMode={field === "profile" ? "url" : undefined} />
        {error(field)}
      </div>
    );
  }
  function radios(field: "applicant" | "interest" | "status", title: string, options: readonly string[]) {
    return (
      <fieldset>
        <legend>{title}</legend>
        <div className={field === "status" ? s.status : s.choices}>
          {options.map(option => (
            <label key={option}>
              <input {...props(field)} type="radio" value={option}
                defaultChecked={field === "interest" && option === initial}
                onChange={() => {
                  if (field === "applicant") setOrganization(option === "Organization");
                  if (field === "interest") setInterest(option as Pathway);
                }} />
              {field === "interest" ? pathways[option as Pathway].label : option}
            </label>
          ))}
        </div>
        {error(field)}
      </fieldset>
    );
  }
  return (
    <Container className={s.layout}>
      <header className={s.intro}>
        <Link href="/partnership"><ArrowLeft size={16} aria-hidden /> Opportunity Network</Link>
        <h1>Apply to partner.</h1>
        <p>Tell us who you work with and where NairobiX could help. A real business relationship is enough to start the conversation.</p>
        <p>We review each application individually. Any referral fees, project scope and responsibilities are agreed separately.</p>
      </header>
      <form method="post" noValidate onSubmit={submit} aria-busy={pending} className={s.form}
        onChange={event => {
          const field = event.target.name as Field;
          if (errors[field]) setErrors(current => ({ ...current, [field]: undefined }));
        }}>
        <fieldset disabled={pending} className={s.body}>
          <legend>01 / About you</legend>
          {radios("applicant", "Applicant type", applicants)}
          <div className={s.pair}>
            {input("name", "Full name", "name")}
            {input("email", "Email address", "email")}
          </div>
          {organization && input("organization", "Organization name", "organization")}
          {input("activity", "What do you do?")}
          {input("profile", "Website, LinkedIn or business profile (optional)", "url")}
          <h2>02 / Working together</h2>
          {radios("interest", "Partnership interest", interests)}
          <div>
            <label htmlFor="context" aria-live="polite">{pathways[interest || "both"].question}</label>
            <p className={s.hint} id="guidance">Two or three sentences are enough. Leave out client names, contact details and confidential information.</p>
            <textarea {...props("context", "guidance")} className={s.text} rows={4} maxLength={limits.context} id="context" />
            {error("context")}
          </div>
          {radios("status", "Which best describes your situation?", opportunities)}
          <div>
            <label className={s.check}>
              <input {...props("acknowledged")} type="checkbox" />
              <span>I confirm this information is accurate and I’ve read the <a href="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a>.</span>
            </label>
            {error("acknowledged")}
          </div>
          <input type="text" name="fax" hidden tabIndex={-1} autoComplete="off" aria-hidden />
          {failure && <p role="alert">{failure} <Link href="/contact">Contact NairobiX</Link></p>}
          <Button type="submit" disabled={pending} className="gap-3 justify-self-start">
            {pending ? "Submitting…" : "Submit application"} <ArrowUpRight size={18} aria-hidden />
          </Button>
        </fieldset>
        <span className="sr-only" role="status">{pending ? "Submitting your application" : ""}</span>
      </form>
    </Container>
  );
}
