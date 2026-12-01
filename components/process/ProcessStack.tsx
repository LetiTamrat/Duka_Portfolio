"use client";

import Image from "next/image";
import { motion, useReducedMotion, useTransform } from "motion/react";
import { useRef } from "react";

import { StackCard, StackCards, useArrive } from "@/components/motion/StackCards";
import { STACK_LAYOUT, STACK_THEMES, type StackTheme } from "@/lib/stack";

export type ProcessStep = {
  index: string;
  title: string;
  headline: string;
  body: string;
  /** Three concrete things that happen in this step. */
  points: readonly string[];
  /** Pre-rendered 3D icon in /public. */
  icon: string;
  theme: StackTheme;
};

/** The How We Work steps as sticky stacking cards with a 3D icon each. */
export function ProcessStack({ steps }: { steps: readonly ProcessStep[] }) {
  return (
    <StackCards total={steps.length}>
      {steps.map((step, i) => (
        <StackCard key={step.index} index={i} theme={step.theme} className={STACK_LAYOUT}>
          <ProcessCardContent step={step} i={i} />
        </StackCard>
      ))}
    </StackCards>
  );
}

function ProcessCardContent({ step, i }: { step: ProcessStep; i: number }) {
  const theme = STACK_THEMES[step.theme];
  const reduce = useReducedMotion();
  const iconRef = useRef<HTMLDivElement>(null);
  const arrive = useArrive(iconRef);
  const iconY = useTransform(arrive, [0, 1], [120, 0]);
  const iconRotate = useTransform(arrive, [0, 1], [i % 2 ? 18 : -18, 0]);
  const iconScale = useTransform(arrive, [0, 1], [0.75, 1]);

  return (
    <>
      {/* Title */}
      <div className="flex items-start justify-between gap-6">
        <div>
          <span className="font-mono text-xs tracking-normal opacity-60 md:text-sm">
            (Step {step.index})
          </span>
          <h3 className="mt-3 max-w-2xl font-hero text-[clamp(2.1rem,4.4vw,4.25rem)] leading-[0.95] tracking-[-0.045em] md:mt-4">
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
      <div
        ref={iconRef}
        className="relative flex min-h-0 items-center justify-center py-4 md:col-start-2 md:row-span-2 md:row-start-1 md:py-0"
      >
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
      <div className="flex flex-col gap-6 md:col-start-1 md:row-start-2 md:justify-between md:gap-8 md:pt-8">
        <div className="short-phone:hidden">
          <p className="font-mono text-xs tracking-normal opacity-60 md:text-sm">(What happens)</p>
          <ul className={`mt-3 max-w-md border-t ${theme.rule}`}>
            {step.points.map((point) => (
              <li
                key={point}
                className={`flex items-baseline gap-3 border-b py-2 text-[14px] leading-snug md:py-3 md:text-[15px] ${theme.rule}`}
              >
                <span aria-hidden className={`font-display ${theme.mark}`}>
                  +
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="max-w-xl font-display text-[clamp(1.3rem,2.1vw,1.85rem)] leading-tight">
            {step.headline}
          </p>
          <p className={`mt-3 max-w-lg text-[15px] leading-relaxed md:mt-4 md:text-base ${theme.body}`}>
            {step.body}
          </p>
        </div>
      </div>
    </>
  );
}
