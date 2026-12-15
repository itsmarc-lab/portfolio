/* =====================================================================
   motion.js: one place that answers "should we skip animations?"
   True when the visitor's device asks for reduced motion OR they switched
   on "Reduce motion" in the accessibility panel (which sets data-motion).
   ===================================================================== */
export function prefersReducedMotion() {
  const system = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return system || document.documentElement.getAttribute("data-motion") === "reduce";
}
