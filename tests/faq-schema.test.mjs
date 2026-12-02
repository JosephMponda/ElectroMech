import test from "node:test";
import assert from "node:assert/strict";
import { faqSchema } from "../lib/faq-schema.mjs";
import { faqs } from "../lib/site-data.js";

test("FAQ JSON-LD is well formed and matches the visible FAQ data", () => {
  const parsed = JSON.parse(JSON.stringify(faqSchema(faqs)));
  assert.equal(parsed["@type"], "FAQPage");
  assert.equal(parsed.mainEntity.length, faqs.length);
  for (const [i, item] of parsed.mainEntity.entries()) {
    assert.equal(item.name, faqs[i].q);
    assert.equal(item.acceptedAnswer.text, faqs[i].a);
  }
});
