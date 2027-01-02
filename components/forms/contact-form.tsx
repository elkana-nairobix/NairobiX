"use client";

import { measureAction } from "@/lib/measurement";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FormInput, FormTextarea } from "@/components/forms/FormField";
import { ErrorBanner } from "@/components/forms/LeadFormShell";
import { Button } from "@/components/ui/Button";
import { formTrackingPayload, newEventId, trackEvent } from "@/lib/analytics";
import { limits, nameError, splitFullName } from "@/lib/engagement";
import { getLeadSource } from "@/lib/attribution";

const initialState = {
  FullName: "",
  Email: "",
  Company: "",
  Message: "",
};

type Field = keyof typeof initialState;

export function ContactForm({ editorial = false }: { editorial?: boolean }) {
  const form = useRef<HTMLFormElement>(null);
  const pending = useRef(false);
  const reference = useRef("");
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [submitError, setSubmitError] = useState("");
  const [uncertain, setUncertain] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const confirmationRef = useRef<HTMLDivElement>(null);

  const setField = (name: Field, value: string) => {
    reference.current = "";
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Move focus to the confirmation so keyboard and screen-reader users land on it.
  useEffect(() => {
    if (isSuccess) confirmationRef.current?.focus();
  }, [isSuccess]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setField(event.target.name as Field, event.target.value);

  const validateForm = () => {
    const next: Partial<Record<Field, string>> = {};
    if (!formData.FullName.trim()) next.FullName = "Please enter your full name.";
    if (!formData.Email.trim()) next.Email = "Please enter the email we should reply to.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.Email.trim())) next.Email = "Please enter a valid email address.";
    if (!formData.Message.trim()) next.Message = "Please add a short message.";
    if (editorial) {
      if (!splitFullName(formData.FullName)) next.FullName ??= nameError;
      if (formData.Email.trim().length > limits.email) next.Email = "Use up to 100 characters.";
      if (formData.Company.trim().length > limits.company) next.Company = "Use up to 100 characters.";
      if (formData.Message.trim().length > 32000) next.Message = "Please shorten your message.";
    }
    const first = Object.keys(next)[0];
    if (first) requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending.current || uncertain) return;
    setSubmitError("");
    if (!validateForm()) return;

    pending.current = true;
    setIsSubmitting(true);
    const eventId = newEventId();
    try {
      const nameParts = editorial ? [] : formData.FullName.trim().split(/\s+/);
      reference.current ||= editorial ? "NX-GE-" + crypto.randomUUID() : `NX-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: editorial ? AbortSignal.timeout(65000) : undefined,
        body: JSON.stringify(editorial ? {
          formType: "general-enquiry",
          Lead_Reference: reference.current,
          name: formData.FullName,
          email: formData.Email,
          company: formData.Company,
          message: formData.Message,
          ...formTrackingPayload(eventId),
        } : {
          formType: "contact",
          Enquiry_Type: "General Enquiry",
          Lead_Reference: reference.current,
          SubmittedAt: new Date().toISOString(),
          Source_Page: window.location.pathname,
          First_Name: nameParts[0] || "",
          Last_Name: nameParts.slice(1).join(" "),
          Full_Name: formData.FullName.trim(),
          Email: formData.Email.trim(),
          Company: formData.Company.trim(),
          Description: formData.Message.trim(),
          Marketing_Channel: getLeadSource(),
          ...formTrackingPayload(eventId),
        }),
      });
      if (response.status === 429 || response.status === 400 && !response.headers.get("content-type")?.includes("json")) {
        setSubmitError(response.status === 429 ? "Please wait a few minutes before trying again." : "Please shorten your enquiry and try again.");
        return;
      }
      const payload = await response.json();
      if (!response.ok || payload.success !== true) {
        if (editorial && (response.status >= 500 || response.status === 409)) setUncertain(true);
        setSubmitError(payload.error || "We couldn't send your message right now. Nothing you typed has been lost — please try again.");
        return;
      }
    } catch {
      if (editorial) setUncertain(true);
      setSubmitError("We couldn’t confirm delivery. Please contact us before retrying.");
      return;
    } finally {
      pending.current = false;
      setIsSubmitting(false);
    }
    setIsSuccess(true);
    trackEvent("contact_submit", { form_type: "contact" }, { eventId });
  };

  if (isSuccess) {
    return (
      <div ref={confirmationRef} tabIndex={-1} role="status" className="border-t-2 border-[var(--color-primary)] pt-8 outline-none">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-primary)]">Sent</p>
        <h3 className="mt-3 font-display text-3xl font-medium tracking-tight text-white">Thank you for contacting NairobiX.</h3>
        <p className="mt-4 max-w-xl text-base leading-7 text-[var(--text-secondary)]">
          Your enquiry has been received. We appreciate your interest and will be in touch.
        </p>
      </div>
    );
  }

  return (
    <form onChangeCapture={() => measureAction("enquiry_start", { form_type: "contact" })} ref={form} onSubmit={handleSubmit} noValidate aria-busy={isSubmitting}>
      <fieldset disabled={isSubmitting || uncertain} className={editorial ? "space-y-5" : "space-y-7"}>
        <div className={editorial ? "grid gap-5" : "grid gap-5 sm:grid-cols-2"}>
          <FormInput label={editorial ? "YOUR NAME" : "Full name"} placeholder={editorial ? "Full name" : undefined} name="FullName" value={formData.FullName} onChange={handleChange} required autoComplete="name" error={errors.FullName} />
          <FormInput label={editorial ? "EMAIL ADDRESS" : "Email address"} placeholder={editorial ? "Your email" : undefined} name="Email" type="email" inputMode="email" value={formData.Email} onChange={handleChange} required autoComplete="email" error={errors.Email} />
        </div>
        <FormInput
          label={editorial ? "COMPANY / BUSINESS" : "Company / Organisation"}
          placeholder={editorial ? "Business name (optional)" : undefined}
          name="Company"
          value={formData.Company}
          onChange={handleChange}
          autoComplete="organization"
          error={errors.Company}
        />

        <FormTextarea
          label={editorial ? "HOW CAN WE HELP?" : "Message"}
          name="Message"
          value={formData.Message}
          onChange={handleChange}
          rows={editorial ? 4 : 5}
          placeholder={editorial ? "Tell us what you have in mind..." : "A little context helps: what you're working on, and what you'd like to happen next."}
          required
          error={errors.Message}
        />

        {submitError && <ErrorBanner message={submitError} />}
        <div className={editorial ? "flex flex-col-reverse items-start gap-3 pt-1" : "flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between"}>
          <p className="text-sm leading-6 text-white/65">
            We use your details to respond to your enquiry. See our{" "}
            <Link href="/privacy-policy" className="underline decoration-white/25 underline-offset-4 hover:text-white">
              privacy policy
            </Link>
            .
          </p>
          <Button type="submit" disabled={isSubmitting || uncertain} variant="primary">
            {isSubmitting ? "Sending…" : editorial ? <>Send enquiry <ArrowUpRight size={18} className="ml-3" aria-hidden /></> : "Send Enquiry"}
          </Button>
        </div>
      </fieldset>
    </form>
  );
}
