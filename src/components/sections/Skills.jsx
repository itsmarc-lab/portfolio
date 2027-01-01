/* =====================================================================
   Skills.jsx: the "Toolbox" cards. One card per key in DATA.skills,
   one chip per item. Add or rename cards by editing DATA.skills (data.js).
   ===================================================================== */
import { DATA } from "../../data.js";
import { motion } from "motion/react";
import useSectionAnimation from "../../hooks/useSectionAnimation.js";
import Sec from "../Section.jsx";
import { Card } from "@/components/ui/card";

const MotionCard = motion.create(Card);

export default function Skills({ reduceMotion }) {
  const { animation, reveal } = useSectionAnimation(reduceMotion, { amount: 0.01 });
  return (
    <Sec ic="build" id="skills" title="Toolbox" sub="Methods, reporting and domain knowledge I use daily." animation={animation}>
      <div className="grid g3">
        {Object.entries(DATA.skills).map(([group, items], index) => (
          <MotionCard className="card toolbox-card" key={group} variants={reveal(0.2 + index * 0.1, 20)}>
            <h3>{group}</h3>
            <ul className="chips">{items.map(item => <li className="chip" key={item}>{item}</li>)}</ul>
          </MotionCard>
        ))}
      </div>
    </Sec>
  );
}
