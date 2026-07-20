"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { DURATION, EASE_OUT_EXPO, VIEWPORT } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  /** Seconds to hold before entering. */
  delay?: number;
  /** Entry travel distance in px. */
  y?: number;
  duration?: number;
  className?: string;
};

/**
 * Viewport-triggered entrance: soft rise + fade with the house ease.
 * Reduced-motion handling comes from the global MotionConfig.
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  duration = DURATION.base,
  className,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}
