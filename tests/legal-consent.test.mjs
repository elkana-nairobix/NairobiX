import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";

const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "@/lib/tracking-config") {
      return { shortCircuit: true, url: new URL("../lib/tracking-config.ts", import.meta.url).href };
    }
    return next(specifier, context);
  },
});
const { requestContext } = await import("../lib/meta-capi.ts");
hooks.deregister();

test("Meta server events require affirmative marketing permission and honour GPC", () => {
  const req = new Request("https://example.org");
  for (const adConsent of [undefined, false, "true", 1, null]) {
    assert.equal(requestContext(req, { Tracking: { adConsent } }).optedOut, true);
  }
  const allowed = { Tracking: { adConsent: true } };
  assert.equal(requestContext(req, allowed).optedOut, false);
  const gpc = new Request(req, { headers: { "Sec-GPC": "1" } });
  assert.equal(requestContext(gpc, allowed).optedOut, true);
});
