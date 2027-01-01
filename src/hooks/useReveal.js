/* =====================================================================
   useReveal.js: fades a section in the first time it scrolls into view.
   Usage: const ref = useReveal();  <section className="reveal" ref={ref}>
   The CSS class .reveal starts invisible; this hook adds .in to show it.
   ===================================================================== */
import { useEffect, useRef } from "react";

export default function useReveal(threshold = 0.12) {
  const ref = useRef(null);                                  // points at the section's DOM element
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Very old browsers without IntersectionObserver: just show the content.
    if (!("IntersectionObserver" in window)) { el.classList.add("in"); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.add("in"); io.disconnect(); }   // animate once, then stop watching
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();                            // clean up when the component unmounts
  }, [threshold]);
  return ref;
}
