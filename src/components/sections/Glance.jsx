/* =====================================================================
   Glance.jsx: the "At a glance" cards. Numbers count up when scrolled into view.
   Edit the cards in DATA.stats (data.js).
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { DATA } from "../../data.js";
import { prefersReducedMotion } from "../../utils/motion.js";
import Sec from "../Section.jsx";
import { Card } from "@/components/ui/card";

// Counts from 0 to `end` over 1.4 seconds once it scrolls into view, easing out at the end.
function CountUp({ end, suffix }) {
  const ref = useRef(null);       // the <span> we watch
  const [value, setValue] = useState(0);
  useEffect(() => {
    // No animation for reduced motion or very old browsers: show the final number right away.
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) { setValue(end); return; }
    let raf;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();                                       // run only once
      const start = performance.now(), duration = 1400;
      const tick = now => {
        const p = Math.min((now - start) / duration, 1);     // progress from 0 to 1
        setValue(Math.round(end * (1 - Math.pow(1 - p, 3)))); // ease-out curve: fast at first, slow at the end
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });                                  // start when 60% of the number is visible
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };   // cleanup
  }, [end]);
  return <span ref={ref}>{value}{suffix}</span>;
}

// One card. Values like "8" or "50+" count up; text values ("E-commerce") are shown as they are.
function Stat({ value, label }) {
  const m = /^(\d+)(.*)$/.exec(value);                       // split "50+" into 50 and "+"
  return (
    <Card className="card stat">
      <b>
        {m ? (
          <>
            {/* Screen readers get the final number at once; the animated digits are hidden from them. */}
            <span className="sr">{value}</span>
            <span aria-hidden="true"><CountUp end={+m[1]} suffix={m[2]} /></span>
          </>
        ) : value}
      </b>
      <span>{label}</span>
    </Card>
  );
}

export default function Glance() {
  return (
    <Sec ic="chart" id="glance" title="At a glance" sub="Where I focus and what I bring.">
      <div className="grid g4 stagger">
        {DATA.stats.map(([value, label]) => <Stat key={label} value={value} label={label} />)}
      </div>
    </Sec>
  );
}
