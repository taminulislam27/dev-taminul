"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Shared easing for the whole site. Mirrors --ease-out-expo in globals.css. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before the entrance starts. Use for staggered sequences. */
  delay?: number;
  /** Vertical travel in px. Keep small (12–16) so motion reads as a settle, not a slide. */
  y?: number;
  duration?: number;
};

/**
 * One-shot scroll reveal: fades up 16px the first time it nears the viewport.
 * Transform + opacity only, so it never causes layout shift. Renders a plain
 * div when the visitor prefers reduced motion, and is forced visible by the
 * <noscript> fallback in layout.tsx when JavaScript is disabled.
 */
export function Reveal({ children, className, delay = 0, y = 16, duration = 0.5 }: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
