"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { TextReveal } from "@/components/motion/TextReveal";
import { TESTIMONIALS } from "@/lib/content";
import { DURATION, EASE_OUT_EXPO } from "@/lib/motion";

const PER_SLIDE = 2;

const SLIDES: (typeof TESTIMONIALS)[number][][] = [];
for (let i = 0; i < TESTIMONIALS.length; i += PER_SLIDE) {
  SLIDES.push(TESTIMONIALS.slice(i, i + PER_SLIDE));
}

type TestimonialsProps = {
  /** Optional display headline above the slider. */
  title?: string;
};

export function Testimonials({ title }: TestimonialsProps) {
  const [[index, direction], setState] = useState<[number, number]>([0, 1]);

  const go = (dir: number) =>
    setState(([current]) => [
      (current + dir + SLIDES.length) % SLIDES.length,
      dir,
    ]);

  return (
    <section className="bg-accent text-ink">
      <div className="container-x py-24 md:py-36">
      {title && (
        <TextReveal
          as="h2"
          text={title}
          className="mb-16 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] md:mb-20"
        />
      )}

      <div className="overflow-hidden border-t border-ink/25">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0, x: direction >= 0 ? 80 : -80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction >= 0 ? -80 : 80 }}
            transition={{ duration: DURATION.fast + 0.1, ease: EASE_OUT_EXPO }}
            className="grid gap-12 py-14 md:grid-cols-2 md:gap-0 md:py-20"
          >
            {SLIDES[index].map((t, i) => (
              <figure
                key={t.author}
                className={`flex flex-col justify-between gap-10 ${
                  i === 1
                    ? "border-t border-ink/25 pt-12 md:border-t-0 md:border-l md:pl-14 md:pt-0"
                    : "md:pr-14"
                }`}
              >
                <blockquote className="font-display text-2xl leading-snug md:text-3xl">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="text-sm tracking-wide text-ink/75">
                  {t.author}
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between border-t border-ink/25 pt-6">
        <span className="text-sm tabular-nums text-ink/75">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(SLIDES.length).padStart(2, "0")}
        </span>
        <div className="flex gap-3">
          <button
            type="button"
            aria-label="Previous testimonials"
            onClick={() => go(-1)}
            className="flex h-12 w-12 items-center justify-center border border-ink/40 text-lg transition-[background-color,border-color,color] duration-300 hover:border-ink hover:bg-ink hover:text-accent"
          >
            &larr;
          </button>
          <button
            type="button"
            aria-label="Next testimonials"
            onClick={() => go(1)}
            className="flex h-12 w-12 items-center justify-center border border-ink/40 text-lg transition-[background-color,border-color,color] duration-300 hover:border-ink hover:bg-ink hover:text-accent"
          >
            &rarr;
          </button>
        </div>
      </div>
      </div>
    </section>
  );
}
