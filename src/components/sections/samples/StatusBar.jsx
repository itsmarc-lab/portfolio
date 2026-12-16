/* =====================================================================
   StatusBar.jsx: a compact STATUS strip for the bottom of a sample artifact:
   just the current status (a colored pill) and a loading bar in the same color.
   It moves by itself through the delivery steps (Scoping ... Deployed), with a
   pause before each move. It starts when it scrolls into view, pauses when it
   leaves the screen, and loops. With "reduce motion" on it shows the final
   state (Deployed) without animating.
   Props: offset = which status to start from (0 = Scoping), so two strips on
          the page do not move in lockstep.
   The steps and their colors come from DATA.samples.statuses (data.js).
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { DATA } from "../../../data.js";
import { prefersReducedMotion } from "../../../utils/motion.js";

const STEP_MS = 1800;    // delay before moving to the next status
const HOLD_MS = 3200;    // longer pause on the last status before starting over

export default function StatusBar({ offset = 0 }) {
  const steps = DATA.samples.statuses;
  const n = steps.length;
  const [idx, setIdx] = useState(-1);          // current step (-1 = not started yet)
  const ref = useRef(null);                     // the strip, so we know when it is on screen

  useEffect(() => {
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) { setIdx(n - 1); return; }   // static: show "Deployed"
    let i = (offset - 1 + n) % n, timer = null, visible = false;
    const next = () => {
      i = (i + 1) % n;                          // after the last status, wrap back to the first
      setIdx(i);
      timer = setTimeout(next, i === n - 1 ? HOLD_MS : STEP_MS);   // the delay before the next status
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) { visible = true; next(); }                  // start (or resume) when on screen
      else if (!e.isIntersecting && visible) { visible = false; clearTimeout(timer); }   // pause when off screen
    }, { threshold: 0.3 });
    io.observe(ref.current);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);

  const color = idx >= 0 ? steps[idx][1] : "#64748b";            // grey until it starts
  const label = idx >= 0 ? steps[idx][0] : "Not started";
  const pct = ((idx + 1) / n) * 100;

  return (
    <div className="status-bar" ref={ref} style={{ "--c": color }}>
      <div className="sb-row">
        <span className="sb-label">Status{idx >= 0 && <small> {idx + 1}/{n}</small>}</span>
        <span className="now-pill">{label}</span>
      </div>
      {/* Loading bar in the status color (decorative: the pill carries the information) */}
      <div className="bar" aria-hidden="true"><i className="colored" style={{ width: pct + "%" }} /></div>
    </div>
  );
}
