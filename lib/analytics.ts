import { measureAction, publicPage, pixelPage, type Action } from "@/lib/measurement";
import { TRACKING } from "@/lib/tracking-config";
import { getAttributionPayload, getMetaBrowserIds } from "@/lib/attribution";
import { hasMarketingConsent } from "@/lib/cookie-consent";

type Params = Record<string, string | number | boolean | undefined>;

const META_EVENT: Partial<Record<Action, "Lead" | "Contact" | "Schedule">> = {
  generate_lead: "Lead",
  assessment_complete: "Lead",
  booking_complete: "Schedule",
  contact_submit: "Contact",
};

/** Compatibility helper for existing marketing call sites, including GPC handling. */
export function adTrackingAllowed(): boolean {
  return publicPage() && hasMarketingConsent();
}

/** A per-conversion ID shared by the browser Pixel and the server Conversions API for deduplication. */
export function newEventId(): string {
  if (!adTrackingAllowed() || !TRACKING.metaPixelId) return "";
  try {
    return crypto.randomUUID();
  } catch {
    return "";
  }
}

// IDs stay out of the shared layer. Only Meta uses them to match a CAPI event.
const sent = new Set<string>();

export function trackEvent(name: Action, params: Params = {}, options: { eventId?: string } = {}) {
  if (!publicPage()) return;
  const { eventId } = options;
  if (eventId) {
    if (sent.has(eventId)) return;
    sent.add(eventId);
  }
  measureAction(name, params);
  if (name === "generate_lead" && params.form_type !== "get_started" && params.form_type !== "request_solution") return;
  const metaEvent = META_EVENT[name];
  if (!metaEvent || !eventId || !pixelPage() || !adTrackingAllowed()) return;
  try {
    window.fbq?.("track", metaEvent, {}, { eventID: eventId });
  } catch {
    // A provider failure must not affect the form confirmation.
  }
}

export function metaTracking(eventId: string) {
  const adConsent = !!eventId && adTrackingAllowed();
  if (!adConsent) return { adConsent: false };
  const context = { eventId, pageUrl: window.location.origin + window.location.pathname, adConsent };
  try {
    return { ...context, ...getMetaBrowserIds() };
  } catch {
    return context;
  }
}

/**
 * The tracking context a form sends alongside its fields: attribution for the
 * CRM, and the event ID + Meta browser IDs the server needs to send the
 * matching Conversions API event. Never forwarded to Zoho as-is.
 */
export function formTrackingPayload(eventId: string) {
  const marketingConsent = adTrackingAllowed();
  return {
    ...(marketingConsent ? { Attribution: getAttributionPayload() } : {}),
    Tracking: metaTracking(eventId),
  };
}
