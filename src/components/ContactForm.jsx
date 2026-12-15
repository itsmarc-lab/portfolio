/* =====================================================================
   ContactForm.jsx: the "Tell me what you're building" form.
   - Name, email and message are all REQUIRED (so you can reply directly).
   - "Send message" posts to your Formspree form (DATA.contactEndpoint).
     Formspree then emails you and uses the visitor's email as Reply-To.
   - Under the form, a collapsed "other ways to send" area offers Apple Mail,
     Gmail, Outlook, Yahoo and "Copy message" for visitors who prefer them.
   Props: ownerName (your name), email (your address), endpoint (Formspree URL),
          accessKey (only for Web3Forms; leave empty for Formspree).
   ===================================================================== */
import { useState } from "react";
import PrivacyNotice from "./PrivacyNotice.jsx";
import { emailTargets, openEmail } from "../utils/emailLinks.js";

export default function ContactForm({ ownerName, email, endpoint, accessKey }) {
  // What the visitor typed. `hp` is a hidden honeypot field that only bots fill in.
  const [f, setF] = useState({ name: "", email: "", msg: "", hp: "" });
  const [touched, setTouched] = useState(false);   // true after a failed send attempt (shows the red messages)
  const [st, setSt] = useState("idle");            // idle | sending | sent | error
  const [copied, setCopied] = useState(false);     // "Copy message" feedback

  // ---------- Cleaning and validation ----------
  const clean = t => t.replace(/[\u0000-\u001f\u007f]/g, " ").trim();   // SECURITY: strip control characters
  const who = clean(f.name), mine = f.email.trim(), msg = f.msg.trim();
  const okName = who.length >= 2;
  const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mine);              // simple "looks like an email" check
  const okMsg = msg.length >= 5;
  const valid = okName && okEmail && okMsg;

  // Only https endpoints are accepted; with none, the button opens the visitor's email app instead.
  const ep = /^https:\/\//.test(endpoint || "") ? endpoint : "";
  const direct = !!ep;

  // ---------- Text used by the email options ----------
  const first = ownerName.split(" ")[0];
  const subject = "Portfolio inquiry" + (who ? " from " + who : "");
  const body = "Hi " + first + ",\n\n" + (msg || "I’d like to talk about a project.") + "\n\nBest regards,\n" + who + (mine ? "\n" + mine : "");
  // Every link for this message (website / app / mailto), built in utils/emailLinks.js.
  const targets = emailTargets({ to: email, subject, body });
  const mail = targets.mailto;                                             // used when no Formspree endpoint is set
  const [note, setNote] = useState("");                                    // short message after tapping an email option
  const go = service => setNote(openEmail(service, targets, "To: " + email + "\nSubject: " + subject + "\n\n" + body));

  // Full date, time and zone, e.g. "Monday, December 14, 2026 at 3:45:10 PM GMT+8 (Asia/Manila)".
  const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (x) { return ""; } })();
  const stamp = d => d.toLocaleString([], { dateStyle: "full", timeStyle: "long" }) + (tz ? " (" + tz + ")" : "");

  // Copy the whole email (to, subject, message) so it can be pasted into ANY email service.
  const copyMsg = async () => {
    try { await navigator.clipboard.writeText("To: " + email + "\nSubject: " + subject + "\n\n" + body); setCopied(true); setTimeout(() => setCopied(false), 2500); }
    catch (x) { setCopied(false); }
  };

  // ---------- Sending ----------
  const send = async () => {
    if (!valid) { setTouched(true); return; }                              // show the red messages instead of sending
    if (f.hp) { setSt("sent"); return; }                                   // bots fill the hidden field: pretend it worked
    if (!direct) { window.location.href = mail; return; }                  // no endpoint yet: open the visitor's email app
    setSt("sending");
    try {
      const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 15000);   // give up after 15 s
      const r = await fetch(ep, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        signal: ctrl.signal,
        // These keys become the field names Formspree shows, in this order.
        body: JSON.stringify({
          access_key: accessKey || undefined,        // only used by Web3Forms
          _subject: subject,                         // email subject (not shown as a field)
          "Date and Time": stamp(new Date()),        // automatic full date, time and time zone
          name: who,
          email: mine,                               // keep lowercase: Formspree uses it as the Reply-To address
          message: msg,
          "Page": window.location.host + window.location.pathname,
        }),
      });
      clearTimeout(timer);
      setSt(r.ok ? "sent" : "error");
    } catch (x) { setSt("error"); }                                        // network error or timeout
  };

  // ---------- Success screen ----------
  if (st === "sent") return (
    <div role="status">
      <p><b>Message sent!</b> Thanks, {who.split(" ")[0] || "friend"}. I’ll reply to {mine || "you"} as soon as I can.</p>
      <button className="btn" onClick={() => { setF({ name: "", email: "", msg: "", hp: "" }); setTouched(false); setSt("idle"); }}>Send another message</button>
    </div>
  );

  // ---------- The form ----------
  return (
    <div>
      <label className="f" htmlFor="cf-n">Your name <span aria-hidden="true">*</span></label>
      <input id="cf-n" type="text" maxLength={60} autoComplete="name" required aria-required="true" aria-invalid={touched && !okName} aria-describedby="cf-ne" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
      {touched && !okName && <p className="err" id="cf-ne" role="alert">Please enter your name.</p>}

      <label className="f" htmlFor="cf-e">Your email, so I can reply <span aria-hidden="true">*</span></label>
      <input id="cf-e" type="email" maxLength={120} autoComplete="email" required aria-required="true" aria-invalid={touched && !okEmail} aria-describedby="cf-ee" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
      {touched && !okEmail && <p className="err" id="cf-ee" role="alert">Please enter a valid email so I can reply to you.</p>}

      <label className="f" htmlFor="cf-m">What can I test for you? <span aria-hidden="true">*</span></label>
      <textarea id="cf-m" rows="4" maxLength={1000} required aria-required="true" aria-invalid={touched && !okMsg} aria-describedby="cf-me" value={f.msg} onChange={e => setF({ ...f, msg: e.target.value })} />
      {touched && !okMsg && <p className="err" id="cf-me" role="alert">Please tell me what you’d like tested or built.</p>}

      {/* Honeypot: invisible to people (moved off-screen, skipped by Tab); bots fill it in and get ignored. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} value={f.hp} onChange={e => setF({ ...f, hp: e.target.value })} />

      <button className="btn p" onClick={send} disabled={st === "sending"}>{st === "sending" ? "Sending…" : "Send message"}</button>
      {st === "error" && <p className="err" role="alert">Oops, that didn’t go through. Please try again, or email {email}.</p>}
      {/* The note, plus the warning icon that opens the data privacy notice (only when tapped) */}
      <div className="noterow">
        <p className="alt">* Required. I’ll reply to the email address you enter here.</p>
        <PrivacyNotice start="client" />
      </div>

      {/* Other ways to send: collapsed by default so the form stays simple. */}
      <details className="alts">
        <summary>Prefer your own email? Other ways to send</summary>
        <p className="alt">No problem. Pick the email you use and your message opens there, ready to send. No email app on this device? Choose Gmail, Outlook or Yahoo to write it in your browser, or copy the message and paste it into any email.</p>
        {valid ? (
          <div className="webmail">
            {/* Desktop: opens the service's website. Phone: opens the app, or the website if the app is missing. */}
            <button className="btn sm" onClick={() => go("apple")}>Apple Mail<span className="sr"> (opens Apple Mail, or iCloud Mail on the web)</span></button>
            <button className="btn sm" onClick={() => go("gmail")}>Gmail<span className="sr"> (opens Gmail)</span></button>
            <button className="btn sm" onClick={() => go("outlook")}>Outlook<span className="sr"> (opens Outlook)</span></button>
            <button className="btn sm" onClick={() => go("yahoo")}>Yahoo<span className="sr"> (opens Yahoo Mail)</span></button>
            <button className="btn sm" onClick={copyMsg}>{copied ? "Copied ✓" : "Copy message"}</button>
          </div>
        ) : <p className="alt"><b>Almost there!</b> Fill in your name, email and message above first, then these options will appear.</p>}
        {note && <p className="alt">{note}</p>}
        <div className="sr" aria-live="polite">{copied ? "Message copied" : ""}</div>
      </details>
    </div>
  );
}
