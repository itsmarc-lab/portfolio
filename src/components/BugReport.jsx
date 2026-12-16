/* =====================================================================
   BugReport.jsx: "Report a bug on this site": a button in the footer that opens a small form.
   Visitors give a short title and a description (optionally their email).
   The date, time and time zone are stamped automatically when they press send.
   - Direct mode: with DATA.bugEndpoint set, the report goes straight to your Formspree inbox.
   - Fallback: without an endpoint it opens the visitor's email app with the report filled in.
   Props: email (your address), endpoint (Formspree URL), accessKey (Web3Forms only).
   ===================================================================== */
import { useRef, useState } from "react";
import useDialog from "../hooks/useDialog.js";

// Bug icon (Material Design path) used on the footer button.
const BUG_ICON = "M20 8h-2.81a5.985 5.985 0 00-1.82-1.96L17 4.41 15.59 3l-2.17 2.17C12.96 5.06 12.49 5 12 5s-.96.06-1.41.17L8.41 3 7 4.41l1.62 1.63C7.88 6.48 7.26 7.17 6.81 8H4v2h2.09c-.05.33-.09.66-.09 1v1H4v2h2v1c0 .34.04.67.09 1H4v2h2.81c1.04 1.79 2.97 3 5.19 3s4.15-1.21 5.19-3H20v-2h-2.09c.05-.33.09-.66.09-1v-1h2v-2h-2v-1c0-.34-.04-.67-.09-1H20V8zm-6 8h-4v-2h4v2zm0-4h-4v-2h4v2z";
const CLOSE_ICON = "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z";

export default function BugReport({ email, endpoint, accessKey }) {
  const [open, setOpen] = useState(false);                         // is the dialog open?
  const [f, setF] = useState({ title: "", desc: "", email: "", hp: "" });   // form values (hp = honeypot)
  const [touched, setTouched] = useState(false);                   // show red messages after a failed send
  const [st, setSt] = useState("idle");                            // idle | sending | sent | mailed | error
  const [sentText, setSentText] = useState("");                    // finished report text for "Copy report"
  const [copied, setCopied] = useState(false);
  const dlg = useRef(null);                                        // the dialog element (for focus handling)
  const back = useRef(null);                                       // the element to return focus to when closing

  // ---------- Validation ----------
  const okT = f.title.trim().length >= 3;
  const okD = f.desc.trim().length >= 10;
  const okE = !f.email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim());   // email is optional, but must look right if given

  // ---------- Automatic date, time and time zone ----------
  const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return ""; } })();
  // e.g. "Monday, December 14, 2026 at 3:45:10 PM GMT+8 (Asia/Manila)"
  const fmt = d => d.toLocaleString([], { dateStyle: "full", timeStyle: "long" }) + (tz ? " (" + tz + ")" : "");

  const cleanTitle = f.title.replace(/[\u0000-\u001f\u007f]/g, " ").trim();   // SECURITY: strip control characters
  const subject = "Website bug report: " + cleanTitle;
  // Text version of the report (used by the email-app fallback and "Copy report").
  const build = d => "Title: " + cleanTitle + "\nReported: " + fmt(d) + "\nUTC: " + d.toISOString() + "\nPage: " + window.location.href + (f.email.trim() ? "\nReply to: " + f.email.trim() : "") + "\n\nDescription:\n" + f.desc.trim();

  // ---------- Opening and closing ----------
  const show = () => {
    back.current = document.activeElement;                         // remember what had focus
    setF({ title: "", desc: "", email: "", hp: "" }); setTouched(false); setSt("idle"); setOpen(true);
  };
  const close = () => { setOpen(false); back.current && back.current.focus && back.current.focus(); };   // give focus back

  // While open: move focus into the dialog (title field), close on Escape, keep Tab inside it.
  useDialog(open, close, dlg, "#bg-t");

  // ---------- Sending ----------
  const submit = async () => {
    setTouched(true);
    if (!okT || !okD || !okE) return;                              // stop and show the red messages
    if (f.hp) { setSt("sent"); return; }                           // bots fill the hidden field: pretend it worked
    const now = new Date();                                        // automatic stamp, taken at the moment of sending
    const text = build(now);
    const ep = /^https:\/\//.test(endpoint || "") ? endpoint : ""; // only https endpoints are accepted
    if (ep) {
      setSt("sending");
      try {
        const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 15000);   // give up after 15 s
        const r = await fetch(ep, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          signal: ctrl.signal,
          // These keys become the field names Formspree shows, in this order.
          body: JSON.stringify({
            access_key: accessKey || undefined,                    // only used by Web3Forms
            _subject: subject,                                     // email subject (not shown as a field)
            "Date and Time": fmt(now),                             // full date, time and time zone
            email: f.email.trim() || undefined,                    // keep lowercase: Formspree uses it as Reply-To
            "Title": cleanTitle,
            "Description": f.desc.trim(),
            "Page": window.location.host + window.location.pathname,
          }),
        });
        clearTimeout(timer);
        setSt(r.ok ? "sent" : "error");
      } catch (e) { setSt("error"); }                              // network error or timeout
    } else {
      setSentText(text);                                           // no endpoint: open the visitor's email app
      window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
      setSt("mailed");
    }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText("To: " + email + "\nSubject: " + subject + "\n\n" + sentText); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch (e) {}
  };

  return (
    <>
      {/* The footer button that opens the dialog */}
      <button className="bugbtn" aria-haspopup="dialog" onClick={show}>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={BUG_ICON} /></svg>Report a bug
      </button>

      {/* Dark backdrop (click it to close) + the dialog itself */}
      <div className={"modal" + (open ? " open" : "")} onClick={e => e.target === e.currentTarget && close()}>
        <div className="dlg sm" ref={dlg} role="dialog" aria-modal="true" aria-labelledby="bug-h">
          <button className="iconbtn x" aria-label="Close" onClick={close}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={CLOSE_ICON} /></svg>
          </button>
          <h2 id="bug-h">Spotted a bug? Tell me!</h2>

          {st === "sent" ? (
            // Direct send worked
            <><p>Bug received! Thanks for helping me polish this site.</p><button className="btn p" onClick={close}>Close</button></>
          ) : st === "mailed" ? (
            // Fallback: email app was opened
            <>
              <p>Almost there! Your email app should open with your report ready. Just press send.</p>
              <div className="cta" style={{ marginTop: 0 }}>
                <button className="btn" onClick={copy}>{copied ? "Copied ✓" : "Copy report"}</button>
                <button className="btn p" onClick={close}>Close</button>
              </div>
              <div className="sr" aria-live="polite">{copied ? "Report copied" : ""}</div>
            </>
          ) : (
            // The form
            <>
              <p>Even testers ship bugs. Tell me what went wrong and I’ll track it down.</p>
              <label className="f" htmlFor="bg-t">What’s the bug, in one line? <span aria-hidden="true">*</span></label>
              <input id="bg-t" type="text" maxLength={100} required aria-required="true" aria-invalid={touched && !okT} aria-describedby="bg-te" placeholder="e.g. The menu button doesn’t open on my phone" value={f.title} onChange={e => setF({ ...f, title: e.target.value })} />
              {touched && !okT && <p className="err" id="bg-te" role="alert">Give your bug a short title so I can find it.</p>}

              <label className="f" htmlFor="bg-d">What happened? <span aria-hidden="true">*</span></label>
              <textarea id="bg-d" rows="4" maxLength={1000} required aria-required="true" aria-invalid={touched && !okD} aria-describedby="bg-de" placeholder="What did you do, what did you expect, and what did you see instead?" value={f.desc} onChange={e => setF({ ...f, desc: e.target.value })} />
              {touched && !okD && <p className="err" id="bg-de" role="alert">Tell me a bit more (at least 10 characters) so I can reproduce it.</p>}

              <label className="f" htmlFor="bg-e">Your email (optional, if you’d like a reply)</label>
              <input id="bg-e" type="email" maxLength={120} autoComplete="email" aria-invalid={touched && !okE} aria-describedby="bg-ee" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
              {touched && !okE && <p className="err" id="bg-ee" role="alert">That email doesn’t look right. Check it or leave it empty.</p>}

              {/* Honeypot: invisible to people, bots fill it in and are ignored */}
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} value={f.hp} onChange={e => setF({ ...f, hp: e.target.value })} />

              {st === "error" && <p className="err" role="alert">Oops, that didn’t go through. Please try again, or email {email}.</p>}
              <button className="btn p" onClick={submit} disabled={st === "sending"}>{st === "sending" ? "Sending…" : "Send my bug report"}</button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
