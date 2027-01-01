import { useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1];

export default function useSectionAnimation(reduceMotion, { amount = 0.25, nextDelay, revealThreshold } = {}) {
  const systemReducedMotion = useReducedMotion();
  const reduced = reduceMotion || systemReducedMotion;
  const skip = reduced || !("IntersectionObserver" in window);
  const transition = (delay, duration = 0.6) => skip ? { duration: 0 } : { duration, delay, ease: EASE };
  const reveal = (delay, y = 0) => ({
    hidden: { opacity: 0, y },
    visible: { opacity: 1, y: 0, transition: transition(delay) },
  });

  return {
    reduced,
    skip,
    reveal,
    transition,
    animation: {
      revealThreshold,
      section: {
        initial: skip ? false : "hidden",
        animate: skip ? "visible" : undefined,
        whileInView: skip ? undefined : "visible",
        viewport: { amount, once: true },
      },
      heading: { variants: reveal(0, 12) },
      subtitle: { variants: reveal(0.1, 10) },
      next: nextDelay == null ? {} : { variants: reveal(nextDelay) },
    },
  };
}
