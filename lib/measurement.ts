import { TRACKING } from "@/lib/tracking-config";
import { hasAnalyticsConsent } from "@/lib/cookie-consent";

export type PublicPages = Record<string, string>; // Published path → article category or empty string
const origin = "https://www.nairobix.com";
const solutions = ["digital-marketing", "web-digital-solutions", "ai-automation", "crm-business-systems"];
let activePath = "";
let previousLocation = "";
let safePixelReferrer = false;

type BusinessEvent = "page_view" | "view_solution" | "view_insight" | "get_started_click" |
  "enquiry_start" | "demo_engagement" | "nia_open" | "generate_lead" |
  "partnership_application" | "general_enquiry" | "booking_start" | "booking_complete";
export type Action = Exclude<BusinessEvent, "page_view" | "view_solution" | "view_insight"> |
  "assessment_start" | "assessment_complete" | "contact_submit";

export function productionSite() {
  const environment = process.env.NEXT_PUBLIC_VERCEL_ENV;
  return typeof window !== "undefined" && process.env.NODE_ENV === "production" &&
    (!environment || environment === "production") && window.location.origin === origin;
}

// Only paths supplied by the server's public content catalogue can become active.
export function activatePage(path: string, pages: PublicPages) {
  const next = productionSite() && path === window.location.pathname && Object.hasOwn(pages, path) ? path : "";
  // Pixel reads the raw document URL and referrer itself. Never give it a
  // private referring document, including a proposal opened in the same tab.
  safePixelReferrer = true;
  if (typeof document !== "undefined" && document.referrer) {
    try {
      const ref = new URL(document.referrer);
      safePixelReferrer = !ref.search && !ref.hash &&
        (ref.origin === origin ? Object.hasOwn(pages, ref.pathname) : ref.pathname === "/");
    } catch { safePixelReferrer = false; }
  }
  if (next !== activePath) {
    previousLocation = activePath && next && hasAnalyticsConsent() ? origin + activePath : "";
    activePath = next;
  }
  return !!next;
}

export function publicPage() {
  return !!activePath && activePath === window.location.pathname;
}

export function pixelPage() {
  return publicPage() && safePixelReferrer && !window.location.search &&
    ["", "#enquiries", "#how-we-work", "#in-practice", "#faq"].includes(window.location.hash);
}

export function pageFields() {
  return {
    page_location: origin + activePath,
    page_referrer: previousLocation,
    page_title: activePath === "/" ? "NairobiX" : activePath.slice(1).replaceAll("-", " "),
  };
}

function send(name: BusinessEvent, fields: Record<string, string>) {
  if (!publicPage() || !hasAnalyticsConsent() || !TRACKING.ga4Id) return;
  try {
    if (TRACKING.gtmId) {
      // GTM retains values across pushes. Explicitly clear every optional field.
      window.dataLayer?.push({
        event: "nx_" + name, nx_event: name, ...pageFields(),
        solution_id: undefined, article_slug: undefined, content_category: undefined,
        cta_location: undefined, form_type: undefined, demo_type: undefined, ...fields,
      });
      return;
    }
    window.gtag?.("event", name, { ...fields, ...pageFields(), send_to: TRACKING.ga4Id });
  } catch {
    // Measurement must never turn a confirmed submission into a retry.
  }
}

export function measurePage(pages: PublicPages) {
  if (!publicPage()) return;
  try { window.gtag?.("set", pageFields()); } catch { return; }
  send("page_view", {});
  const solution = solutions.find(id => activePath === "/solutions/" + id);
  if (solution) send("view_solution", { solution_id: solution });
  const category = pages[activePath];
  if (category && activePath.startsWith("/insights/")) {
    send("view_insight", { article_slug: activePath.slice(10), content_category: category });
  }
}

// Each event constructs its own payload. Never forward DOM text, input values or arbitrary objects.
const forms = ["get_started", "request_solution", "growth_assessment", "business_growth_audit", "contact", "partner", "consultation_booking"];
const demos = ["store", "automation", "crm"];
const placements = ["header", "footer", "page"];
const once = new Set<string>();

export function measureAction(name: Action, params: Record<string, unknown>) {
  if (!publicPage() || !hasAnalyticsConsent() || !TRACKING.ga4Id) return;
  const form = forms.find(value => value === params.form_type);
  const demo = demos.find(value => value === params.demo_type);
  const placement = placements.find(value => value === params.cta_location);
  if (name === "nia_open") return send(name, {});
  if (name === "get_started_click" && placement) return send(name, { cta_location: placement });
  if (name === "demo_engagement" && demo) return sendOnce(name, { demo_type: demo });
  if (!form) return;
  const fields = { form_type: form };
  if (name === "enquiry_start" || name === "assessment_start") return sendOnce("enquiry_start", fields);
  if (name === "partnership_application" && form === "partner") return send(name, fields);
  if (name === "contact_submit" && form === "contact") return send("general_enquiry", fields);
  if (name === "booking_start" && form === "consultation_booking") return sendOnce(name, fields);
  if (name === "booking_complete" && form === "consultation_booking") return send(name, fields);
  if ((name === "generate_lead" || name === "assessment_complete") &&
      ["get_started", "request_solution", "growth_assessment", "business_growth_audit"].includes(form)) {
    send("generate_lead", fields);
  }
}

function sendOnce(name: BusinessEvent, fields: Record<string, string>) {
  const key = "nx_evt_" + name + "_" + Object.values(fields)[0];
  if (once.has(key)) return;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    // In-memory deduplication still works when session storage is blocked.
  }
  once.add(key);
  send(name, fields);
}
