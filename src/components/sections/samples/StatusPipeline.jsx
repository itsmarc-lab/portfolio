/* =====================================================================
   StatusPipeline.jsx: a TASK STATUS card that moves by itself through the
   delivery steps (Scoping ... Deployed), one color per status, with a pause
   before each move. It starts when the card scrolls into view, pauses when
   it leaves the screen, and loops. With "reduce motion" on it shows the final
   state (Deployed) and does not animate.
   The steps and their colors come from DATA.samples.statuses (data.js).
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { DATA } from "../../../data.js";
import { prefersReducedMotion } from "../../../utils/motion.js";

const STEP_MS = 1800;    // delay before moving to the next status
const HOLD_MS = 3200;    // longer pause on the last status before starting over

export default function StatusPipeline() {
  const steps = DATA.samples.statuses;
  const last = steps.length - 1;
  const [idx, setIdx] = useState(-1);           // current step (-1 = not started yet)
  const ref = useRef(null);                      // the card, so we know when it is on screen

  useEffect(() => {
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) { setIdx(last); return; }   // static: show "Deployed"
    let i = -1, timer = null, visible = false;
    const next = () => {
      i = (i + 1) % steps.length;                // after the last status, wrap back to the first
      setIdx(i);
      timer = setTimeout(next, i === last ? HOLD_MS : STEP_MS);   // the delay before the next status
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) { visible = true; next(); }                // start (or resume) when on screen
      else if (!e.isIntersecting && visible) { visible = false; clearTimeout(timer); }   // pause when off screen
    }, { threshold: 0.3 });
    io.observe(ref.current);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);

  const color = idx >= 0 ? steps[idx][1] : "#64748b";
  const pct = ((idx + 1) / steps.length) * 100;

  return (
    <div className="card" ref={ref}>
      <h3>Task status</h3>
      <p>A task moving through delivery, from scope to release.</p>

      {/* Current status (large pill) + progress bar in the same color */}
      <div className="now-row">
        <span className="now-label">Current status</span>
        <span className="now-pill" style={{ "--c": color }}>{idx >= 0 ? steps[idx][0] : "Not started"}</span>
      </div>
      <div className="bar" aria-hidden="true" style={{ "--c": color }}><i className="colored" style={{ width: pct + "%" }} /></div>

      {/* The steps. done = finished, now = current, others = upcoming. aria-current marks the active one. */}
      <ol className="pipe">
        {steps.map(([label, c], k) => (
          <li key={label} className={k < idx ? "done" : k === idx ? "now" : ""} style={{ "--c": c }} aria-current={k === idx ? "step" : undefined}>
            <span className="pdot" aria-hidden="true">{k < idx ? "✓" : k + 1}</span>
            <span>{label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
