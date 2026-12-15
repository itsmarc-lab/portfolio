/* =====================================================================
   BackToTop.jsx: round icon-only button (bottom-right) that scrolls to the top.
   Hidden until the visitor has scrolled down about 400px.
   ===================================================================== */
import { useEffect, useState } from "react";
import { Icon, ICONS } from "../utils/icons.jsx";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);      // visible after 400px of scrolling
    onScroll();                                                // set the right state on first load
    window.addEventListener("scroll", onScroll, { passive: true });   // passive = never blocks scrolling
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    // While hidden: not focusable (tabIndex -1) and hidden from screen readers (aria-hidden).
    // scrollTo follows the page's smooth-scroll setting (instant when Reduce motion is on).
    <button className={"totop" + (show ? " show" : "")} aria-label="Back to top" title="Back to top" tabIndex={show ? 0 : -1} aria-hidden={!show} onClick={() => window.scrollTo({ top: 0 })}>
      <Icon d={ICONS.up} />
    </button>
  );
}
