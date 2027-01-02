// Run against a local production build with GTM and the public Pixel ID set.
// Only GET requests to the loopback server are forwarded. No real vendors or submissions.
import { chromium } from "playwright";
import assert from "node:assert/strict";

const origin = "https://www.nairobix.com";
const preview = "https://preview.vercel.app";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ serviceWorkers: "block", reducedMotion: "reduce" });
  page.setDefaultTimeout(10000);
  const scripts = [], submissions = [], unexpected = [];
  await page.route("**/*", async route => {
    const req = route.request();
    const url = new URL(req.url());
    if ([origin, preview].includes(url.origin)) {
      if (url.pathname === "/api/leads" && req.method() === "POST") {
        submissions.push(req.postDataJSON());
        return route.fulfill({ json: { success: submissions.length > 1 } });
      }
      if (req.method() !== "GET" || url.pathname.startsWith("/api/")) return route.abort();
      const response = await route.fetch({
        url: "http://127.0.0.1:3149" + url.pathname + url.search, maxRedirects: 0,
      });
      return route.fulfill({ response });
    }
    if (url.href === "https://www.googletagmanager.com/gtm.js?id=GTM-5TXRHRTZ" ||
        url.href === "https://connect.facebook.net/en_US/fbevents.js") {
      scripts.push(url.pathname);
      return route.fulfill({ contentType: "application/javascript", body: "/* isolated stub */" });
    }
    unexpected.push(url.hostname + url.pathname);
    return route.abort();
  });

  const button = name => page.getByRole("button", { name, exact: true });
  const prefs = () => page.locator("footer button").filter({ hasText: "Cookie preferences" }).click();
  const layer = () => page.evaluate(() => (window.dataLayer ?? []).map(x => x[0] ? Array.from(x) : x));
  const events = async () => (await layer()).filter(x => x.nx_event).map(x => x.nx_event);
  const ready = () => page.waitForFunction(() => window.dataLayer?.some(x => x.nx_event === "page_view"));
  const pixel = () => page.evaluate(() => window.fbq?.queue ?? []);
  const gtm = "/gtm.js", meta = "/en_US/fbevents.js";
  await page.goto(preview + "/about");
  await button("Accept all").click();
  await page.goto(origin + "/about?token=PRIVATE#PRIVATE", { referer: origin + "/proposal/respond?token=PRIVATE" });
  await button("Reject optional").click();
  await page.reload();
  await prefs();
  assert.deepEqual(scripts, []);
  await page.getByRole("switch").first().click();
  await button("Save preferences").click();
  await ready();
  const queue = await layer();
  assert.equal(queue[0][1], "default");
  assert.ok(Object.values(queue[0][2]).every(v => v === "denied"));
  const consent = queue.filter(x => x[0] === "consent").at(-1)[2];
  assert.deepEqual(consent, { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  assert.deepEqual(queue.filter(x => x.event).map(x => x.event), ["gtm.js", "nx_consent", "nx_page_view"]);
  assert.ok(queue.find(x => x.event === "gtm.js")["gtm.start"]);
  assert.equal(queue.at(-1).page_referrer, "");
  await page.locator('header a[href="/get-started"]').first().click();
  await page.locator("form label").first().click();
  assert.deepEqual(scripts, [gtm]);
  assert.deepEqual(await events(), ["page_view", "get_started_click", "page_view", "enquiry_start"]);
  assert.doesNotMatch(JSON.stringify(await layer()), /PRIVATE|token|config|send_to/);
  await page.goto(origin + "/get-started");
  await ready();
  await prefs();
  await button("Accept all").click();
  await page.waitForFunction(() => window.fbq?.queue?.some(x => x[1] === "PageView"));
  assert.deepEqual(await events(), ["page_view"]);

  const submit = page.locator("form button[type=submit]");
  await page.locator("form label").first().click();
  await submit.click();
  await page.fill("[name=company]", "PRIVATE Ltd");
  await page.fill("[name=objectives]", "PRIVATE project");
  await submit.click();
  await page.fill("[name=name]", "PRIVATE Sample");
  await page.fill("[name=email]", "private@example.org");
  await submit.click();
  await button("Try again").waitFor();
  assert.ok(!(await events()).includes("generate_lead"));
  await button("Try again").click();
  await page.waitForFunction(() => window.dataLayer.some(x => x.nx_event === "generate_lead"));
  assert.deepEqual(await events(), ["page_view", "generate_lead"]);
  const id = submissions[1].Tracking.eventId;
  assert.ok(id && submissions[1].Tracking.adConsent);
  assert.deepEqual((await pixel()).filter(x => x[0] === "track").map(x => x[1]), ["PageView", "Lead"]);
  assert.equal((await pixel()).find(x => x[1] === "Lead")[3].eventID, id);
  assert.ok(!JSON.stringify(await layer()).includes(id));
  assert.doesNotMatch(JSON.stringify(await layer()), /PRIVATE|example.org|NX-GS-|config|send_to/);
  assert.deepEqual(scripts, [gtm, gtm, meta]);
  await page.reload();
  await ready();
  assert.deepEqual(await events(), ["page_view"]);
  await page.evaluate(() => { document.cookie = "_ga=synthetic; path=/"; });
  await prefs();
  await page.getByRole("switch").first().click();
  await Promise.all([page.waitForEvent("load"), button("Save preferences").click()]);
  await page.waitForFunction(() => window.fbq?.queue?.some(x => x[1] === "PageView"));
  assert.deepEqual(await events(), []);
  assert.ok(!(await page.context().cookies()).some(c => c.name === "_ga"));
  assert.deepEqual(scripts.slice(3).sort(), [meta, meta, gtm].sort());
  await prefs();
  await button("Accept all").click();
  await ready();
  await page.goto(origin + "/proposal/respond?token=PRIVATE");
  await page.waitForTimeout(350);
  assert.deepEqual(await events(), []);
  assert.deepEqual(await pixel(), []);
  await page.goto(origin + "/insights/ai-in-a-small-business");
  await ready();
  assert.deepEqual(await events(), ["page_view", "view_insight"]);
  await page.goto(origin + "/solutions/ai-automation");
  await ready();
  assert.deepEqual(await events(), ["page_view", "view_solution"]);
  await prefs();
  await Promise.all([page.waitForEvent("load"), button("Reject optional").click()]);
  const count = scripts.length;
  await page.goto(origin + "/about");
  await prefs();
  assert.equal(scripts.length, count);
  assert.deepEqual(await events(), []);
  assert.deepEqual(unexpected, []);
  console.log("GTM consent, routes, mocked retry, Pixel ID matching and withdrawal passed.");
} finally {
  await browser.close();
}
