import { bugReportPayload, contactPayload } from "../src/utils/formPayloads.js";

const MAX_BODY_BYTES = 8192;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTROL = /[\u0000-\u001f\u007f]/g;

function reply(status, success = false) {
  return Response.json({ success }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

async function readBody(request) {
  if (!request.body) return null;
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    return null;
  }
}

function validText(value, min, max) {
  return typeof value === "string" && value.trim().length >= min && value.length <= max;
}

function fieldsFor(type, input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const allowed = type === "contact"
    ? ["dateTime", "name", "email", "message"]
    : ["dateTime", "title", "description", "page", "email"];
  if (Object.keys(input).some(key => !allowed.includes(key))) return null;
  if (!validText(input.dateTime, 1, 200)) return null;
  if (type === "contact") {
    if (!validText(input.name, 2, 60) || !validText(input.message, 5, 1000)
      || !validText(input.email, 1, 120) || !EMAIL.test(input.email.trim())) return null;
    const name = input.name.replace(CONTROL, " ").trim();
    if (name.length < 2) return null;
    return contactPayload({
      dateTime: input.dateTime.trim(),
      name,
      message: input.message.trim(),
      email: input.email.trim(),
      subject: `Portfolio inquiry from ${name}`,
    });
  }
  if (!validText(input.title, 3, 100) || !validText(input.description, 10, 1000)
    || !validText(input.page, 1, 2048) || typeof input.email !== "string"
    || input.email.length > 120 || (input.email.trim() && !EMAIL.test(input.email.trim()))) return null;
  const title = input.title.replace(CONTROL, " ").trim();
  if (title.length < 3) return null;
  return bugReportPayload({
    dateTime: input.dateTime.trim(),
    title,
    description: input.description.trim(),
    page: input.page.trim(),
    email: input.email.trim(),
    subject: `Website bug report: ${title}`,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const type = url.pathname === "/api/forms/contact" ? "contact"
      : url.pathname === "/api/forms/bug" ? "bug" : null;
    if (!type) {
      if (url.pathname.startsWith("/api/forms/")) return reply(404);
      return env.ASSETS.fetch(request);
    }
    if (request.method !== "POST") return reply(405);
    if (request.headers.get("Origin") !== url.origin) return reply(403);
    if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("Content-Type") || "")) return reply(415);
    const ip = request.headers.get("CF-Connecting-IP");
    const accessKey = type === "contact" ? env.W3FORMS_CONTACT_KEY : env.W3FORMS_BUG_KEY;
    if (!ip || !env.FORM_RATE_LIMIT || typeof accessKey !== "string" || !accessKey.trim()) {
      console.error("Form service is missing a required binding or client address.");
      return reply(503);
    }
    try {
      const { success } = await env.FORM_RATE_LIMIT.limit({ key: ip });
      if (!success) return reply(429);
    } catch {
      console.error("Form rate limiter failed.");
      return reply(503);
    }
    let input;
    try {
      input = await readBody(request);
    } catch {
      console.error("Could not read form request.");
      return reply(400);
    }
    const fields = fieldsFor(type, input);
    if (!fields) return reply(400);
    try {
      const response = await fetch("https://api.w3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json", "Origin": url.origin },
        body: JSON.stringify({ ...fields, access_key: accessKey.trim() }),
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) {
        console.error(`W3Forms returned HTTP ${response.status}.`);
        return reply(response.status === 429 ? 429 : 502);
      }
      const result = await response.json();
      if (result?.success !== true) {
        console.error("W3Forms did not accept the submission.");
        return reply(502);
      }
      return reply(200, true);
    } catch {
      console.error("W3Forms request failed or returned invalid JSON.");
      return reply(502);
    }
  },
};
