import { TRACKING } from "@/lib/tracking-config";

// Meta Conversions API — server-side events that mirror the browser Pixel.
// Off unless both NEXT_PUBLIC_META_PIXEL_ID and META_CAPI_ACCESS_TOKEN are
// set. Each event carries the same event_id as its Pixel event, so Meta
// counts it once. Never send form values or hashes of contact details.
const GRAPH_VERSION = process.env.META_GRAPH_API_VERSION || "v25.0";
const origin = "https://www.nairobix.com";
const allowedPaths = new Set(["/", "/get-started", "/business-growth-audit", "/request-solution", "/contact", "/book"]);

export type MetaServerEvent = {
  eventName: "Lead" | "Schedule" | "Contact";
  eventId: string;
  sourceUrl: string;
  fbp?: string;
  fbc?: string;
  ip?: string | null;
  userAgent?: string | null;
};

export function metaCapiEnabled() {
  return process.env.NODE_ENV === "production" &&
    (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production") &&
    Boolean(TRACKING.metaPixelId && process.env.META_CAPI_ACCESS_TOKEN);
}

export async function sendMetaEvent(event: MetaServerEvent): Promise<void> {
  if (!metaCapiEnabled()) return;

  const userData: Record<string, unknown> = {};
  if (event.fbp) userData.fbp = event.fbp;
  if (event.fbc) userData.fbc = event.fbc;
  if (event.ip) userData.client_ip_address = event.ip;
  if (event.userAgent) userData.client_user_agent = event.userAgent;

  const body: Record<string, unknown> = {
    data: [
      {
        event_name: event.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: event.eventId,
        action_source: "website",
        event_source_url: event.sourceUrl,
        user_data: userData,
      },
    ],
  };
  if (process.env.META_CAPI_TEST_EVENT_CODE) body.test_event_code = process.env.META_CAPI_TEST_EVENT_CODE;

  try {
    const response = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${TRACKING.metaPixelId}/events`,
      { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.META_CAPI_ACCESS_TOKEN}` }, body: JSON.stringify(body), signal: AbortSignal.timeout(5000) },
    );
    if (!response.ok) console.error("Integration request failed");
  } catch {
    console.error("Integration request failed");
  }
}

/** Reads the request context CAPI needs; server events require affirmative Marketing consent. */
export function requestContext(request: Request, body: Record<string, unknown>) {
  const tracking = (typeof body.Tracking === "object" && body.Tracking) || {};
  const t = tracking as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" && v.length < 500 ? v : undefined);
  const sourceUrl = str(t.pageUrl) ?? "";
  const validSource = new URL(request.url).origin === origin &&
    sourceUrl.startsWith(origin) && allowedPaths.has(sourceUrl.slice(origin.length));
  const eventId = str(t.eventId);
  const optedOut = request.headers.get("sec-gpc") === "1" || t.adConsent !== true;
  return {
    optedOut,
    eventId: validSource && eventId && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(eventId) ? eventId : undefined,
    sourceUrl: validSource ? sourceUrl : "",
    fbp: /^fb\.\d+\.\d{13}\.\d+$/.test(str(t.fbp) ?? "") ? str(t.fbp) : undefined,
    fbc: /^fb\.\d+\.\d{13}\.[A-Za-z0-9_-]+$/.test(str(t.fbc) ?? "") ? str(t.fbc) : undefined,
    ip: request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null,
    userAgent: request.headers.get("user-agent"),
  };
}
