"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";

export type ProcessTheme = "paper" | "accent" | "ink";

export type ProcessStep = {
  index: string;
  title: string;
  headline: string;
  body: string;
  /** Pre-rendered 3D icon in /public. */
  icon: string;
  theme: ProcessTheme;
};

const THEMES: Record<ProcessTheme, { card: string; number: string; body: string }> = {
  paper: { card: "bg-paper text-ink", number: "text-ink/10", body: "text-ink/65" },
  accent: { card: "bg-accent text-ink", number: "text-ink/15", body: "text-ink/75" },
  ink: { card: "bg-ink text-canvas", number: "text-canvas/15", body: "text-canvas/65" },
};

/**
 * Sticky stacking cards: each step pins under the header and the next one
 * slides up over it, while the covered card shrinks, tilts back and dims.
 */
export function ProcessStack({ steps }: { steps: readonly ProcessStep[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <ol ref={ref} className="relative">
      {steps.map((step, i) => (
        <StackCard
          key={step.index}
          step={step}
          i={i}
          total={steps.length}
          progress={scrollYProgress}
        />
      ))}
    </ol>
  );
}

type StackCardProps = {
  step: ProcessStep;
  i: number;
  total: number;
  progress: MotionValue<number>;
};

function StackCard({ step, i, total, progress }: StackCardProps) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const theme = THEMES[step.theme];
  const isLast = i === total - 1;

  // Window in which the next card slides over this one.
  // Kept inside [0, 1]: motion may hand these to a native scroll timeline.
  const span = 1 / Math.max(total - 1, 1);
  const range = isLast ? [0, 1] : [i * span, (i + 1) * span];
  const scale = useTransform(progress, range, [1, isLast ? 1 : 0.86]);
  const rotateX = useTransform(progress, range, [0, isLast ? 0 : 7]);
  const rotate = useTransform(progress, range, [0, isLast ? 0 : i % 2 ? 1.5 : -1.5]);
  const shade = useTransform(progress, range, [0, isLast ? 0 : 0.2]);

  // The card's own arrival: drives the icon's entrance.
  const { scrollYProgress: arrive } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const iconY = useTransform(arrive, [0, 1], [120, 0]);
  const iconRotate = useTransform(arrive, [0, 1], [i % 2 ? 18 : -18, 0]);
  const iconScale = useTransform(arrive, [0, 1], [0.75, 1]);

  return (
    <li
      ref={ref}
      className="sticky top-0 h-svh pb-4 pt-24 [perspective:1400px] md:pb-6"
      style={{ zIndex: i + 1 }}
    >
      <motion.article
        style={reduce ? undefined : { scale, rotateX, rotate, transformOrigin: "50% 0%" }}
        className={`relative grid h-full grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden rounded-[1.75rem] p-6 shadow-[0_-12px_40px_-24px_rgba(12,12,12,0.45)] will-change-transform sm:p-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:grid-rows-[auto_minmax(0,1fr)] md:rounded-[2.25rem] md:p-12 lg:p-16 ${theme.card}`}
      >
        {/* Title */}
        <div className="flex items-start justify-between gap-6">
          <div>
            <span className="font-mono text-xs tracking-normal opacity-60 md:text-sm">
              (Step {step.index})
            </span>
            <h3 className="mt-3 font-hero text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[0.95] tracking-[-0.045em] md:mt-4">
              {step.title}
            </h3>
          </div>
          <span
            aria-hidden
            className={`font-hero text-5xl leading-none tracking-[-0.05em] md:hidden ${theme.number}`}
          >
            {step.index}
          </span>
        </div>

        {/* 3D icon */}
        <div className="relative flex min-h-0 items-center justify-center py-4 md:col-start-2 md:row-span-2 md:row-start-1 md:py-0">
          <span
            aria-hidden
            className={`absolute right-0 top-0 hidden font-hero text-[clamp(4rem,8vw,7.5rem)] leading-none tracking-[-0.05em] md:block ${theme.number}`}
          >
            {step.index}
          </span>
          <motion.div
            style={reduce ? undefined : { y: iconY, rotate: iconRotate, scale: iconScale }}
            className="aspect-square h-full max-h-[30rem] max-w-full"
          >
            <Image
              src={step.icon}
              alt=""
              width={800}
              height={800}
              sizes="(min-width: 768px) 36vw, 60vw"
              className="process-float h-full w-full object-contain"
              style={{ animationDelay: `${-i * 0.7}s` }}
            />
          </motion.div>
        </div>

        {/* Copy */}
        <div className="md:col-start-1 md:row-start-2 md:self-end">
          <p className="max-w-xl font-display text-[clamp(1.3rem,2.1vw,1.85rem)] leading-tight">
            {step.headline}
          </p>
          <p className={`mt-3 max-w-lg text-[15px] leading-relaxed md:mt-4 md:text-base ${theme.body}`}>
            {step.body}
          </p>
        </div>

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
