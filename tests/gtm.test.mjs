import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";

const origin = "https://www.nairobix.com";
process.env.NODE_ENV = "production";
process.env.VERCEL_ENV = process.env.NEXT_PUBLIC_VERCEL_ENV = "production";
process.env.NEXT_PUBLIC_GTM_ID = "GTM-5TXRHRTZ";
process.env.NEXT_PUBLIC_GA4_ID = "G-N6Y84V1D2Z";
process.env.NEXT_PUBLIC_META_PIXEL_ID = "1433215802248547";

const hooks = registerHooks({
  resolve(id, context, next) {
    if (id.startsWith("@/lib/")) {
      return { shortCircuit: true, url: new URL("../" + id.slice(2) + ".ts", import.meta.url).href };
    }
    return next(id, context);
  },
});
const { activatePage, measurePage, pixelPage } = await import("../lib/measurement.ts");
const { newEventId, trackEvent, metaTracking } = await import("../lib/analytics.ts");
const { requestContext, sendMetaEvent, metaCapiEnabled } = await import("../lib/meta-capi.ts");
hooks.deregister();

test("GTM payloads stay separate from Meta and private data", async (t) => {
  const pixel = [];
  const dataLayer = [];
  const choice = { version: 1, analytics: true, marketing: true };
  const location = new URL(origin + "/get-started");
  globalThis.window = { location, dataLayer, localStorage: { getItem: () => JSON.stringify(choice) },
    gtag: (...args) => { if (args[0] === "event") pixel.push("direct GA"); },
    fbq: (...args) => pixel.push(args) };
  globalThis.document = { cookie: "", referrer: origin + "/proposal/respond?token=PRIVATE" };
  const pages = { "/get-started": "", "/partnership": "" };
  activatePage(location.pathname, pages);
  assert.equal(pixelPage(), false);
  measurePage(pages);
  document.referrer = "";
  activatePage(location.pathname, pages);
  assert.equal(pixelPage(), true);
  const eventId = newEventId();
  const Tracking = metaTracking(eventId);
  const request = new Request(origin + "/api/leads", { headers: { referer: origin + "/?token=PRIVATE" } });
  const ctx = requestContext(request, { Tracking });
  assert.equal(ctx.eventId, eventId);
  assert.equal(ctx.optedOut, false);
  assert.equal(ctx.sourceUrl, origin + "/get-started");
  for (const pageUrl of ["", origin + "/proposal/respond", origin + "/?token=PRIVATE", "https://portal.nairobix.com/"]) {
    assert.equal(requestContext(request, { Tracking: { ...Tracking, pageUrl } }).eventId, undefined);
  }
  assert.equal(requestContext(new Request("https://preview.vercel.app/api/leads"), { Tracking }).eventId, undefined);
  for (let i = 0; i < 2; i++) trackEvent("generate_lead", { form_type: "get_started", message: "PRIVATE" }, { eventId });
  trackEvent("partnership_application", { form_type: "partner" });
  assert.deepEqual(dataLayer.map(item => item.event), ["nx_page_view", "nx_generate_lead", "nx_partnership_application"]);
  assert.equal(pixel.length, 1);
  assert.equal(pixel[0][1], "Lead");
  assert.equal(pixel[0][3].eventID, ctx.eventId);
  assert.ok(!JSON.stringify(dataLayer).includes(eventId));
  assert.doesNotMatch(JSON.stringify(dataLayer), /PRIVATE|token|message/);

  process.env.META_CAPI_ACCESS_TOKEN = "test-only";
  const mock = t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 200 }));
  await sendMetaEvent({ ...ctx, eventName: pixel[0][1], email: "PRIVATE", phone: "PRIVATE" });
  assert.equal(mock.mock.callCount(), 1);
  const [url, options] = mock.mock.calls[0].arguments;
  assert.ok(!url.includes("test-only"));
  const [item] = JSON.parse(options.body).data;
  assert.equal(item.event_id, eventId);
  assert.equal(item.event_name, "Lead");
  assert.deepEqual(item.user_data, {});
  assert.doesNotMatch(options.body, /PRIVATE|token|test-only/);
  process.env.VERCEL_ENV = "preview";
  assert.equal(metaCapiEnabled(), false);

  choice.analytics = false;
  trackEvent("generate_lead", { form_type: "get_started" }, { eventId: newEventId() });
  assert.equal(pixel.length, 2);
  assert.equal(dataLayer.length, 3);
  choice.marketing = false;
  assert.equal(newEventId(), "");
  trackEvent("generate_lead", { form_type: "get_started" }, { eventId: crypto.randomUUID() });
  assert.equal(pixel.length, 2);
  assert.equal(dataLayer.length, 3);
});
