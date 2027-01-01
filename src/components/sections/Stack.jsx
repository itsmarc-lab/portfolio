/* =====================================================================
   Stack.jsx: "Languages & tools": two cards of icon tiles.
   Data comes from DATA.langs and DATA.apps (data.js).
   ===================================================================== */
import { DATA } from "../../data.js";
import { motion } from "motion/react";
import useSectionAnimation from "../../hooks/useSectionAnimation.js";
import { Icon, ICONS } from "../../utils/icons.jsx";
import Sec from "../Section.jsx";
import { Card } from "@/components/ui/card";

const MotionCard = motion.create(Card);

// One tile = icon badge + name (+ level pill) + short note.
// `ic` is either a key of ICONS (draws that icon) or plain text (shown as a badge such as </> or JS).
function Tile({ ic, name, note, level, index, app, transition }) {
  const delay = 0.45 + index * (app ? 0.08 : 0.07);
  const variant = (from, to) => ({
    hidden: from,
    visible: { ...to, transition: transition(delay, 0.45) },
  });
  return (
    <motion.li className="tile" variants={variant({ opacity: 0, x: 10 }, { opacity: 1, x: 0 })}>
      <motion.span className="tile-ic" aria-hidden="true" variants={variant({ opacity: 0, scale: app ? 0.9 : 0.95 }, { opacity: 1, scale: 1 })}>
        {ICONS[ic] ? <Icon d={ICONS[ic]} /> : ic}
      </motion.span>
      <motion.span variants={variant(app ? { opacity: 0, y: 8 } : { opacity: 0, x: 8 }, app ? { opacity: 1, y: 0 } : { opacity: 1, x: 0 })}>
        <b>{name}{level && <em className={"lvl " + level.toLowerCase()}>{level}</em>}</b>
        <span className="d">{note}</span>
      </motion.span>
    </motion.li>
  );
}

export default function Stack({ reduceMotion }) {
  const { animation, reveal, skip, transition } = useSectionAnimation(reduceMotion, { amount: 0.01, revealThreshold: 0.01 });
  const panel = delay => ({
    initial: skip ? false : "hidden",
    animate: skip ? "visible" : undefined,
    whileInView: skip ? undefined : "visible",
    viewport: { amount: 0.01, once: true },
    variants: reveal(delay, 20),
  });
  return (
    <Sec ic="code" id="stack" title="Languages & tools" sub="What I can read and work with, and the apps I use day to day." animation={animation}>
      <div className="grid g2">
        <MotionCard className="card tech-panel" {...panel(0.2)}>
          <motion.h3 variants={reveal(0.4)}>Languages &amp; technologies</motion.h3>
          {/* Key that explains the two level pills */}
          <ul className="legend" aria-label="Skill level key">
            <li><em className="lvl solid">Solid</em>comfortable from my developement days</li>
            <li><em className="lvl familiar">Familiar</em>understand it, have practiced it for personal use</li>
          </ul>
          <ul className="tiles">
            {DATA.langs.map(([name, ic, note, level], index) => <Tile key={name} ic={ic} name={name} note={note} level={level} index={index} transition={transition} />)}
          </ul>
          <p className="cnote">I don’t code day to day now. I use these to read code, check APIs and work with developers.</p>
        </MotionCard>
        <MotionCard className="card app-panel" {...panel(0.3)}>
          <motion.h3 variants={reveal(0.4)}>Apps I use</motion.h3>
          <ul className="tiles">
            {DATA.apps.map(([name, ic, note], index) => <Tile key={name} ic={ic} name={name} note={note} index={index} app transition={transition} />)}
          </ul>
        </MotionCard>
      </div>
    </Sec>
  );
}
