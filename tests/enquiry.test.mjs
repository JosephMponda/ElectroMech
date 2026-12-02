import test from "node:test";
import assert from "node:assert/strict";
import { sendEnquiry, validateEnquiry } from "../lib/enquiry.mjs";

const good = { name: "A", email: "a@b.co", phone: "+265999000000", service: "Advisory", message: "Hi" };

test("empty required field is rejected before any request", async () => {
  let called = false;
  const fetchImpl = async () => { called = true; return { ok: true }; };
  const result = await sendEnquiry({ ...good, message: "  " }, { endpoint: "https://x.test", fetchImpl });
  assert.equal(result.ok, false);
  assert.equal(result.reason, "invalid");
  assert.equal(called, false);
  assert.deepEqual(validateEnquiry({ ...good, name: "" }).missing, ["name"]);
});

test("success posts JSON including the access key", async () => {
  let sent;
  const fetchImpl = async (url, init) => { sent = { url, body: JSON.parse(init.body) }; return { ok: true }; };
  const result = await sendEnquiry(good, { endpoint: "https://x.test", accessKey: "k", fetchImpl });
  assert.equal(result.ok, true);
  assert.equal(sent.url, "https://x.test");
  assert.equal(sent.body.access_key, "k");
  assert.equal(sent.body.subject, "Quote request: Advisory");
});

test("network failure and HTTP failure are reported, not thrown", async () => {
  const boom = async () => { throw new Error("offline"); };
  const bad = async () => ({ ok: false });
  assert.deepEqual(await sendEnquiry(good, { endpoint: "https://x.test", fetchImpl: boom }), { ok: false, reason: "network" });
  assert.deepEqual(await sendEnquiry(good, { endpoint: "https://x.test", fetchImpl: bad }), { ok: false, reason: "http" });
});
