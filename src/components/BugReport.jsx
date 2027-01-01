/* =====================================================================
   BugReport.jsx: "Report a bug on this site": a button in the footer that opens a small form.
   Visitors give a short title and a description (optionally their email).
   The date, time and time zone are stamped automatically when they press send.
   Reports are sent through W3Forms.
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { CircleCheck } from "lucide-react";
import useDialog from "../hooks/useDialog.js";
import { FormUnavailableError, submitW3Form } from "../utils/w3forms.js";
import { formDate } from "../utils/formDate.js";

// Bug icon (Material Design path) used on the footer button.
const BUG_ICON = "M20 8h-2.81a5.985 5.985 0 00-1.82-1.96L17 4.41 15.59 3l-2.17 2.17C12.96 5.06 12.49 5 12 5s-.96.06-1.41.17L8.41 3 7 4.41l1.62 1.63C7.88 6.48 7.26 7.17 6.81 8H4v2h2.09c-.05.33-.09.66-.09 1v1H4v2h2v1c0 .34.04.67.09 1H4v2h2.81c1.04 1.79 2.97 3 5.19 3s4.15-1.21 5.19-3H20v-2h-2.09c.05-.33.09-.66.09-1v-1h2v-2h-2v-1c0-.34-.04-.67-.09-1H20V8zm-6 8h-4v-2h4v2zm0-4h-4v-2h4v2z";
const CLOSE_ICON = "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z";

export default function BugReport({ email }) {
  const [open, setOpen] = useState(false);                         // is the dialog open?
  const [f, setF] = useState({ title: "", desc: "", email: "", hp: "" });   // form values (hp = honeypot)
  const [touched, setTouched] = useState(false);                   // show red messages after a failed send
  const [st, setSt] = useState("idle");                            // idle | sending | sent | error | unconfigured
  const dlg = useRef(null);                                        // the dialog element (for focus handling)
  const back = useRef(null);                                       // the element to return focus to when closing
  const successClose = useRef(null);

  // ---------- Validation ----------
  const cleanTitle = f.title.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  const okT = cleanTitle.length >= 3;
  const okD = f.desc.trim().length >= 10;
  const okE = !f.email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim());   // email is optional, but must look right if given

  // ---------- Opening and closing ----------
  const show = () => {
    back.current = document.activeElement;                         // remember what had focus
    setF({ title: "", desc: "", email: "", hp: "" }); setTouched(false); setSt("idle"); setOpen(true);
  };
  const close = () => { setOpen(false); back.current && back.current.focus && back.current.focus(); };   // give focus back

  // While open: move focus into the dialog (title field), close on Escape, keep Tab inside it.
  useDialog(open, close, dlg, "#bg-t");
  useEffect(() => {
    if (open && st === "sent") successClose.current?.focus();
  }, [open, st]);

  // ---------- Sending ----------
  const submit = async () => {
    setTouched(true);
    if (!okT || !okD || !okE) return;                              // stop and show the red messages
    if (f.hp) { setSt("sent"); return; }                           // bots fill the hidden field: pretend it worked
    setSt("sending");
    try {
      await submitW3Form("bug", {
        dateTime: formDate(new Date()),
        title: cleanTitle,
        description: f.desc.trim(),
        page: window.location.host + window.location.pathname,
        email: f.email.trim(),
      });
      setSt("sent");
    } catch (e) { setSt(e instanceof FormUnavailableError ? "unconfigured" : "error"); }
  };

  return (
    <>
      {/* The footer button that opens the dialog */}
      <button className="bugbtn" aria-haspopup="dialog" onClick={show}>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={BUG_ICON} /></svg>Report a bug
      </button>

      {/* Dark backdrop (click it to close) + the dialog itself */}
      <div className={"modal" + (open ? " open" : "")} onClick={e => e.target === e.currentTarget && close()}>
        <div className="dlg sm bug-dlg" ref={dlg} role="dialog" aria-modal="true" aria-labelledby="bug-h">
          <button className="iconbtn x" aria-label="Close" onClick={close}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={CLOSE_ICON} /></svg>
          </button>
          <h2 id="bug-h" className={st === "sent" ? "success-heading" : undefined}>
            {st === "sent" ? <><span className="success-icon" aria-hidden="true"><CircleCheck /></span>Bug report sent</> : "Spotted a bug? Tell me!"}
          </h2>

          {st === "sent" ? (
            // Direct send worked
            <><p role="status">Thanks for reporting this issue. I’ll look into it.</p><button ref={successClose} className="btn p" onClick={close}>Close</button></>
          ) : (
            // The form
            <>
              <p>Even testers ship bugs. Tell me what went wrong and I’ll track it down.</p>
              <label className="f" htmlFor="bg-t">What’s the bug? <span aria-hidden="true">*</span></label>
              <input id="bg-t" type="text" maxLength={100} required aria-required="true" aria-invalid={touched && !okT} aria-describedby="bg-te" placeholder="e.g. The menu button doesn’t open on my phone" value={f.title} onChange={e => setF({ ...f, title: e.target.value })} />
              {touched && !okT && <p className="err" id="bg-te" role="alert">Please enter at least 3 characters for the title.</p>}

              <label className="f" htmlFor="bg-d">What happened? <span aria-hidden="true">*</span></label>
              <textarea id="bg-d" rows="4" maxLength={1000} required aria-required="true" aria-invalid={touched && !okD} aria-describedby="bg-de" placeholder="What did you do, what did you expect, and what did you see instead?" value={f.desc} onChange={e => setF({ ...f, desc: e.target.value })} />
              {touched && !okD && <p className="err" id="bg-de" role="alert">Please describe what happened in at least 10 characters.</p>}

              <label className="f" htmlFor="bg-e">Your email (optional, if you’d like a reply)</label>
              <input id="bg-e" type="email" maxLength={120} autoComplete="email" aria-invalid={touched && !okE} aria-describedby="bg-ee" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
              {touched && !okE && <p className="err" id="bg-ee" role="alert">Please enter a valid email address or leave this field empty.</p>}

              {/* Honeypot: invisible to people, bots fill it in and are ignored */}
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} value={f.hp} onChange={e => setF({ ...f, hp: e.target.value })} />

              {st === "error" && <p className="err" role="alert">Your report couldn’t be sent. Please try again or email <a href={"mailto:" + email}>{email}</a>.</p>}
              {st === "unconfigured" && <p className="err" role="alert">The report form is temporarily unavailable. Please email <a href={"mailto:" + email}>{email}</a> instead.</p>}
              <button className="btn p action-lg mobile-up" onClick={submit} disabled={st === "sending"}>{st === "sending" ? "Sending…" : "Send my bug report"}</button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
