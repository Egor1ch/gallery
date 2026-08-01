import type { Transition } from "framer-motion";

// Shared cubic-bezier easing. Typed as a tuple so Framer Motion's newer
// types accept it (a bare number[] is rejected as an Easing).
export const EASE = [0.16, 1, 0.3, 1] as const;

export const easeTransition = (
  duration = 0.7,
  delay = 0
): Transition => ({
  duration,
  delay,
  ease: EASE,
});
