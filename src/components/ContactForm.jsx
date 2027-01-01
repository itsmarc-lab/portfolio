/* =====================================================================
   ContactForm.jsx: the "Tell me what you're building" form.
   - Name, email and message are all REQUIRED (so you can reply directly).
   - "Send message" posts to W3Forms; configure Reply-To in the form dashboard.
   ===================================================================== */
import { useState } from "react";
import { CircleCheck, Mail } from "lucide-react";
import PrivacyNotice from "./PrivacyNotice.jsx";
import { FormUnavailableError, submitW3Form } from "../utils/w3forms.js";
import { formDate } from "../utils/formDate.js";

export default function ContactForm({ email }) {
  // What the visitor typed. `hp` is a hidden honeypot field that only bots fill in.
  const [f, setF] = useState({ name: "", email: "", msg: "", hp: "" });
  const [touched, setTouched] = useState(false);   // true after a failed send attempt (shows the red messages)
  const [st, setSt] = useState("idle");            // idle | sending | sent | error

  // ---------- Cleaning and validation ----------
  const clean = t => t.replace(/[\u0000-\u001f\u007f]/g, " ").trim();   // SECURITY: strip control characters
  const who = clean(f.name), mine = f.email.trim(), msg = f.msg.trim();
  const okName = who.length >= 2;
  const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mine);              // simple "looks like an email" check
  const okMsg = msg.length >= 5;
  const valid = okName && okEmail && okMsg;

  // ---------- Sending ----------
  const send = async () => {
    if (!valid) { setTouched(true); return; }                              // show the red messages instead of sending
    if (f.hp) { setSt("sent"); return; }                                   // bots fill the hidden field: pretend it worked
    setSt("sending");
    try {
      await submitW3Form("contact", {
        dateTime: formDate(new Date()),
        email: mine,
        name: who,
        message: msg,
      });
      setSt("sent");
    } catch (x) { setSt(x instanceof FormUnavailableError ? "unconfigured" : "error"); }
  };

  // ---------- Success screen ----------
  if (st === "sent") return (
    <>
      <h3 className="success-heading"><span className="success-icon" aria-hidden="true"><CircleCheck /></span>Message sent!</h3>
      <div role="status">
        <p><span className="sr">Message sent! </span>Thanks, {who.split(" ")[0] || "friend"}. I’ll reply to {mine || "you"} as soon as I can.</p>
        <button className="btn" onClick={() => { setF({ name: "", email: "", msg: "", hp: "" }); setTouched(false); setSt("idle"); }}>Send another message</button>
      </div>
    </>
  );

  // ---------- The form ----------
  return (
    <>
      <h3>Tell me what you’re building</h3>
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

          <button className="btn p action-lg mobile-up with-icon" onClick={send} disabled={st === "sending"}><Mail aria-hidden="true" />{st === "sending" ? "Sending…" : "Send message"}</button>
          {st === "error" && <p className="err" role="alert">Oops, that didn’t go through. Please try again, or email {email}.</p>}
          {st === "unconfigured" && <p className="err" role="alert">This form is temporarily unavailable. Please email {email} instead.</p>}
          {/* The note, plus the warning icon that opens the data privacy notice (only when tapped) */}
          <div className="noterow">
            <p className="alt">* Required. I’ll reply to the email address you enter here.</p>
            <PrivacyNotice start="client" />
          </div>
    </div>
    </>
  );
}
