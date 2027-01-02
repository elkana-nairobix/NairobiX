import test from "node:test";
import assert from "node:assert/strict";
import { adjust, money, products, totals } from "../app/solutions/_web/products.ts";

test("Forma calculates units and line totals without mutating earlier selections", () => {
  const [chair, lamp, vase] = products;
  const one = adjust({}, chair, 1);
  const mixed = adjust(adjust(adjust(one, lamp, 1), vase, 1), chair, 1);
  assert.deepEqual(totals(one), { count: 1, subtotal: 28500 });
  assert.deepEqual(totals(mixed), { count: 4, subtotal: 69100 });
  assert.equal(money(totals(adjust(mixed, lamp, -1)).subtotal), "KSh 60,200");
});

test("Forma removes the last unit and never creates negative quantities", () => {
  const empty = adjust(adjust({}, products[0], 1), products[0], -1);
  assert.deepEqual(empty, {});
  assert.deepEqual(totals(adjust(empty, products[0], -1)), { count: 0, subtotal: 0 });
});
