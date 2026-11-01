"use client";

import { motion } from "motion/react";

import { AsciiField } from "@/components/ascii/AsciiField";
import type { AsciiVariant } from "@/components/ascii/presets";
import { PillLink } from "@/components/site/ui";
import { DURATION, EASE_OUT_EXPO } from "@/lib/motion";

export type HeroLine = {
  text: string;
  /** Decorative glyph closing the line: *, #, ™ … */
  mark?: string;
};

type PageHeroProps = {
  variant: AsciiVariant;
  lines: HeroLine[];
  /** Small parenthetical label above the headline, e.g. "About us". */
  eyebrow: string;
  /** Optional short line under the headline. */
  sub?: string;
  cta: { label: string; href: string };
  /** Home runs full-height; inner pages slightly shorter. */
  tall?: boolean;
};

/**
 * Shared hero: a live ASCII field behind a stacked, tightly tracked
 * headline, with a meta bar (year · scroll cue · CTA) along the bottom.
 */
export function PageHero({ variant, lines, eyebrow, sub, cta, tall }: PageHeroProps) {
  const label = lines.map((l) => l.text).join(" ");
  const longest = Math.max(...lines.map((l) => l.text.length + (l.mark ? 2 : 0)));
  // Scale the headline so the longest line fits comfortably on desktop.
  const vw = Math.min(6.6, 92 / (longest * 0.5)).toFixed(2);

  return (
    <section
      data-theme="dark"
      className={`relative isolate flex flex-col overflow-hidden bg-ink text-canvas ${
        tall ? "min-h-svh" : "min-h-[88svh]"
      }`}
    >
      <AsciiField variant={variant} className="absolute inset-0 -z-20" />
      {/* Quiet the field behind the headline so it always reads. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_45%_at_50%_50%,rgba(10,9,8,0.62),rgba(10,9,8,0)_100%)]"
      />

      <div className="container-x flex flex-1 flex-col items-center justify-center pb-10 pt-32 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: DURATION.slow, delay: 0.1 }}
          className="mb-6 font-mono text-xs text-canvas/70 md:mb-8 md:text-sm"
        >
          ({eyebrow})
        </motion.p>

        <h1
          aria-label={label}
          className="font-hero leading-[0.98] tracking-[-0.055em]"
          style={{ fontSize: `clamp(2.6rem, ${vw}vw, 6.5rem)` }}
        >
          {lines.map((line, i) => (
            <span key={line.text} aria-hidden className="block overflow-visible">
              <motion.span
                className="inline-block"
                initial={{ y: "0.45em", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: DURATION.slow, delay: 0.2 + i * 0.12, ease: EASE_OUT_EXPO }}
              >
                {line.text}
                {line.mark && <span className="ml-[0.18em] font-normal">{line.mark}</span>}
              </motion.span>
            </span>
          ))}
        </h1>

        {sub && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.base, delay: 0.6, ease: EASE_OUT_EXPO }}
            className="mt-8 font-display text-lg text-canvas/80 md:text-xl"
          >
            {sub}
          </motion.p>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DURATION.slow, delay: 0.8 }}
        className="container-x grid grid-cols-2 items-center gap-4 pb-6 md:grid-cols-3 md:pb-8"
      >
        <span className="font-mono text-xs text-canvas/60 md:text-sm">/ 2026 /</span>
        <span className="hidden text-center font-mono text-xs text-canvas/60 md:block md:text-sm">
          Scroll down
        </span>
        <div className="justify-self-end">
          <PillLink href={cta.href} tone="outline-light">
            {cta.label}
          </PillLink>
        </div>
      </motion.div>
    </section>
  );
}
