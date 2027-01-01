/* =====================================================================
   Hero.jsx: the first screen: photo circle, role tag, headline, intro, buttons.
   On wide screens the photo sits on the right; on phones it moves to the top
   (done with CSS "order", see index.css section 7).
   ===================================================================== */
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { DATA } from "../data.js";
import { safeImg } from "../utils/security.js";
import { NextBtn } from "./Section.jsx";

// Profile photo inside a circle. Falls back to your initials when there is no
// photo, the photo is not an allowed source, or the file fails to load.
function Avatar({ animation }) {
  const src = safeImg(DATA.photo);                       // "" if the value is unsafe or empty
  const [failed, setFailed] = useState(false);           // becomes true if the image file is missing
  return (
    <motion.div className="avatar" {...animation}>
      <div className="circle">
        {src && !failed
          ? <img src={src} width="200" height="200" decoding="async" referrerPolicy="no-referrer" alt={"Portrait of " + DATA.name} onError={() => setFailed(true)} />
          : <span aria-hidden="true">{DATA.initials}</span>}
      </div>
    </motion.div>
  );
}

export default function Hero({ reduceMotion }) {
  const systemReducedMotion = useReducedMotion();
  const reduced = reduceMotion || systemReducedMotion;
  const reveal = (delay, duration, initial) => ({
    initial: reduced ? false : { opacity: 0, ...initial },
    animate: { opacity: 1, x: 0, y: 0, scale: 1 },
    transition: reduced ? { duration: 0 } : { delay, duration, ease: "easeOut" },
  });
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <Avatar animation={reveal(0.3, 0.7, { x: 15, scale: 0.92 })} />
        <div className="hero-text">
          <motion.div className="eyebrow mono" {...reveal(0, 0.3, { y: 10 })}>Quality Assurance / Software Tester / Mobile Tester</motion.div>
          <h1>
            <motion.span className="hero-heading-line" {...reveal(0.2, 0.45, { y: 20 })}>Hi, I’m {DATA.name}.</motion.span>{" "}
            <motion.span className="hero-heading-line" {...reveal(0.3, 0.45, { y: 20 })}>I break software so users don’t.</motion.span>
          </h1>
          <motion.p {...reveal(0.5, 0.5, { y: 15 })}>{DATA.pitch}</motion.p>
          <div className="cta">
            <motion.a className="btn p" href="#work" {...reveal(0.75, 0.3, { y: 10 })}>See my work</motion.a>
            <motion.a className="btn" href="#contact" {...reveal(0.83, 0.27, { y: 10 })}>Get in touch</motion.a>
          </div>
        </div>
      </div>
      <NextBtn id="top" />
    </section>
  );
}
