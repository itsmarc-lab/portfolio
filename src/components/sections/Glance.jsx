/* =====================================================================
   Glance.jsx: the "At a glance" cards. Numbers count up when scrolled into view.
   Edit the cards in DATA.stats (data.js).
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { DATA } from "../../data.js";
import useSectionAnimation from "../../hooks/useSectionAnimation.js";
import { prefersReducedMotion } from "../../utils/motion.js";
import Sec from "../Section.jsx";
import { Card } from "@/components/ui/card";

const MotionCard = motion.create(Card);

// Counts from 0 to `end` over 1.4 seconds once it scrolls into view, easing out at the end.
function CountUp({ end, suffix, reduceMotion }) {
  const ref = useRef(null);       // the <span> we watch
  const completed = useRef(false);
  const [value, setValue] = useState(0);
  useEffect(() => {
    // No animation for reduced motion or very old browsers: show the final number right away.
    if (completed.current || reduceMotion || prefersReducedMotion() || !("IntersectionObserver" in window)) {
      completed.current = true;
      setValue(end);
      return;
    }
    let raf;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();                                       // run only once
      const start = performance.now(), duration = 1400;
      const tick = now => {
        const p = Math.min((now - start) / duration, 1);     // progress from 0 to 1
        setValue(Math.round(end * (1 - Math.pow(1 - p, 3)))); // ease-out curve: fast at first, slow at the end
        if (p < 1) raf = requestAnimationFrame(tick);
        else completed.current = true;
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });                                  // start when 60% of the number is visible
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };   // cleanup
  }, [end, reduceMotion]);
  return <span ref={ref}>{value}{suffix}</span>;
}

// One card. Values like "8" or "50+" count up; text values ("E-commerce") are shown as they are.
function Stat({ value, label, variants, reduceMotion }) {
  const m = /^(\d+)(.*)$/.exec(value);                       // split "50+" into 50 and "+"
  return (
    <MotionCard
      className="card stat"
      variants={variants}
    >
      <b>
        {m ? (
          <>
            {/* Screen readers get the final number at once; the animated digits are hidden from them. */}
            <span className="sr">{value}</span>
            <span aria-hidden="true"><CountUp end={+m[1]} suffix={m[2]} reduceMotion={reduceMotion} /></span>
          </>
        ) : value}
      </b>
      <span>{label}</span>
    </MotionCard>
  );
}

export default function Glance({ reduceMotion }) {
  const { reduced, reveal, animation } = useSectionAnimation(reduceMotion, { nextDelay: 0.7 });
  return (
    <Sec ic="chart" id="glance" title="At a glance" sub="Where I focus and what I bring." animation={animation}>
      <div className="grid g4">
        {DATA.stats.map(([value, label], index) => (
          <Stat key={label} value={value} label={label} variants={reveal(0.2 + index * 0.1, 20)} reduceMotion={reduced} />
        ))}
      </div>
    </Sec>
  );
}
