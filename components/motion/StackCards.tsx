"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { createContext, useContext, useRef, type ReactNode } from "react";

import { STACK_THEMES, type StackTheme } from "@/lib/stack";

type StackContext = { progress: MotionValue<number>; total: number };
const Ctx = createContext<StackContext | null>(null);

type StackCardsProps = {
  /** One <StackCard> per item, each given its `index`. */
  children: ReactNode;
  total: number;
  /** Optional ids, one per card, so /page#id lands on that card. */
  anchors?: readonly string[];
  className?: string;
};

/**
 * Sticky stacking cards: each card pins under the header and the next one
 * slides up over it, while the covered card shrinks, tilts back and dims.
 * Every card is exactly one viewport tall, which the anchors rely on.
 */
export function StackCards({ children, total, anchors, className = "" }: StackCardsProps) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div className={`relative ${className}`}>
      {/* Sticky cards report their pinned position, so anchors live outside them. */}
      {anchors?.map((id, i) => (
        <span
          key={id}
          id={id}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 h-px"
          style={{ top: `${i * 100}svh` }}
        />
      ))}
      <ol ref={ref} className="relative">
        <Ctx.Provider value={{ progress: scrollYProgress, total }}>{children}</Ctx.Provider>
      </ol>
    </div>
  );
}

type StackCardProps = {
  index: number;
  theme: StackTheme;
  children: ReactNode;
  /** Layout classes for the card body (grid, padding…). */
  className?: string;
};

export function StackCard({ index: i, theme, children, className = "" }: StackCardProps) {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("StackCard must be rendered inside StackCards");
  const { progress, total } = ctx;
  const reduce = useReducedMotion();
  const isLast = i === total - 1;

  // Window in which the next card slides over this one. Kept inside [0, 1]:
  // motion may hand these to a native scroll timeline.
  const span = 1 / Math.max(total - 1, 1);
  const range = isLast ? [0, 1] : [i * span, (i + 1) * span];
  const scale = useTransform(progress, range, [1, isLast ? 1 : 0.86]);
  const rotateX = useTransform(progress, range, [0, isLast ? 0 : 7]);
  const rotate = useTransform(progress, range, [0, isLast ? 0 : i % 2 ? 1.5 : -1.5]);
  const shade = useTransform(progress, range, [0, isLast ? 0 : 0.2]);

  return (
    <li
      className="sticky top-0 h-svh pb-4 pt-24 [perspective:1400px] md:pb-6"
      style={{ zIndex: i + 1 }}
    >
      <motion.article
        style={reduce ? undefined : { scale, rotateX, rotate, transformOrigin: "50% 0%" }}
        className={`relative h-full overflow-hidden rounded-[1.75rem] shadow-[0_-12px_40px_-24px_rgba(12,12,12,0.45)] will-change-transform md:rounded-[2.25rem] ${STACK_THEMES[theme].card} ${className}`}
      >
        {children}

        {/* Dims the card as the next one covers it. */}
        <motion.div
          aria-hidden
          style={reduce ? { opacity: 0 } : { opacity: shade }}
          className="pointer-events-none absolute inset-0 bg-ink"
        />
      </motion.article>
    </li>
  );
}

/**
 * Scroll progress of an element sliding up into place inside its card:
 * 0 while below the fold, 1 once its top passes mid-screen.
 */
export function useArrive(ref: React.RefObject<HTMLElement | null>) {
  return useScroll({ target: ref, offset: ["start end", "start 50%"] }).scrollYProgress;
}
