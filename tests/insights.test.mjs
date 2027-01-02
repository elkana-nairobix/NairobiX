import test from "node:test";
import assert from "node:assert/strict";
import { matches } from "../lib/insights/discovery.ts";
import { INSIGHT_TOPICS } from "../lib/insights/types.ts";

const entry = {
  title: "When a customer calls",
  category: "Business Systems",
  description: "How a shared record helps teams respond",
  dek: "Turn an enquiry into a clear next step",
  tags: ["CRM", "workflow"],
};

test("Insights searches words across metadata, including optional tags", () => {
  for (const query of [
    "  ",
    "record  CUSTOMER",
    "Business Systems",
    "ENQUIRY",
    "CRM workflow",
  ]) {
    assert.equal(matches(entry, "", query), true);
  }
  assert.equal(matches({ ...entry, tags: undefined }, "", "CRM"), false);
});

test("Topic and search both constrain the journal", () => {
  assert.deepEqual(
    INSIGHT_TOPICS.filter((topic) => matches(entry, topic, "call")),
    [entry.category],
  );
  assert.equal(matches(entry, entry.category, "missing"), false);
  assert.equal(matches(entry, "Marketing", ""), false);
  assert.equal(matches(entry, "", ""), true);
});
