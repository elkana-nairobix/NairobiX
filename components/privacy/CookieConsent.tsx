"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { activatePage, measurePage, pageFields, publicPage, pixelPage, type PublicPages } from "@/lib/measurement";
import { TRACKING } from "@/lib/tracking-config";
import { COOKIE_CONSENT_KEY, hasGpcSignal } from "@/lib/cookie-consent";

type ConsentChoice = { version: 1; analytics: boolean; marketing: boolean };
type DraftChoice = { analytics: boolean; marketing: boolean };

type MetaPixelQueue = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
};

function readChoice(): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<ConsentChoice>;
    if (value.version !== 1 || typeof value.analytics !== "boolean" || typeof value.marketing !== "boolean") return null;
    const marketing = value.marketing && !hasGpcSignal();
    if (value.marketing && !marketing) {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify({ version: 1, analytics: value.analytics, marketing: false }));
    }
    return { version: 1, analytics: value.analytics, marketing };
  } catch {
    return null;
  }
}

function appendScript(id: string, src: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = src;
  document.head.appendChild(script);
}

function ensureGoogleLayer(analytics: boolean, marketing: boolean) {
  const state = document.documentElement.dataset;
  window.dataLayer ??= [];
  window.gtag ??= function gtag() {
    // Consent commands use the Google arguments queue, including in GTM mode.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  if (!state.nxGoogleConsent) {
    window.gtag("consent", "default", {
      analytics_storage: "denied", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied",
    });
  }
  const consent = JSON.stringify([analytics, marketing]);
  if (state.nxGoogleConsent === consent) return;
  state.nxGoogleConsent = consent;
  window.gtag("consent", "update", {
    analytics_storage: analytics ? "granted" : "denied",
    ad_storage: marketing ? "granted" : "denied",
    ad_user_data: marketing ? "granted" : "denied",
    ad_personalization: marketing ? "granted" : "denied",
  });

  if (TRACKING.gtmId) {
    // The container currently owns analytics only. Meta has its own consent gate.
    const start = analytics && !state.nxGoogleStarted;
    if (start) {
      state.nxGoogleStarted = "true";
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    }
    if (state.nxGoogleStarted) {
      window.dataLayer.push({
        event: "nx_consent", nx_analytics: analytics, nx_marketing: marketing,
        ...(analytics ? pageFields() : {}),
      });
    }
    if (start) appendScript("nairobix-google-tag-manager", "https://www.googletagmanager.com/gtm.js?id=" + TRACKING.gtmId);
    return;
  }

  // Transitional direct owner, retained until the verified GTM cutover.
  if (!analytics || state.nxGoogleStarted) return;
  state.nxGoogleStarted = "true";
  window.gtag("js", new Date());
  window.gtag("set", pageFields());
  window.gtag("config", TRACKING.ga4Id, {
    send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
  });
  appendScript("nairobix-ga4", "https://www.googletagmanager.com/gtag/js?id=" + TRACKING.ga4Id);
}

function ensureMetaPixel() {
  if (!TRACKING.metaPixelId) return;
  if (!window.fbq) {
    const fbq: MetaPixelQueue = function (...args: unknown[]) {
      const queue = fbq;
      if (queue.callMethod) queue.callMethod(...args);
      else queue.queue.push(args);
    } as MetaPixelQueue;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    window.fbq = fbq;
    window._fbq = fbq;
    appendScript("nairobix-meta-pixel", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("set", "autoConfig", false, TRACKING.metaPixelId);
    window.fbq("init", TRACKING.metaPixelId);
  }
  window.fbq("consent", "grant");
}

function syncTracking(choice: ConsentChoice) {
  try {
    applyTracking(choice);
  } catch {
    // A blocked vendor must not interrupt consent changes or navigation.
  }
}

function applyTracking(choice: ConsentChoice) {
  const analytics = publicPage() && choice.analytics && !!TRACKING.ga4Id;
  if (TRACKING.ga4Id) Object.assign(window, { ["ga-disable-" + TRACKING.ga4Id]: !analytics });
  const marketing = publicPage() && choice.marketing && !hasGpcSignal();
  if (publicPage() || document.documentElement.dataset.nxGoogleStarted) ensureGoogleLayer(analytics, marketing);
  if (marketing && pixelPage()) {
    ensureMetaPixel();
  } else if (window.fbq && TRACKING.metaPixelId) {
    window.fbq("consent", "revoke");
  }
}

function clearDeclinedStorage(choice: DraftChoice | null) {
  try {
    if (!choice?.marketing) {
      for (const key of ["nx_lead_source", "nx_lead_source_medium", "nx_lead_source_campaign", "nx_touch_v1"]) {
        window.localStorage.removeItem(key);
      }
    }
    if (!choice?.analytics) {
      for (const key of Object.keys(sessionStorage)) {
        if (key.startsWith("nx_evt_")) sessionStorage.removeItem(key);
      }
    }
  } catch {
    // Storage can be restricted by browser privacy settings.
  }
  let cookies: string;
  try { cookies = document.cookie; } catch { return; }
  const names = cookies.split(";").map((cookie) => cookie.trim().split("=")[0]);
  const optional = names.filter((name) =>
    (!choice?.analytics && /^(_ga($|_)|_gid$|_gat)/.test(name)) ||
    (!choice?.marketing && /^(_gcl_|_fbp$|_fbc$)/.test(name))
  );
  for (const name of optional) {
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.nairobix.com; SameSite=Lax`;
  }
}

function updateTracking(next: ConsentChoice | null) {
  // A running third-party script cannot be unloaded by removing its script element.
  const unload = (!next?.analytics && document.documentElement.dataset.nxGoogleStarted) ||
    (!next?.marketing && document.getElementById("nairobix-meta-pixel"));
  syncTracking(next ?? { version: 1, analytics: false, marketing: false });
  clearDeclinedStorage(next);
  if (unload) window.location.reload();
}

export function CookiePreferencesButton({ className = "", label = "Cookie preferences" }: { className?: string; label?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event("nairobix:open-cookie-preferences"))}
    >
      {label}
    </button>
  );
}

function Toggle({
  checked,
  disabled,
  label,
  onChange,
}: {
  checked: boolean;
  disabled?: boolean;
  label: string;
  onChange?: (checked: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111113] disabled:cursor-not-allowed ${checked ? "border-[#F97316] bg-[#F97316]" : "border-white/25 bg-white/10"}`}
    >
      <span className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform motion-reduce:transition-none ${checked ? "translate-x-5" : "translate-x-1"}`} />
    </button>
  );
}

export function CookieConsent({ pages }: { pages: PublicPages }) {
  const pathname = usePathname();
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [ready, setReady] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [draft, setDraft] = useState<DraftChoice>({ analytics: false, marketing: false });
  const closeRef = useRef<HTMLButtonElement>(null);
  const manageRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const lastPageRef = useRef({ pathname: "", analytics: false, marketing: false });
  const gpc = ready && hasGpcSignal();

  const restoreFocus = useCallback(() => {
    requestAnimationFrame(() => {
      const opener = openerRef.current;
      // Opening preferences unmounts the notice and its original button.
      (opener?.isConnected ? opener : manageRef.current)?.focus();
    });
  }, []);

  const applyChoice = useCallback((next: DraftChoice) => {
    let saved: ConsentChoice = { version: 1, analytics: next.analytics, marketing: next.marketing && !hasGpcSignal() };
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(saved));
    } catch {
      // Other measurement code reads storage. Fail closed if it cannot be updated.
      try { window.localStorage.removeItem(COOKIE_CONSENT_KEY); } catch { /* Storage is blocked. */ }
      saved = { version: 1, analytics: false, marketing: false };
    }
    setChoice(saved);
    setDraft({ analytics: saved.analytics, marketing: saved.marketing });
    setPreferencesOpen(false);
    restoreFocus();
    updateTracking(saved);
  }, [restoreFocus]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const stored = readChoice();
      clearDeclinedStorage(stored);
      setChoice(stored);
      setDraft({ analytics: stored?.analytics ?? false, marketing: stored?.marketing ?? false });
      setReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const allowed = activatePage(pathname, pages);
    const analytics = allowed && choice?.analytics === true && !!TRACKING.ga4Id;
    const marketing = allowed && choice?.marketing === true && !hasGpcSignal();
    const previous = lastPageRef.current;
    syncTracking(choice ?? { version: 1, analytics: false, marketing: false });
    if (analytics && (pathname !== previous.pathname || !previous.analytics)) measurePage(pages);
    if (marketing && (pathname !== previous.pathname || !previous.marketing)) {
      try {
        if (pixelPage()) window.fbq?.("track", "PageView");
      } catch {
        // Keep first-party attribution independent of the Pixel.
      }
      window.dispatchEvent(new Event("nairobix:marketing-page"));
    }
    lastPageRef.current = { pathname, analytics, marketing };
  }, [choice, pathname, ready, pages]);

  useEffect(() => {
    const open = () => {
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const current = readChoice();
      setDraft({ analytics: current?.analytics ?? false, marketing: current?.marketing ?? false });
      setPreferencesOpen(true);
    };
    window.addEventListener("nairobix:open-cookie-preferences", open);
    return () => window.removeEventListener("nairobix:open-cookie-preferences", open);
  }, []);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== COOKIE_CONSENT_KEY && event.key !== null) return;
      const next = readChoice();
      setChoice(next);
      setDraft({ analytics: next?.analytics ?? false, marketing: next?.marketing ?? false });
      updateTracking(next);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!preferencesOpen) return;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreferencesOpen(false);
        restoreFocus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [preferencesOpen, restoreFocus]);

  if (!ready) return null;

  const showNotice = choice === null && !preferencesOpen;
  const showPreferences = preferencesOpen;
  if (!showNotice && !showPreferences) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie consent"
      className="cookie-consent fixed bottom-[calc(env(safe-area-inset-bottom)+5.25rem)] left-3 z-[60] w-[calc(100%-1.5rem)] max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-md border border-white/20 bg-[#111113] p-4 text-white shadow-[0_12px_36px_rgba(0,0,0,0.42)] sm:bottom-6 sm:left-auto sm:right-24 sm:w-[min(680px,calc(100vw-7rem))] sm:p-4"
    >
      {showNotice ? (
        <div className="flex flex-col gap-3 sm:gap-3">
          <div className="min-w-0">
            <p className="font-display text-xl mb-1">Your privacy. Your choice.</p>
            <p className="text-[13px] leading-5 text-white/80">
              We use essential technologies to operate our website. With your permission, we may also use optional technologies to improve your experience and understand website performance.
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 text-xs">
              <button
                ref={manageRef}
                type="button"
                onClick={() => {
                  openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                  setDraft({ analytics: false, marketing: false });
                  setPreferencesOpen(true);
                }}
                className="rounded-sm text-[#F97316] underline decoration-[#F97316]/40 underline-offset-2 hover:decoration-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                Manage preferences
              </button>
              <Link prefetch={false} href="/privacy-policy" className="mr-2 text-xs text-white/75 underline underline-offset-2">Privacy Policy</Link>
              <Link prefetch={false} href="/cookie-policy" className="rounded-sm text-white/70 underline decoration-white/20 underline-offset-2 hover:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]">
                Cookie Policy
              </Link>
            </div>
          </div>
          <div className="grid shrink-0 grid-cols-2 gap-2 sm:max-w-sm">
            <button type="button" onClick={() => applyChoice({ analytics: false, marketing: false })} className="cookie-action">
              Reject optional
            </button>
            <button type="button" onClick={() => applyChoice({ analytics: true, marketing: true })} className="cookie-action">
              Accept all
            </button>
          </div>
        </div>
      ) : (
        <section role="dialog" aria-labelledby="cookie-preferences-title" aria-describedby="cookie-preferences-description">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F97316]">Privacy settings</p>
              <h2 id="cookie-preferences-title" className="mt-1 text-sm font-semibold text-white">Cookie preferences</h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close cookie preferences"
              onClick={() => {
                setPreferencesOpen(false);
                restoreFocus();
              }}
              className="rounded-md p-1 text-white/60 hover:bg-white/8 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4"><path d="m5 5 10 10M15 5 5 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </button>
          </div>
          <p id="cookie-preferences-description" className="mt-2 text-xs leading-5 text-white/65">
            Essential storage is always on. Choose whether NairobiX may use optional analytics and marketing technologies.
          </p>
          <div className="mt-3 divide-y divide-white/8 border-y border-white/8">
            <div className="flex items-center justify-between gap-4 py-2.5">
              <div><p className="text-xs font-medium text-white">Essential</p><p className="mt-0.5 text-[11px] text-white/70">Core site functions and your saved choice</p></div>
              <span className="text-[11px] font-medium text-white/70">Always active</span>
            </div>
            <div className="flex items-center justify-between gap-4 py-2.5">
              <div><p className="text-xs font-medium text-white">Analytics</p><p className="mt-0.5 text-[11px] text-white/70">Helps us understand site usage (Google Analytics)</p></div>
              <Toggle label="Allow analytics cookies" checked={draft.analytics} onChange={(analytics) => setDraft((value) => ({ ...value, analytics }))} />
            </div>
            <div className="flex items-center justify-between gap-4 py-2.5">
              <div><p className="text-xs font-medium text-white">Marketing</p><p className="mt-0.5 text-[11px] text-white/70">Links campaigns to enquiries and measures advertising</p></div>
              <Toggle label={gpc ? "Marketing disabled by your Global Privacy Control signal" : "Allow marketing cookies"} checked={!gpc && draft.marketing} disabled={gpc} onChange={(marketing) => setDraft((value) => ({ ...value, marketing }))} />
            </div>
          </div>
          {gpc ? <p className="mt-2 text-[11px] leading-4 text-white/70">Your browser’s Global Privacy Control signal keeps marketing off.</p> : null}
          <div className="mt-3 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => applyChoice({ analytics: false, marketing: false })} className="cookie-action">Reject optional</button>
            <button type="button" onClick={() => applyChoice(draft)} className="cookie-action">Save preferences</button>
            <button type="button" onClick={() => applyChoice({ analytics: true, marketing: true })} className="cookie-action">Accept all</button>
          </div>
          <Link prefetch={false} href="/privacy-policy" className="mr-2 text-xs text-white/75 underline underline-offset-2">Privacy Policy</Link>
              <Link prefetch={false} href="/cookie-policy" className="mt-2 inline-flex rounded-sm text-[11px] text-white/70 underline decoration-white/20 underline-offset-2 hover:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]">Read the Cookie Policy</Link>
        </section>
      )}
    </aside>
  );
}
