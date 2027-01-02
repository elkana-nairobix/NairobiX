import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";

process.env.NEXT_PUBLIC_GTM_ID = "";
process.env.NEXT_PUBLIC_GA4_ID = "G-N6Y84V1D2Z";
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (["@/lib/tracking-config", "@/lib/cookie-consent"].includes(specifier)) {
      return { shortCircuit: true, url: new URL("../" + specifier.slice(2) + ".ts", import.meta.url).href };
    }
    return next(specifier, context);
  },
});
const { activatePage, productionSite, measurePage, measureAction } = await import("../lib/measurement.ts");
hooks.deregister();

test("only production public paths and consented, allowlisted actions reach GA", () => {
  const events = [];
  const location = { origin: "https://www.nairobix.com", pathname: "/", search: "?token=private", hash: "#private" };
  const choice = { version: 1, analytics: false, marketing: false };
  const pages = { "/": "", "/solutions/ai-automation": "", "/insights/article": "Marketing" };
  globalThis.window = { location, localStorage: { getItem: () => JSON.stringify(choice) },
    gtag: (cmd, name, fields) => { if (cmd === "event") events.push({ name, fields }); } };
  Object.defineProperty(globalThis, "sessionStorage", { value: new Map() });
  sessionStorage.getItem = sessionStorage.get;
  sessionStorage.setItem = sessionStorage.set;
  process.env.NODE_ENV = "development";
  assert.equal(productionSite(), false);
  process.env.NODE_ENV = "production";
  process.env.NEXT_PUBLIC_VERCEL_ENV = "preview";
  assert.equal(productionSite(), false);
  process.env.NEXT_PUBLIC_VERCEL_ENV = "production";
  assert.equal(activatePage("/", pages), true);
  measureAction("generate_lead", { form_type: "get_started" });
  assert.equal(events.length, 0);
  choice.analytics = true;
  for (const path of ["/proposal/respond", "/workspace", "/insights/private", "/auth", "/solutions/private"]) {
    location.pathname = path;
    assert.equal(activatePage(path, pages), false);
    measureAction("nia_open", {});
  }
  for (const path of Object.keys(pages)) {
    location.pathname = path;
    activatePage(path, pages);
    measurePage(pages);
  }
  for (let i = 0; i < 2; i++) {
    measureAction("enquiry_start", { form_type: "get_started" });
    measureAction("demo_engagement", { demo_type: "crm" });
  }
  measureAction("generate_lead", { form_type: "partner" });
  measureAction("generate_lead", { form_type: "get_started", email: "private" });
  measureAction("contact_submit", { form_type: "contact" });
  measureAction("partnership_application", { form_type: "partner" });
  measureAction("get_started_click", { cta_location: "private" });
  measureAction("get_started_click", { cta_location: "header", cta_text: "private" });
  measureAction("nia_open", { message: "private" });
  choice.analytics = false;
  measureAction("nia_open", {});
  assert.deepEqual(events.map(e => e.name), ["page_view", "page_view", "view_solution", "page_view", "view_insight",
    "enquiry_start", "demo_engagement", "generate_lead", "general_enquiry", "partnership_application", "get_started_click", "nia_open"]);
  assert.equal(events[2].fields.solution_id, "ai-automation");
  assert.equal(events[4].fields.article_slug, "article");
  assert.equal(events[4].fields.content_category, "Marketing");
  assert.ok(events.every(e => e.fields.send_to === "G-N6Y84V1D2Z"));
  assert.doesNotMatch(JSON.stringify(events), /private|token|email|message/);
});

test("missing, padded and unexpected public measurement IDs", async () => {
  for (const [raw, expected] of [["", "G-N6Y84V1D2Z"], [" G-N6Y84V1D2Z ", "G-N6Y84V1D2Z"], ["G-UNAPPROVED", ""]]) {
    process.env.NEXT_PUBLIC_GA4_ID = raw;
    const { TRACKING } = await import("../lib/tracking-config.ts?case=" + encodeURIComponent(raw));
    assert.equal(TRACKING.ga4Id, expected);
  }
});
