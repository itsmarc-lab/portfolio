/* =====================================================================
   Hero.jsx: the first screen: photo circle, role tag, headline, intro, buttons.
   On wide screens the photo sits on the right; on phones it moves to the top
   (done with CSS "order", see index.css section 7).
   ===================================================================== */
import { useState } from "react";
import { DATA } from "../data.js";
import { safeImg } from "../utils/security.js";
import useReveal from "../hooks/useReveal.js";
import { NextBtn } from "./Section.jsx";

// Profile photo inside a circle. Falls back to your initials when there is no
// photo, the photo is not an allowed source, or the file fails to load.
function Avatar() {
  const src = safeImg(DATA.photo);                       // "" if the value is unsafe or empty
  const [failed, setFailed] = useState(false);           // becomes true if the image file is missing
  return (
    <div className="avatar">
      <div className="circle">
        {src && !failed
          ? <img src={src} width="200" height="200" decoding="async" referrerPolicy="no-referrer" alt={"Portrait of " + DATA.name} onError={() => setFailed(true)} />
          : <span aria-hidden="true">{DATA.initials}</span>}
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = useReveal();                               // fade-in animation
  return (
    <section className="hero reveal" id="top" ref={ref}>
      <div className="wrap">
        <Avatar />
        <div className="hero-text">
          <div className="eyebrow mono">Quality Assurance / Software Tester / Mobile Tester</div>
          <h1>Hi, I’m {DATA.name}.<br />I break software so users don’t.</h1>
          <p>{DATA.pitch}</p>
          <div className="cta">
            <a className="btn p" href="#work">See my work</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </div>
      </div>
      <NextBtn id="top" />
    </section>
  );
}
