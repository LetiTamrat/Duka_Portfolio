"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { TextReveal } from "@/components/motion/TextReveal";
import { Arrow, SectionLabel } from "@/components/site/ui";
import { TESTIMONIALS } from "@/lib/content";
import { DURATION, EASE_OUT_EXPO } from "@/lib/motion";

type TestimonialsProps = {
  /** Optional headline above the slider. */
  title?: string;
};

/** One quote at a time, set large, with a counter and arrow controls. */
export function Testimonials({ title }: TestimonialsProps) {
  const [[index, direction], setState] = useState<[number, number]>([0, 1]);
  const total = TESTIMONIALS.length;
  const t = TESTIMONIALS[index];

  const go = (dir: number) => setState(([current]) => [(current + dir + total) % total, dir]);

  return (
    <section data-theme="dark" className="bg-ink text-canvas">
      <div className="container-x studio-grid py-24 md:py-36">
        <div className="text-canvas">
          <SectionLabel>Testimonials</SectionLabel>
        </div>

        <div>
          {title && (
            <TextReveal
              as="h2"
              text={title}
              className="mb-14 max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)] md:mb-20"
            />
          )}

          <div className="min-h-[14rem] border-t border-canvas/20 pt-10 md:min-h-[17rem] md:pt-14">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={index}
                initial={{ opacity: 0, x: direction >= 0 ? 60 : -60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction >= 0 ? -60 : 60 }}
                transition={{ duration: DURATION.fast + 0.1, ease: EASE_OUT_EXPO }}
              >
                <blockquote className="max-w-4xl font-hero text-[clamp(1.9rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.04em]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 font-mono text-sm text-canvas/60">({t.author})</figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-canvas/20 pt-6">
            <span className="font-mono text-sm tabular-nums text-canvas/60">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <div className="flex gap-3">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => go(-1)}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-canvas/40 transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-ink"
              >
                <Arrow className="rotate-180" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => go(1)}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-canvas/40 transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-ink"
              >
                <Arrow />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
