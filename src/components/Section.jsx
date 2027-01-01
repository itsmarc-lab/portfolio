/* =====================================================================
   Section.jsx: the building blocks every page section uses.
   - NextBtn: the icon-only down arrow that scrolls to the next section.
   - Sec:     heading (+ flat icon) + subtitle + scroll-in animation + arrow.
   ===================================================================== */
import { NAV } from "../data.js";
import { motion } from "motion/react";
import { Icon, ICONS } from "../utils/icons.jsx";
import useReveal from "../hooks/useReveal.js";

// Page order for the arrows: the hero ("top") first, then every NAV section in order.
const SEQ = ["top", ...NAV.map(([, id]) => id)];

export function NextBtn({ id }) {
  const next = SEQ[SEQ.indexOf(id) + 1];                 // the section after this one
  if (!next) return null;                                 // the last section has no arrow
  const label = (NAV.find(n => n[1] === next) || [next])[0];   // human name for screen readers
  return <a className="next" href={"#" + next} aria-label={"Next section: " + label}><Icon d={ICONS.down} /></a>;
}

// ic = key of the heading icon in ICONS; children = the section's content.
export default function Sec({ id, ic, title, sub, children, animation }) {
  const ref = useReveal(animation?.revealThreshold);       // fades the section in when scrolled into view
  const Section = animation ? motion.section : "section";
  const Heading = animation ? motion.h2 : "h2";
  const Subtitle = animation ? motion.p : "p";
  const HeadingIcon = animation?.icon ? motion.span : "span";
  return (
    <Section id={id} className="reveal" ref={ref} aria-labelledby={id + "-h"} {...animation?.section}>
      <div className="wrap">
        <Heading id={id + "-h"} {...animation?.heading}>
          {ic && <HeadingIcon className="h-ic" aria-hidden="true" {...animation?.icon}><Icon d={ICONS[ic]} /></HeadingIcon>}
          {title}
        </Heading>
        <Subtitle className="sub" {...animation?.subtitle}>{sub}</Subtitle>
        {children}
        {animation ? <motion.div {...animation.next}><NextBtn id={id} /></motion.div> : <NextBtn id={id} />}
      </div>
    </Section>
  );
}
