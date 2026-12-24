"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FormInput, FormTextarea } from "@/components/forms/FormField";
import { ErrorBanner } from "@/components/forms/LeadFormShell";
import { Button } from "@/components/ui/Button";
import { formTrackingPayload, newEventId, trackEvent } from "@/lib/analytics";
import { getLeadSource } from "@/lib/attribution";
import { SOLUTIONS } from "@/lib/solutions";

// What the enquiry is about. Sent to the CRM as the first line of the
// Description (not a picklist field), so no Zoho configuration is needed.
const initialState = {
  FullName: "",
  Email: "",
  Company: "",
  Phone: "",
  Solution: "",
  Message: "",
};

type Field = keyof typeof initialState;

export function ContactForm() {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const confirmationRef = useRef<HTMLDivElement>(null);

  const setField = (name: Field, value: string) => {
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
    const first = Object.keys(next)[0];
    if (first) requestAnimationFrame(() => document.querySelector<HTMLElement>(`#enquiry [name="${first}"]`)?.focus());
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError("");
    if (!validateForm()) return;

    setIsSubmitting(true);
    const eventId = newEventId();
    try {
      const nameParts = formData.FullName.trim().split(/\s+/);
      const leadReference = `NX-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "contact",
          Enquiry_Type: "General Enquiry",
          Lead_Reference: leadReference,
          SubmittedAt: new Date().toISOString(),
          Source_Page: "/contact",
          First_Name: nameParts[0] || "",
          Last_Name: nameParts.slice(1).join(" ") || "",
          Full_Name: formData.FullName.trim(),
          Email: formData.Email.trim(),
          Company: formData.Company.trim(),
          Phone: formData.Phone.trim(),
          Description: [formData.Solution ? `Solution interest: ${formData.Solution}` : "", formData.Message.trim()].filter(Boolean).join("\n\n"),
          Marketing_Channel: getLeadSource(),
          ...formTrackingPayload(eventId),
        }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.success) {
        setSubmitError(payload.error || "We couldn't send your message right now. Please contact us before trying again, as we cannot confirm whether it was received.");
        return;
      }
      trackEvent("contact_submit", { form_type: "contact" }, { eventId, userData: { email: formData.Email } });
      setIsSuccess(true);
    } catch (error) {
      console.error("Contact submission failed", error);
      setSubmitError("We couldn't send your message right now. Please contact us before trying again, as we cannot confirm whether it was received.");
    } finally {
      setIsSubmitting(false);
    }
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
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      {submitError ? <ErrorBanner message={submitError} /> : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <FormInput label="Full name" name="FullName" value={formData.FullName} onChange={handleChange} required autoComplete="name" error={errors.FullName} />
        <FormInput label="Email address" name="Email" type="email" inputMode="email" value={formData.Email} onChange={handleChange} required autoComplete="email" error={errors.Email} />
      </div>
      <FormInput
        label="Business or company name (optional)"
        name="Company"
        value={formData.Company}
        onChange={handleChange}
        autoComplete="organization"
        error={errors.Company}
      />

      <FormInput label="Phone (optional)" name="Phone" type="tel" inputMode="tel" autoComplete="tel" value={formData.Phone} onChange={handleChange} error={errors.Phone} />
      <label className="block text-sm font-medium text-[var(--text-secondary)]">
        Solution interest (optional)
        <select name="Solution" value={formData.Solution} onChange={(event) => setField("Solution", event.target.value)} className="mt-2 w-full rounded-[var(--radius-card)] border border-white/10 bg-[#121417] px-4 py-3.5 text-base text-white focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30">
          <option value="">Select a solution</option>
          {SOLUTIONS.map((solution) => <option key={solution.id} value={solution.title}>{solution.title}</option>)}
        </select>
      </label>
      <FormTextarea
        label="Message"
        name="Message"
        value={formData.Message}
        onChange={handleChange}
        rows={5}
        placeholder="A little context helps: what you're working on, and what you'd like to happen next."
        required
        error={errors.Message}
      />

      <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6 text-[var(--text-tertiary)]">
          Used only to respond to your enquiry. See our{" "}
          <Link href="/privacy-policy" className="underline decoration-white/25 underline-offset-4 hover:text-white">
            privacy policy
          </Link>
          .
        </p>
        <Button type="submit" disabled={isSubmitting} variant="primary">
          {isSubmitting ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
