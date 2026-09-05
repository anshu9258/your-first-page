"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp } from "./variants";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Wraps content in a scroll-triggered fade/slide-up reveal.
 * Motion automatically respects `prefers-reduced-motion` when the
 * `reducedMotion="user"` option is set on MotionConfig in the root layout.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
