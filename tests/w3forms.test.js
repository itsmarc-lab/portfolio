import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import { FormUnavailableError, submitW3Form } from "../src/utils/w3forms.js";
import { bugReportPayload, contactPayload } from "../src/utils/formPayloads.js";
import { formDate } from "../src/utils/formDate.js";
import worker from "../worker/index.js";

const originalFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = originalFetch; });

test("formats a submission date with the local time zone", () => {
  const date = new Date("2026-12-22T08:00:00Z");
  const formatted = date.toLocaleString([], { dateStyle: "full", timeStyle: "long" });
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  assert.equal(formDate(date), formatted + (timeZone ? ` (${timeZone})` : ""));
});

test("contact submission includes the requested ordered fields", () => {
  const payload = contactPayload({
    dateTime: "date", email: "sender@example.com", subject: "Inquiry",
    name: "Sender", message: "Hello",
  });
  assert.deepEqual(Object.keys(payload), ["01 Date and Time", "02 Name", "03 Message", "email", "subject"]);
  assert.deepEqual(Object.values(payload), ["date", "Sender", "Hello", "sender@example.com", "Inquiry"]);
});

test("bug report submission orders fields and supports an omitted email", () => {
  const fields = {
    dateTime: "date", title: "Bug", description: "Details", page: "example.com",
    email: "sender@example.com", subject: "Bug report",
  };
  const payload = bugReportPayload(fields);
  assert.deepEqual(Object.keys(payload), ["01 Date and Time", "02 Title", "03 Description", "email", "subject", "Page"]);
  assert.deepEqual(Object.values(payload), ["date", "Bug", "Details", "sender@example.com", "Bug report", "example.com"]);
  const withoutEmail = JSON.parse(JSON.stringify(bugReportPayload({ ...fields, email: "" })));
  assert.equal(Object.hasOwn(withoutEmail, "email"), false);
});

test("sends form fields to the same-origin endpoint", async () => {
  let request;
  globalThis.fetch = async (url, options) => {
    request = { url, options };
    return { ok: true, json: async () => ({ success: true }) };
  };
  await submitW3Form("contact", { name: "Sender", message: "Hello" });
  assert.equal(request.url, "/api/forms/contact");
  assert.equal(request.options.method, "POST");
  assert.deepEqual(JSON.parse(request.options.body), {
    name: "Sender", message: "Hello",
  });
});

test("rejects failed HTTP and unsuccessful API responses", async () => {
  globalThis.fetch = async () => ({ ok: false, status: 503 });
  await assert.rejects(submitW3Form("contact", {}), FormUnavailableError);
  globalThis.fetch = async () => ({ ok: false, status: 403 });
  await assert.rejects(submitW3Form("contact", {}), /HTTP 403/);
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ success: false }) });
  await assert.rejects(submitW3Form("contact", {}), /did not accept/);
});

const contact = {
  dateTime: "date", name: "Sender", email: "sender@example.com", message: "Hello",
};
const bug = {
  dateTime: "date", title: "Bug", description: "Bug details here",
  page: "example.com/", email: "",
};
function env(overrides = {}) {
  return {
    W3FORMS_CONTACT_KEY: "contact-test-key",
    W3FORMS_BUG_KEY: "bug-test-key",
    FORM_RATE_LIMIT: { limit: async () => ({ success: true }) },
    ASSETS: { fetch: async () => new Response("asset") },
    ...overrides,
  };
}
function request(path, body = contact, options = {}) {
  return new Request(`https://example.com${path}`, {
    method: "POST",
    headers: {
      Origin: "https://example.com",
      "Content-Type": "application/json",
      "CF-Connecting-IP": "192.0.2.1",
      ...options.headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
    ...options,
  });
}

test("worker selects each server key and preserves notification fields", async () => {
  const upstream = [];
  globalThis.fetch = async (url, options) => {
    upstream.push({ url, options });
    return Response.json({ success: true });
  };
  for (const [type, body] of [["contact", contact], ["bug", bug]]) {
    const response = await worker.fetch(request(`/api/forms/${type}`, body), env());
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { success: true });
  }
  assert.equal(upstream[0].url, "https://api.w3forms.com/submit");
  assert.equal(upstream[0].options.headers.Origin, "https://example.com");
  assert.deepEqual(JSON.parse(upstream[0].options.body), {
    "01 Date and Time": "date", "02 Name": "Sender", "03 Message": "Hello",
    email: "sender@example.com", subject: "Portfolio inquiry from Sender",
    access_key: "contact-test-key",
  });
  assert.deepEqual(JSON.parse(upstream[1].options.body), {
    "01 Date and Time": "date", "02 Title": "Bug", "03 Description": "Bug details here",
    subject: "Website bug report: Bug", Page: "example.com/", access_key: "bug-test-key",
  });
});

test("worker rejects cross-origin, wrong content type, invalid fields and oversized bodies", async () => {
  globalThis.fetch = () => { throw new Error("Unexpected upstream request"); };
  const cases = [
    [request("/api/forms/contact", contact, { headers: { Origin: "https://other.example" } }), 403],
    [request("/api/forms/contact", contact, { headers: { Origin: "https://example.com", "Content-Type": "text/plain" } }), 415],
    [request("/api/forms/contact", { ...contact, access_key: "injected" }), 400],
    [request("/api/forms/contact", { ...contact, email: "invalid" }), 400],
    [request("/api/forms/bug", { ...bug, title: "\n  " }), 400],
    [request("/api/forms/contact", "{"), 400],
    [request("/api/forms/contact", "x".repeat(8193)), 400],
  ];
  for (const [req, status] of cases) assert.equal((await worker.fetch(req, env())).status, status);
});

test("worker fails closed when configuration or rate limiting is unavailable", async () => {
  globalThis.fetch = () => { throw new Error("Unexpected upstream request"); };
  const denied = env({ FORM_RATE_LIMIT: { limit: async () => ({ success: false }) } });
  assert.equal((await worker.fetch(request("/api/forms/contact"), denied)).status, 429);
  assert.equal((await worker.fetch(request("/api/forms/contact"), env({ W3FORMS_CONTACT_KEY: "" }))).status, 503);
  assert.equal((await worker.fetch(request("/api/forms/contact"), env({ FORM_RATE_LIMIT: undefined }))).status, 503);
});

test("worker hides upstream errors and secrets and handles routing", async () => {
  globalThis.fetch = async () => Response.json({ error: "contact-test-key" }, { status: 400 });
  const response = await worker.fetch(request("/api/forms/contact"), env());
  assert.equal(response.status, 502);
  assert.equal((await response.text()).includes("contact-test-key"), false);
  globalThis.fetch = async () => Response.json({ success: false });
  assert.equal((await worker.fetch(request("/api/forms/contact"), env())).status, 502);
  assert.equal((await worker.fetch(request("/api/forms/missing"), env())).status, 404);
  assert.equal((await worker.fetch(new Request("https://example.com/api/forms/contact"), env())).status, 405);
  assert.equal(await (await worker.fetch(new Request("https://example.com/"), env())).text(), "asset");
});
