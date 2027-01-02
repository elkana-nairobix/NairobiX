import test from "node:test";
import assert from "node:assert/strict";
import { reduce, derive, initial } from "../app/solutions/crm-business-systems/model.ts";
const run = (s, ...actions) =>
  actions.reduce((state, type) => reduce(state, { type }), s);
const edit = (s, index, value) => reduce(s, { type: "quantity", index, value });
const order = (s) => run(s, "prepare", "accept", "confirm");
const limited = (s) => reduce(s, { type: "stock", value: true });
test("Pipeline reconciles across quotation edits, revision, acceptance and confirmation", () => {
  const a = derive(initial);
  assert.deepEqual(
    [a.value, a.pipeline, a.open.length, a.confirmed, a.awaiting],
    [345000, 720000, 3, 0, 0],
  );
  const changed = edit(run(initial, "prepare"), 0, 12);
  assert.equal(changed.phase, "draft");
  assert.equal(run(changed, "accept"), changed);
  const b = derive(changed);
  assert.deepEqual(
    [b.value, b.pipeline, b.requirements],
    [382000, 757000, "12 chairs · 5 desks"],
  );
  const c = derive(order(changed));
  assert.deepEqual(
    [c.stage, c.pipeline, c.open.length, c.confirmed, c.awaiting],
    ["Won", 375000, 2, 382000, 1],
  );
});
test("Shortages block all allocation including oversize standard requests", () => {
  for (const [s, short] of [
    [limited(order(initial)), [4, 0]],
    [order(edit(edit(initial, 0, 30), 1, 20)), [6, 8]],
  ]) {
    assert.deepEqual(
      derive(s).lines.map((l) => l.short),
      short,
    );
    assert.equal(run(s, "allocate", "deliver"), s);
  }
  const small = limited(order(edit(initial, 0, 6)));
  assert.equal(derive(run(small, "allocate")).lines[0].available, 0);
});
test("Delivery consumes the reservation once and preserves commercial value", () => {
  const scheduled = reduce(initial, { type: "schedule", value: true });
  assert.equal(
    reduce(scheduled, { type: "schedule", value: false }).scheduled,
    false,
  );
  const allocated = run(order(scheduled), "allocate");
  assert.equal(limited(allocated), allocated);
  assert.equal(run(allocated, "allocate"), allocated);
  assert.deepEqual(
    derive(allocated).lines.map((l) => [l.available, l.reserved]),
    [
      [14, 10],
      [7, 5],
    ],
  );
  const done = run(allocated, "deliver");
  assert.equal(run(done, "deliver"), done);
  const d = derive(done);
  assert.deepEqual(
    d.lines.map((l) => [l.available, l.reserved, l.delivered]),
    [
      [14, 0, 10],
      [7, 0, 5],
    ],
  );
  assert.deepEqual(
    [d.confirmed, d.awaiting, done.scheduled, done.events.at(-1)],
    [345000, 0, false, "Delivery completed"],
  );
  const viewed = reduce(
    { ...done, view: "Activity", module: "Integration", record: 4 },
    { type: "role", value: "Management" },
  );
  assert.equal(run(viewed, "reset"), initial);
});
test("Guard invalid transitions and quantities in the reducer", () => {
  for (const n of [-1, 0, 31, 1.5, NaN, Infinity])
    assert.equal(edit(initial, 0, n), initial);
  assert.equal(edit(initial, 1, 21), initial);
  assert.equal(
    run(initial, "accept", "confirm", "allocate", "deliver"),
    initial,
  );
  const prepared = run(initial, "prepare");
  assert.equal(run(prepared, "prepare", "confirm"), prepared);
  const accepted = run(prepared, "accept");
  assert.equal(edit(accepted, 0, 12), accepted);
  const confirmed = run(accepted, "confirm");
  assert.equal(run(confirmed, "confirm", "deliver"), confirmed);
  assert.equal(edit(confirmed, 1, 1), confirmed);
});
