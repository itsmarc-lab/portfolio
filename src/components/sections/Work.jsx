/* =====================================================================
   Work.jsx: "Work highlights" cards (problem, approach, result, tags).
   Edit them in DATA.projects (data.js).
   ===================================================================== */
import { useState } from "react";
import { motion } from "motion/react";
import { DATA } from "../../data.js";
import useSectionAnimation from "../../hooks/useSectionAnimation.js";
import Sec from "../Section.jsx";
import { Card } from "@/components/ui/card";

const MotionCard = motion.create(Card);

export default function Work({ reduceMotion, highContrast }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const { animation, reveal, reduced, skip } = useSectionAnimation(reduceMotion, { amount: 0.01, revealThreshold: 0.01 });
  animation.icon = {
    variants: {
      hidden: { opacity: 0, scale: 0.85 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: skip ? { duration: 0 } : { type: "spring", delay: 0.75, stiffness: 360, damping: 20 },
      },
    },
  };
  return (
    <Sec ic="briefcase" id="work" title="Work highlights" sub="What I tested or built, and what it achieved." animation={animation}>
      <div className="grid g3 work-grid">
        {DATA.projects.map((p, index) => (
          <motion.div className="work-entry" key={p.title} variants={reveal(0.2 + index * 0.14, 22)}>
            <MotionCard
              className="card work-card"
              initial={false}
              animate={{ opacity: !highContrast && hoveredIndex !== null && hoveredIndex !== index ? 0.65 : 1 }}
              transition={{ duration: reduced ? 0 : 0.22 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              <h3>{p.title}</h3>
              <div className="eyebrow">
                {p.role}{p.current && <> · <span className="work-current"><span className="work-status-dot" aria-hidden="true" />Current</span></>}
              </div>
              <p><b>Problem:</b> {p.problem}</p>
              <p><b>Approach:</b> {p.did}</p>
              <p className="res">{p.result}</p>
              <ul className="chips">{p.stack.map(tag => <li className="chip" key={tag}>{tag}</li>)}</ul>
            </MotionCard>
          </motion.div>
        ))}
      </div>
    </Sec>
  );
}
