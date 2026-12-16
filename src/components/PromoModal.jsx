/* =====================================================================
   PromoModal.jsx: the pop-up shown ONCE per visit when the visitor reaches the
   bottom of the page. sessionStorage remembers it for this browser tab, so
   reloading does not bring it back; a new visit does.
   The text depends on DATA.status (available / parttime / unavailable) and comes
   from DATA.promo in data.js. Your current work status is shown at the top-left.
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { DATA } from "../data.js";
import { Icon, ICONS } from "../utils/icons.jsx";
import useDialog from "../hooks/useDialog.js";
import Status from "./Status.jsx";

export default function PromoModal() {
  const [open, setOpen] = useState(false);
  const dlg = useRef(null);      // the dialog (for focus handling)
  const back = useRef(null);     // element to return focus to when closing

  // 1) Watch scrolling. When the visitor reaches the bottom (and has scrolled a fair way), open once.
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("promo") === "1"; } catch (e) {}   // already shown in this visit?
    if (seen) return;
    const check = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (window.scrollY > 600 && atBottom) {
        window.removeEventListener("scroll", check);                       // never check again
        try { sessionStorage.setItem("promo", "1"); } catch (e) {}         // remember: shown for this visit
        back.current = document.activeElement;
        setOpen(true);
      }
    };
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  const close = () => { setOpen(false); back.current && back.current.focus && back.current.focus(); };

  // 2) While open: focus the dialog, close on Escape, keep Tab inside it (keyboard accessibility).
  useDialog(open, close, dlg);

  // The copy that matches the current status (falls back to "available" if the status has a typo).
  const status = DATA.promo[DATA.status] ? DATA.status : "available";
  const P = DATA.promo[status];

  return (
    // Clicking the dark backdrop (not the dialog) closes it. data-status colors the badge.
    <div className={"modal" + (open ? " open" : "")} onClick={e => e.target === e.currentTarget && close()}>
      <div className="dlg" ref={dlg} data-status={status} role="dialog" aria-modal="true" aria-labelledby="pm-t" aria-describedby="pm-d">
        <button className="iconbtn x" aria-label="Close" onClick={close}><Icon d={ICONS.close} /></button>

        {/* Current work status, top-left (the close button is top-right) */}
        <div className="dlg-top"><Status /></div>

        <span className="badge">{P.badge}</span>
        <h2 id="pm-t">{P.title}</h2>
        <p id="pm-d">{P.text}</p>
        <ul className="plain details">{P.details.map(d => <li key={d}>{d}</li>)}</ul>

        <div className="cta" style={{ marginTop: 0 }}>
          {/* Opens the visitor's email app with a ready subject line */}
          <a className="btn p" href={"mailto:" + DATA.email + "?subject=" + encodeURIComponent(P.subject)} target="_top" rel="noopener noreferrer" onClick={close}>{P.cta}</a>
          <button className="btn" onClick={close}>Maybe later</button>
        </div>
      </div>
    </div>
  );
}
