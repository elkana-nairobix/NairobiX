"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormInput, FieldError } from "@/components/forms/FormField";
import { SingleChoiceCards } from "@/components/forms/ChoiceCard";
import { SecuringSessionTransition } from "@/components/booking/SecuringSessionTransition";
import { GrowthSessionConfirmed } from "@/components/booking/GrowthSessionConfirmed";
import { formTrackingPayload, newEventId, trackEvent } from "@/lib/analytics";
import { wait, prefersReducedMotion } from "@/lib/motion";
import { DISCUSSION_TOPIC_OPTIONS as DISCUSSION_TOPICS } from "@/lib/forms/options";

// Time first: a visitor who has decided to talk sees real availability
// before typing anything (schedule-first). Details and confirmation follow.
const STEPS = ["Time", "Details", "Confirm"] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+()\d\s-]{7,20}$/;
const NAIROBI_TZ = "Africa/Nairobi";

const DATE_FORMATTER_LONG = new Intl.DateTimeFormat("en-KE", {
  timeZone: NAIROBI_TZ,
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});
const MONTH_FORMATTER = new Intl.DateTimeFormat("en-KE", { month: "long", year: "numeric", timeZone: "UTC" });
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function getNairobiTodayISO(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: NAIROBI_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function formatNairobiDate(isoDate: string): string {
  return DATE_FORMATTER_LONG.format(new Date(`${isoDate}T12:00:00+03:00`));
}

function buildMonthDates(month: string): Array<string | null> {
  const [year, monthNumber] = month.split("-").map(Number);
  const daysInMonth = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const firstWeekday = new Date(Date.UTC(year, monthNumber - 1, 1)).getUTCDay();
  const dates: Array<string | null> = Array((firstWeekday + 6) % 7).fill(null);

  for (let day = 1; day <= daysInMonth; day += 1) {
    dates.push(`${month}-${String(day).padStart(2, "0")}`);
  }
  while (dates.length % 7 !== 0) dates.push(null);
  return dates;
}

function shiftMonth(month: string, offset: number): string {
  const [year, monthNumber] = month.split("-").map(Number);
  const date = new Date(Date.UTC(year, monthNumber - 1 + offset, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

function formatTime12h(time: string): string {
  const [hourStr, minute] = time.split(":");
  const hour = Number(hourStr);
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${minute} ${period}`;
}

/** The visitor's own equivalent of a Nairobi slot, or null if they're on EAT. */
function localEquivalent(iso: string, time: string): string | null {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const instant = new Date(`${iso}T${time}:00+03:00`);
  const inNairobi = new Intl.DateTimeFormat("en-KE", { timeZone: NAIROBI_TZ, hour: "numeric", minute: "2-digit", hour12: true }).format(instant);
  const inLocal = new Intl.DateTimeFormat("en-KE", { hour: "numeric", minute: "2-digit", weekday: "short", hour12: true }).format(instant);
  const localOnly = new Intl.DateTimeFormat("en-KE", { hour: "numeric", minute: "2-digit", hour12: true }).format(instant);
  if (localOnly === inNairobi) return null;
  return `${inLocal} your time (${zone.replace(/_/g, " ")})`;
}

const initialFormState = {
  firstName: "",
  lastName: "",
  businessName: "",
  email: "",
  phone: "",
  discussionTopic: "",
};

type Phase = "form" | "submitting" | "securing" | "confirmed";

export function BookingFlow() {
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>("form");

  const [selectedDateISO, setSelectedDateISO] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);
  const [isLoadingTimes, setIsLoadingTimes] = useState(false);
  const [availabilityError, setAvailabilityError] = useState("");
  const [exhaustedDates, setExhaustedDates] = useState<Set<string>>(new Set());
  const [availableDates, setAvailableDates] = useState<Set<string>>(new Set());
  const [visibleMonth, setVisibleMonth] = useState(() => getNairobiTodayISO().slice(0, 7));
  const [reloadKey, setReloadKey] = useState(0);
  const [localTime, setLocalTime] = useState<string | null>(null);

  const [formData, setFormData] = useState(initialFormState);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [bookingId, setBookingId] = useState<string | undefined>();

  const panelRef = useRef<HTMLDivElement>(null);
  const todayISO = getNairobiTodayISO();
  const calendarDates = useMemo(() => buildMonthDates(visibleMonth), [visibleMonth]);

  useEffect(() => {
    if (!selectedDateISO) return;
    let cancelled = false;

    fetch(`/api/bookings/availability?date=${selectedDateISO}`)
      .then((response) => response.json())
      .then((payload) => {
        if (cancelled) return;
        if (payload.success !== true) {
          setAvailabilityError(payload.error || "We couldn't load times for this date.");
          return;
        }
        const times: string[] = payload.times || [];
        setAvailableTimes(times);
        if (times.length === 0) {
          setExhaustedDates((prev) => new Set(prev).add(selectedDateISO));
        } else {
          setAvailableDates((prev) => new Set(prev).add(selectedDateISO));
          setExhaustedDates((prev) => {
            const next = new Set(prev);
            next.delete(selectedDateISO);
            return next;
          });
        }
      })
      .catch(() => {
        if (!cancelled) setAvailabilityError("We couldn't load times for this date — the connection may have dropped.");
      })
      .finally(() => {
        if (!cancelled) setIsLoadingTimes(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDateISO, reloadKey]);

  // Bring the panel back into view when the step changes on small screens.
  const scrollToPanel = () => {
    const panel = panelRef.current;
    if (panel && panel.getBoundingClientRect().top < 0) {
      panel.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    }
  };

  const handleSelectDate = (iso: string) => {
    if (iso < todayISO || exhaustedDates.has(iso)) return;
    setSelectedDateISO(iso);
    setSelectedTime(null);
    setLocalTime(null);
    setAvailableTimes([]);
    setAvailabilityError("");
    setIsLoadingTimes(true);
  };

  const retryAvailability = () => {
    setAvailabilityError("");
    setIsLoadingTimes(true);
    setReloadKey((k) => k + 1);
  };

  const handleSelectTime = (time: string) => {
    trackEvent("booking_start", { form_type: "consultation_booking" });
    setSelectedTime(time);
    setLocalTime(selectedDateISO ? localEquivalent(selectedDateISO, time) : null);
  };

  const handleFieldChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Error messages say how to fix the problem, not just that there is one.
  const validateDetails = () => {
    const errors: Record<string, string> = {};
    if (!formData.firstName.trim()) errors.firstName = "Please enter your first name.";
    if (!formData.lastName.trim()) errors.lastName = "Please enter your last name.";
    if (!formData.email.trim()) errors.email = "Please enter the email the confirmation should go to.";
    else if (!EMAIL_REGEX.test(formData.email.trim())) errors.email = "That email doesn't look complete — check for a missing @ or domain.";
    if (formData.phone.trim() && !PHONE_REGEX.test(formData.phone.trim())) errors.phone = "Please use a valid phone number.";
    setFormErrors(errors);
    const first = Object.keys(errors)[0];
    if (first) requestAnimationFrame(() => document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
    return !first;
  };

  const goToNextStep = () => {
    if (step === 0 && (!selectedDateISO || !selectedTime)) return;
    if (step === 1 && !validateDetails()) return;
    setStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    requestAnimationFrame(scrollToPanel);
  };

  const goToStep = (target: number) => {
    setStep(target);
    requestAnimationFrame(scrollToPanel);
  };

  const handleConfirm = async () => {
    if (!selectedDateISO || !selectedTime) return;

    setSubmitError("");
    setPhase("submitting");
    const eventId = newEventId();

    const reduceMotion = prefersReducedMotion();
    const buttonHoldMs = reduceMotion ? 0 : 450;
    const minTransitionMs = reduceMotion ? 0 : 900;

    // The real request fires immediately; the transitions only ever wait on it.
    const submission = fetch("/api/bookings/appointment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date: selectedDateISO,
        time: selectedTime,
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        businessName: formData.businessName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        discussionTopic: formData.discussionTopic,
        // Tracking is for the server-side Meta event only. Attribution reaches Zoho
        // Bookings only when ZOHO_BOOKINGS_ATTRIBUTION_FIELD names a configured field.
        ...formTrackingPayload(eventId),
      }),
    }).then(async (response) => ({ ok: response.ok, payload: await response.json() }));

    await wait(buttonHoldMs);
    setPhase("securing");
    const start = Date.now();

    try {
      const { ok, payload } = await submission;
      if (!ok || payload.success !== true) {
        setSubmitError(payload.error || "We couldn't confirm your consultation right now.");
        setPhase("form");
        return;
      }
      const elapsed = Date.now() - start;
      if (elapsed < minTransitionMs) await wait(minTransitionMs - elapsed);
      setBookingId(payload.data?.bookingId || undefined);
      trackEvent(
        "booking_complete",
        { form_type: "consultation_booking" },
        { eventId },
      );
      setPhase("confirmed");
    } catch {
      setSubmitError("We couldn't reach the booking system. Your details are still here — please try again.");
      setPhase("form");
    }
  };

  if (phase === "confirmed" && selectedDateISO && selectedTime) {
    return (
      <GrowthSessionConfirmed
        formattedDate={formatNairobiDate(selectedDateISO)}
        formattedTime={formatTime12h(selectedTime)}
        localTime={localTime}
        email={formData.email}
        discussionTopic={formData.discussionTopic}
        firstName={formData.firstName.trim()}
        bookingId={bookingId}
      />
    );
  }

  const isLocked = phase === "submitting";
  const selectedLabel = selectedDateISO ? formatNairobiDate(selectedDateISO) : "";
  const monthDate = new Date(`${visibleMonth}-01T00:00:00Z`);

  return (
    <div data-nia-quiet ref={panelRef} className="min-w-0 scroll-mt-24">
        <StepIndicator step={step} />
        <div className="mt-6 border-y border-white/10 bg-white/[0.015] px-4 py-6 sm:px-7 sm:py-8 lg:px-9 lg:py-9">
          {phase === "securing" ? (
            <SecuringSessionTransition />
          ) : (
            <>
              {step === 0 && (
                <section key="time" className="animate-step-fade" aria-labelledby="booking-time-heading">
                  <StepHeading number="01" id="booking-time-heading" title="Choose a date and time">
                    Live availability · East Africa Time
                  </StepHeading>

                  <div className="border-t border-white/10 pt-5">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <h3 className="font-display text-xl font-medium text-white sm:text-2xl">{MONTH_FORMATTER.format(monthDate)}</h3>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          aria-label="Previous month"
                          disabled={visibleMonth <= todayISO.slice(0, 7)}
                          onClick={() => setVisibleMonth((month) => shiftMonth(month, -1))}
                          className="flex size-11 items-center justify-center border border-white/15 text-white/70 transition hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <ChevronLeft size={18} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next month"
                          onClick={() => setVisibleMonth((month) => shiftMonth(month, 1))}
                          className="flex size-11 items-center justify-center border border-white/15 text-white/70 transition hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                        >
                          <ChevronRight size={18} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <div role="group" aria-label={`Dates in ${MONTH_FORMATTER.format(monthDate)}`} className="grid grid-cols-7 gap-1 sm:gap-2">
                      {WEEKDAYS.map((weekday) => (
                        <p key={weekday} className="pb-2 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-white/40 sm:text-[10px]">
                          {weekday}
                        </p>
                      ))}
                      {calendarDates.map((iso, index) => {
                        if (!iso) return <span key={`blank-${index}`} aria-hidden="true" />;
                        const date = new Date(`${iso}T00:00:00Z`);
                        const dayOfWeek = date.getUTCDay();
                        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
                        const isPast = iso < todayISO;
                        const isUnavailable = exhaustedDates.has(iso);
                        const isDisabled = isPast || isWeekend || isUnavailable;
                        const isSelected = selectedDateISO === iso;
                        const hasLiveAvailability = availableDates.has(iso);
                        return (
                          <button
                            key={iso}
                            type="button"
                            disabled={isDisabled}
                            onClick={() => handleSelectDate(iso)}
                            aria-pressed={isSelected}
                            aria-label={`${formatNairobiDate(iso)}${hasLiveAvailability ? ", times available" : isUnavailable ? ", no times available" : ""}`}
                            className={`relative aspect-square min-h-10 border text-sm transition sm:min-h-12 sm:text-base ${
                              isSelected && !isUnavailable
                                ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-on-primary)]"
                                : isDisabled
                                  ? "cursor-not-allowed border-transparent text-white/20"
                                  : "border-white/10 text-white/80 hover:border-white/35 hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--color-primary)]"
                            }`}
                          >
                            {date.getUTCDate()}
                            {hasLiveAvailability && !isSelected ? <span aria-hidden="true" className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-[var(--color-primary)]" /> : null}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-4 text-xs leading-5 text-white/40">Choose a weekday to check live availability. Weekends are unavailable.</p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-6" aria-live="polite">
                    {!selectedDateISO ? (
                      <p className="text-sm text-white/55">Select a day to see available times.</p>
                    ) : (
                      <>
                        <p className="text-sm font-medium text-white">{selectedLabel}</p>
                        {isLoadingTimes ? (
                          <>
                            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3" aria-hidden="true">
                              {[0, 1, 2, 3, 4, 5].map((index) => (
                                <span key={index} className="h-12 animate-pulse bg-white/[0.05]" />
                              ))}
                            </div>
                            <p className="sr-only">Checking availability…</p>
                          </>
                        ) : availabilityError ? (
                          <div className="mt-4 flex flex-wrap items-center gap-4">
                            <FieldError message={availabilityError} />
                            <button type="button" onClick={retryAvailability} className="text-sm font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-[var(--color-primary)]">
                              Try again
                            </button>
                          </div>
                        ) : availableTimes.length === 0 ? (
                          <p className="mt-4 text-sm text-white/60">No times are left on this day. Please choose another day above.</p>
                        ) : (
                          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label="Available times">
                            {availableTimes.map((time) => {
                              const isSelected = selectedTime === time;
                              return (
                                <button
                                  key={time}
                                  type="button"
                                  onClick={() => handleSelectTime(time)}
                                  aria-pressed={isSelected}
                                  className={`min-h-12 border px-3 text-sm transition ${
                                    isSelected
                                      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-white"
                                      : "border-white/10 text-white/80 hover:border-white/25 hover:bg-white/[0.04]"
                                  }`}
                                >
                                  {formatTime12h(time)}
                                </button>
                              );
                            })}
                          </div>
                        )}
                        {selectedTime && localTime ? <p className="mt-3 text-xs text-white/50">That&apos;s {localTime}.</p> : null}
                      </>
                    )}
                  </div>

                  <StepFooter
                    note={selectedTime ? `${selectedLabel} · ${formatTime12h(selectedTime)} EAT` : "Availability comes directly from our calendar."}
                    onNext={goToNextStep}
                    nextDisabled={!selectedDateISO || !selectedTime}
                    nextLabel="Continue to details →"
                  />
                </section>
              )}

              {step === 1 && (
                <section key="details" className="animate-step-fade" aria-labelledby="booking-details-heading">
                  <StepHeading number="02" id="booking-details-heading" title="Your details" />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormInput label="First name" name="firstName" value={formData.firstName} onChange={handleFieldChange} required autoComplete="given-name" error={formErrors.firstName} />
                    <FormInput label="Last name" name="lastName" value={formData.lastName} onChange={handleFieldChange} required autoComplete="family-name" error={formErrors.lastName} />
                    <FormInput label="Company / Organisation (optional)" name="businessName" value={formData.businessName} onChange={handleFieldChange} autoComplete="organization" error={formErrors.businessName} />
                    <FormInput label="Email" name="email" type="email" inputMode="email" value={formData.email} onChange={handleFieldChange} placeholder="you@company.com" required autoComplete="email" error={formErrors.email} />
                    <FormInput label="Phone (optional)" name="phone" type="tel" inputMode="tel" value={formData.phone} onChange={handleFieldChange} placeholder="+254…" autoComplete="tel" error={formErrors.phone} />
                  </div>

                  <div className="mt-6">
                    <SingleChoiceCards
                      label="What would you like to discuss? (optional)"
                      name="discussionTopic"
                      value={formData.discussionTopic}
                      onSelect={(value) => {
                        setFormData((prev) => ({ ...prev, discussionTopic: value }));
                        setFormErrors((prev) => ({ ...prev, discussionTopic: "" }));
                      }}
                      options={[...DISCUSSION_TOPICS]}
                      columns={3}
                    />
                  </div>

                  <StepFooter onBack={() => goToStep(0)} onNext={goToNextStep} nextLabel="Review booking →" />
                </section>
              )}

              {step === 2 && selectedDateISO && selectedTime && (
                <section key="confirm" className="animate-step-fade" aria-labelledby="booking-confirm-heading">
                  <StepHeading number="03" id="booking-confirm-heading" title="Review and confirm">
                    Check the details — you can change anything before confirming.
                  </StepHeading>

                  <dl className="divide-y divide-white/10 border-y border-white/10 text-sm">
                    <SummaryRow label="Consultation" value="Business Growth Consultation · 30 minutes" />
                    <SummaryRow label="When" value={`${selectedLabel} · ${formatTime12h(selectedTime)} EAT`} action={{ label: "Change", onClick: () => goToStep(0) }} />
                    {localTime ? <SummaryRow label="Your time" value={localTime.replace(/ your time/, "")} /> : null}
                    <SummaryRow label="Name" value={`${formData.firstName} ${formData.lastName}`.trim()} action={{ label: "Edit", onClick: () => goToStep(1) }} />
                    {formData.businessName ? <SummaryRow label="Company / Organisation" value={formData.businessName} /> : null}
                    <SummaryRow label="Email" value={formData.email} />
                    {formData.phone ? <SummaryRow label="Phone" value={formData.phone} /> : null}
                    {formData.discussionTopic ? <SummaryRow label="Discuss" value={formData.discussionTopic} /> : null}
                  </dl>

                  <p className="text-sm">We use your details to arrange this consultation. <a href="/privacy-policy" target="_blank" rel="noopener" className="underline">Privacy Policy</a></p>
                  {submitError ? (
                    <div role="alert" className="mt-5 border-l-2 border-red-400/70 bg-red-500/[0.06] px-4 py-3">
                      <p className="text-sm text-red-200">{submitError}</p>
                      <button type="button" onClick={() => goToStep(0)} className="mt-2 text-sm font-semibold text-white underline decoration-white/30 underline-offset-4">
                        Choose another time
                      </button>
                    </div>
                  ) : null}

                  <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button type="button" onClick={() => goToStep(1)} disabled={isLocked} className="text-sm font-medium text-white/60 hover:text-white disabled:opacity-50">
                      ← Back
                    </button>
                    <Button onClick={handleConfirm} disabled={isLocked} variant="primary">
                      {isLocked ? (
                        <span className="inline-flex items-center gap-2">
                          Confirming
                          <span className="inline-flex gap-0.5" aria-hidden="true">
                            <span className="h-1 w-1 animate-pulse rounded-full bg-current" style={{ animationDelay: "0ms" }} />
                            <span className="h-1 w-1 animate-pulse rounded-full bg-current" style={{ animationDelay: "150ms" }} />
                            <span className="h-1 w-1 animate-pulse rounded-full bg-current" style={{ animationDelay: "300ms" }} />
                          </span>
                        </span>
                      ) : (
                        "Confirm my consultation"
                      )}
                    </Button>
                  </div>
                </section>
              )}
            </>
          )}
        </div>
    </div>
  );
}

function StepIndicator({ step }: { step: number }) {
  return (
    <>
      <p aria-live="polite" className="sr-only">
        Step {step + 1} of {STEPS.length}: {STEPS[step]}
      </p>
      <ol className="flex items-center gap-3" aria-label="Booking progress">
        {STEPS.map((label, index) => {
          const isActive = index === step;
          const isDone = index < step;
          return (
            <li key={label} className="flex flex-1 items-center gap-3 last:flex-none">
              <span className="flex items-center gap-2">
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] transition ${
                    isActive ? "bg-[var(--color-primary)] text-[var(--color-on-primary)]" : isDone ? "bg-white/15 text-white" : "border border-white/15 text-white/40"
                  }`}
                >
                  {isDone ? "✓" : index + 1}
                </span>
                <span className={`text-xs font-medium ${isActive ? "text-white" : "text-white/45"}`}>{label}</span>
              </span>
              {index < STEPS.length - 1 && <span className="h-px flex-1 bg-white/10" aria-hidden />}
            </li>
          );
        })}
      </ol>
    </>
  );
}

function StepHeading({ number, id, title, children }: { number: string; id: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-primary)]">{number}</p>
      <h2 id={id} className="mt-2 font-display text-2xl font-medium tracking-tight text-white sm:text-[1.75rem]">
        {title}
      </h2>
      {children ? <p className="mt-2 text-sm leading-6 text-white/55">{children}</p> : null}
    </div>
  );
}

function StepFooter({
  note,
  onBack,
  onNext,
  nextDisabled,
  nextLabel,
}: {
  note?: string;
  onBack?: () => void;
  onNext: () => void;
  nextDisabled?: boolean;
  nextLabel: string;
}) {
  return (
    <div className="mt-8 flex flex-col-reverse gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
      {onBack ? (
        <button type="button" onClick={onBack} className="self-start text-sm font-medium text-white/60 hover:text-white sm:self-auto">
          ← Back
        </button>
      ) : (
        <p className="text-sm text-white/50">{note}</p>
      )}
      <Button onClick={onNext} disabled={nextDisabled} variant="primary" className="w-full sm:w-auto">
        {nextLabel}
      </Button>
    </div>
  );
}

function SummaryRow({ label, value, action }: { label: string; value: string; action?: { label: string; onClick: () => void } }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-3">
      <dt className="shrink-0 text-white/45">{label}</dt>
      <dd className="flex items-baseline gap-3 text-right font-medium text-white">
        {value}
        {action ? (
          <button type="button" onClick={action.onClick} className="text-xs font-semibold text-[var(--color-primary)] hover:text-white">
            {action.label}
          </button>
        ) : null}
      </dd>
    </div>
  );
}
