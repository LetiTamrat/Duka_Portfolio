"use client";

import { motion } from "motion/react";

import { DURATION, EASE_OUT_EXPO, STAGGER, VIEWPORT } from "@/lib/motion";

type TextRevealProps = {
  text: string;
  /** Render element for the whole line. */
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  stagger?: number;
  className?: string;
};

/**
 * Staggered word entrance: each word rises and fades in, one after another.
 * No overflow-hidden masking — the display font's vertical metrics extend
 * beyond the line box, so clipping erases its glyphs entirely.
 */
export function TextReveal({
  text,
  as: Tag = "span",
  delay = 0,
  stagger = STAGGER.tight,
  className,
}: TextRevealProps) {
  const words = text.split(" ");

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden>
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "0.5em", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={VIEWPORT}
            transition={{
              duration: DURATION.base,
              delay: delay + i * stagger,
              ease: EASE_OUT_EXPO,
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
