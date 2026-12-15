/* =====================================================================
   useDialog.js: the behaviour every pop-up dialog needs. While `open` is true it:
     1. locks the page behind the dialog so only the dialog scrolls,
     2. moves keyboard focus into the dialog WITHOUT scrolling it,
     3. scrolls the dialog to the top, or to `startSelector` if given,
     4. closes on Escape,
     5. keeps Tab / Shift+Tab inside the dialog.
   Used by PromoModal, BugReport and PrivacyNotice, so they all behave the same.
   Arguments: open, onClose, dlgRef (the dialog element),
              focusSelector (optional: what to focus first, default = first button/link),
              startSelector (optional: scroll the dialog so this element is at the top).
   ===================================================================== */
import { useEffect } from "react";

export default function useDialog(open, onClose, dlgRef, focusSelector, startSelector) {
  useEffect(() => {
    if (!open || !dlgRef.current) return;
    const root = dlgRef.current;

    // 1) Lock the page behind the dialog (CSS: html.modal-open { overflow: hidden }).
    document.documentElement.classList.add("modal-open");

    // 2) Focus. preventScroll stops the browser from jumping the dialog to the focused button (this used to scroll the notice to the bottom).
    const first = (focusSelector && root.querySelector(focusSelector)) || root.querySelector("button, a[href]");
    first && first.focus({ preventScroll: true });

    // 3) Start position: the top, or a chosen part (offsetTop is measured from the dialog's top edge).
    const start = startSelector && root.querySelector(startSelector);
    root.scrollTop = start ? Math.max(0, start.offsetTop - 12) : 0;

    // 4) + 5) Keys
    const onKey = e => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const els = root.querySelectorAll("button:not(:disabled), a[href], input:not([tabindex='-1']), textarea");
        if (!els.length) return;
        const firstEl = els[0], lastEl = els[els.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }        // wrap backwards
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }  // wrap forwards
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {                                                    // cleanup when the dialog closes
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("modal-open");
    };
  }, [open]);
}
