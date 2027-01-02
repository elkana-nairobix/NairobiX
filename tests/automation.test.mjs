import test from "node:test";
import assert from "node:assert/strict";
import {
  advance,
  initial,
  invoice,
  items,
  orderTotal,
} from "../app/solutions/_ai/model.ts";

test("Morrow order reconciles with both line totals", () => {
  assert.deepEqual(
    items.map((item) => item.total),
    [9000, 2500],
  );
  assert.equal(orderTotal, 11500);
});
test("Only the matching invoice has zero variance", () => {
  assert.equal(invoice(false).difference, 0);
  assert.equal(invoice(true).difference, 4000);
});
test("Only a reviewed current draft can reach follow-up", () => {
  const review = ["continue", "continue", "continue"].reduce(advance, initial);
  assert.equal(review.stage, 3);
  assert.equal(advance(review, "continue"), review);
  const approved = advance(review, "approve");
  for (const action of ["revise", "approve", "previous", "restart"]) {
    const changed = advance(approved, action);
    assert.equal(changed.approved, false);
    assert.ok(advance(changed, "continue").stage < 4);
  }
  const end = advance(approved, "continue");
  assert.equal(end.stage, 4);
  assert.equal(advance(end, "previous").approved, false);
  assert.equal(advance(end, "restart"), initial);
});
