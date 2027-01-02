"use client";

import { measureAction } from "@/lib/measurement";

import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { FormInput, FormTextarea } from "@/components/forms/FormField";
import { MultiChoiceCards, SingleChoiceCards } from "@/components/forms/ChoiceCard";
import { ErrorBanner } from "@/components/forms/LeadFormShell";
import { Button } from "@/components/ui/Button";
import { formTrackingPayload, newEventId, trackEvent } from "@/lib/analytics";
import { getLeadSource } from "@/lib/attribution";

const INDUSTRIES = [
  "Professional Services", "Education", "Healthcare", "Real Estate & Property",
  "Retail & E-commerce", "Financial & Business Services", "Technology & Startups",
  "Manufacturing & Distribution", "Other",
];
const STAGES = ["Startup / Early-stage", "Growing business", "Established business", "Scaling / Expanding"];
const PRIORITIES = [
  "Business growth and revenue performance",
  "Lead generation and customer acquisition",
  "Sales and conversion performance",
  "Customer management and retention",
  "Operational efficiency and automation",
  "Digital systems and technology",
  "Data, reporting and business intelligence",
  "Business expansion and scalability",
];

const STEP_TITLES = ["Tell us about your business.", "What would you like to improve?", "What's the biggest challenge currently affecting your business?", "Where can we reach you?"];
const STORAGE_KEY = "nairobix:unlock-growth:v1";

type GrowthData = {
  Company: string; Website: string; Industry: string; BusinessStage: string;
  GrowthPriorities: string[]; BusinessChallenge: string;
  FullName: string; Email: string; Role: string; Phone: string;
};

const initialData: GrowthData = {
  Company: "", Website: "", Industry: "", BusinessStage: "", GrowthPriorities: [],
  BusinessChallenge: "", FullName: "", Email: "", Role: "", Phone: "",
};

export function UnlockGrowthForm() {
  const conversionSent = useRef(false);
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null") as { data?: GrowthData; step?: number } | null;
        if (saved?.data) setData({ ...initialData, ...saved.data });
        if (typeof saved?.step === "number" && saved.step >= 0 && saved.step < 4) setStep(saved.step);
      } catch {}
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (success) return;
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ data, step })); } catch {}
  }, [data, step, success]);

  useEffect(() => { if (step > 0) headingRef.current?.focus(); }, [step]);

  const setField = (field: keyof GrowthData, value: string) => {
    measureAction("enquiry_start", { form_type: "growth_assessment" });
    setData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };
  const onInput = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setField(event.target.name as keyof GrowthData, event.target.value);

  const togglePriority = (value: string) => {
    setData((current) => {
      if (current.GrowthPriorities.includes(value)) {
        return { ...current, GrowthPriorities: current.GrowthPriorities.filter((item) => item !== value) };
      }
      if (current.GrowthPriorities.length >= 3) return current;
      return { ...current, GrowthPriorities: [...current.GrowthPriorities, value] };
    });
    setErrors((current) => ({ ...current, GrowthPriorities: "" }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (step === 0) {
      if (!data.Company.trim()) next.Company = "Please enter your business name.";
      if (data.Website.trim() && !/^https?:\/\/[^\s]+$/i.test(data.Website.trim())) next.Website = "Use a complete URL, including http:// or https://, or leave this blank.";
      if (!data.Industry) next.Industry = "Please choose an industry.";
      if (!data.BusinessStage) next.BusinessStage = "Please choose your business stage.";
    } else if (step === 1) {
      if (data.GrowthPriorities.length === 0) next.GrowthPriorities = "Select at least one priority.";
      if (data.GrowthPriorities.length > 3) next.GrowthPriorities = "You can select up to three priorities.";
    } else if (step === 3) {
      if (!data.FullName.trim()) next.FullName = "Please enter your full name.";
      if (!data.Email.trim()) next.Email = "Please enter your work email.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.Email.trim())) next.Email = "Please enter a valid email address.";
      if (data.Phone.trim() && !/^[+()\d\s-]{7,20}$/.test(data.Phone.trim())) next.Phone = "Please use a valid phone number.";
    }
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true'], [data-has-error='true']")?.focus());
      return false;
    }
    return true;
  };

  const nextStep = () => { if (validate()) setStep((current) => Math.min(3, current + 1)); };

  const submit = async () => {
    if (!validate()) return;
    if (submitting) return;
    setSubmitting(true);
    setSubmitError("");
    const eventId = newEventId();
    const leadReference = `NX-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const payload = {
      formType: "business-growth-audit",
      Enquiry_Type: "Growth Assessment",
      Lead_Reference: leadReference,
      SubmittedAt: new Date().toISOString(),
      Source_Page: "/business-growth-audit",
      First_Name: data.FullName.trim().split(/\s+/)[0] || "",
      Last_Name: data.FullName.trim().split(/\s+/).slice(1).join(" ") || "",
      Full_Name: data.FullName.trim(),
      Email: data.Email.trim(),
      Phone: data.Phone.trim(),
      Role: data.Role.trim(),
      Company: data.Company.trim(),
      Website: data.Website.trim(),
      Industry: data.Industry,
      BusinessStage: data.BusinessStage,
      GrowthPriorities: data.GrowthPriorities,
      Growth_Goal: data.GrowthPriorities.join("; "),
      Business_Challenge: data.BusinessChallenge.trim(),
      Current_Marketing_Channels: ["None currently"],
      Desired_Timeline: "Exploring options",
      Investment_Readiness: "Wants to understand opportunity first",
      City: "",
      Country: "",
      Description: `Growth priorities: ${data.GrowthPriorities.join(", ")}.${data.BusinessChallenge.trim() ? `\n
Business challenge: ${data.BusinessChallenge.trim()}` : ""}\nRole / Position: ${data.Role.trim() || "Not provided"}\nBusiness stage: ${data.BusinessStage}`,
      Marketing_Channel: getLeadSource(),
      ...formTrackingPayload(eventId),
    };

    try {
      const response = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok || result.success !== true) {
        setSubmitError(result.error || "We couldn't submit your enquiry. Your answers are still here — please try again.");
        return;
      }
      try { sessionStorage.removeItem(STORAGE_KEY); } catch {}
      if (!conversionSent.current) {
        conversionSent.current = true;
        trackEvent("assessment_complete", { form_type: "growth_assessment" }, { eventId });
      }
      setSuccess(true);
    } catch {
      setSubmitError("We couldn't submit your enquiry. Your answers are still here — please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div role="status" aria-live="polite" className="mx-auto max-w-3xl px-4 py-16 text-center sm:py-24">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-primary)]">Enquiry received</p>
        <h1 className="mt-5 font-display text-3xl font-medium leading-tight text-white sm:text-5xl">Thank you for reaching out to NairobiX.</h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[var(--text-secondary)]">We&apos;ve received your business enquiry and will review the information you&apos;ve shared. We&apos;ll be in touch regarding the appropriate next steps.</p>
      </div>
    );
  }

  return (
    <div data-nia-quiet className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-24">
      <div className="max-w-2xl">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-primary)]">UNLOCK YOUR GROWTH</p>
        <h1 className="mt-4 font-display text-3xl font-medium leading-tight tracking-tight text-white sm:text-5xl">Let&apos;s unlock your growth.</h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-[var(--text-secondary)]">Tell us a little about your business and what you&apos;d like to improve. This will help us understand your priorities and explore where NairobiX can make a difference.</p>
        <p className="mt-3 text-sm text-[var(--text-tertiary)]">A few simple questions. No lengthy business brief required.</p>
      </div>

      <div className="mt-10 border-t border-white/10 pt-8 sm:mt-12 sm:pt-10">
        <ol aria-label="Form progress" className="grid grid-cols-4 gap-2 sm:gap-4">
          {STEP_TITLES.map((title, index) => (
            <li key={title} className="min-w-0">
              <span className={`block h-1 rounded-full ${index <= step ? "bg-[var(--color-primary)]" : "bg-white/10"}`} />
              <span className={`mt-3 block text-[10px] uppercase tracking-[0.16em] ${index === step ? "text-[var(--color-primary)]" : "text-white/40"}`}>Step {index + 1}</span>
            </li>
          ))}
        </ol>

        <div className="mt-8 max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">Step {step + 1} of 4</p>
          <h2 ref={headingRef} tabIndex={-1} className="mt-3 font-display text-2xl font-medium text-white outline-none sm:text-3xl">{step === 2 ? "What's the biggest challenge?" : STEP_TITLES[step]}</h2>
          {step === 1 ? <p className="mt-3 text-sm leading-6 text-[var(--text-tertiary)]">Select up to three areas that matter most to your business right now.</p> : null}
          {step === 2 ? <p className="mt-3 text-sm leading-6 text-[var(--text-tertiary)]">Tell us what is not working as expected, where you are experiencing difficulties, or what you believe needs to change.</p> : null}

          {submitError ? <div className="mt-6"><ErrorBanner message={submitError} /></div> : null}

          <div className="mt-7 space-y-6">
            {step === 0 ? (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormInput label="Business name" name="Company" value={data.Company} onChange={onInput} required autoComplete="organization" error={errors.Company} />
                  <FormInput label="Website" name="Website" value={data.Website} onChange={onInput} type="url" inputMode="url" placeholder="https://" autoComplete="url" error={errors.Website} />
                </div>
                <div data-has-error={errors.Industry ? "true" : undefined}><SingleChoiceCards label="Industry" name="Industry" options={INDUSTRIES} value={data.Industry} onSelect={(value) => setField("Industry", value)} required error={errors.Industry} columns={3} /></div>
                <div data-has-error={errors.BusinessStage ? "true" : undefined}><SingleChoiceCards label="Business stage" name="BusinessStage" options={STAGES} value={data.BusinessStage} onSelect={(value) => setField("BusinessStage", value)} required error={errors.BusinessStage} columns={2} /></div>
              </>
            ) : null}
            {step === 1 ? (
              <div data-has-error={errors.GrowthPriorities ? "true" : undefined}>
                <div className="mb-3 flex items-center justify-between text-sm"><span className="text-[var(--text-secondary)]">Your selections</span><span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-primary)]">{data.GrowthPriorities.length} of 3 selected</span></div>
                <MultiChoiceCards label="Growth priorities" name="GrowthPriorities" options={PRIORITIES} selected={data.GrowthPriorities} onToggle={togglePriority} required error={errors.GrowthPriorities} columns={2} />
              </div>
            ) : null}
            {step === 2 ? <FormTextarea label="Biggest challenge (optional)" name="BusinessChallenge" value={data.BusinessChallenge} onChange={onInput} rows={5} placeholder="Briefly tell us what is not working as expected…" /> : null}
            {step === 3 ? (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormInput label="Full name" name="FullName" value={data.FullName} onChange={onInput} required autoComplete="name" error={errors.FullName} />
                  <FormInput label="Work email" name="Email" value={data.Email} onChange={onInput} type="email" inputMode="email" required autoComplete="email" error={errors.Email} />
                  <FormInput label="Role / Position" name="Role" value={data.Role} onChange={onInput} autoComplete="organization-title" />
                  <FormInput label="Phone number" name="Phone" value={data.Phone} onChange={onInput} type="tel" inputMode="tel" autoComplete="tel" error={errors.Phone} />
                </div>
                <p className="text-sm leading-6 text-[var(--text-tertiary)]">Your information is used to respond to this enquiry. Read our <Link href="/privacy-policy" className="underline underline-offset-4 hover:text-white">Privacy Policy</Link>.</p>
              </>
            ) : null}
          </div>

          <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
            {step > 0 ? <button type="button" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={submitting} className="min-h-11 text-sm font-medium text-[var(--text-secondary)] hover:text-white">← Back</button> : <span />}
            {step < 3 ? <Button type="button" onClick={nextStep} variant="primary">Continue →</Button> : <Button type="button" onClick={submit} disabled={submitting} variant="primary">{submitting ? "Submitting…" : "Submit Enquiry"}</Button>}
          </div>
        </div>
      </div>
    </div>
  );
}
