"use client";

import { useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Arrow, GridGutter } from "@/components/site/ui";
import { TESTIMONIALS } from "@/lib/content";

type TestimonialsProps = {
  /** Optional headline above the cards. */
  title?: string;
};

const ARROW_BUTTON =
  "flex h-12 w-12 items-center justify-center rounded-full border border-ink/40 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-canvas disabled:pointer-events-none disabled:opacity-30";

/**
 * Client quotes as cards, three side by side on desktop and one at a time on
 * phones. The row scrolls sideways (swipe, trackpad, or the arrow buttons)
 * and snaps to each card.
 */
export function Testimonials({ title }: TestimonialsProps) {
  const track = useRef<HTMLUListElement>(null);
  const [range, setRange] = useState({ first: 1, last: Math.min(3, TESTIMONIALS.length) });
  const total = TESTIMONIALS.length;

  // Which cards are in view, for the counter and the arrows' disabled state.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const cards = [...el.children] as HTMLElement[];
      const box = el.getBoundingClientRect();
      const visible = cards
        .map((card, i) => ({ i, r: card.getBoundingClientRect() }))
        .filter(({ r }) => r.left >= box.left - 4 && r.right <= box.right + 4)
        .map(({ i }) => i + 1);
      if (visible.length) setRange({ first: visible[0], last: visible[visible.length - 1] });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  /** Scroll by one screenful of cards. */
  const page = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="bg-mist text-ink">
      <div className="container-x py-24 md:py-36">
        {title && (
          <div className="studio-grid mb-14 md:mb-20">
            <GridGutter />
            <TextReveal as="h2" text={title} className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]" />
          </div>
        )}

        <Reveal delay={0.1}>
          <ul
            ref={track}
            aria-label="Client testimonials"
            className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pb-2 [scrollbar-width:none] md:gap-6 [&::-webkit-scrollbar]:hidden"
          >
            {TESTIMONIALS.map((t, i) => (
              <li
                key={t.author}
                className="flex w-[85%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-3rem)/3)]"
              >
                <figure className="flex w-full flex-col justify-between gap-10 bg-paper p-7 md:min-h-[19rem] md:p-9">
                  <div>
                    <span aria-hidden className="block font-hero text-5xl leading-none text-accent">
                      &ldquo;
                    </span>
                    <blockquote className="mt-3 font-hero text-[clamp(1.4rem,2vw,1.85rem)] leading-[1.12] tracking-[-0.03em]">
                      {t.quote}
                    </blockquote>
                  </div>
                  <figcaption className="flex items-center justify-between border-t border-ink/15 pt-4 font-mono text-xs text-ink/60 md:text-sm">
                    <span>{t.author}</span>
                    <span aria-hidden>{pad(i + 1)}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-10 flex items-center justify-between border-t border-ink/20 pt-6">
          <span className="font-mono text-sm tabular-nums text-ink/60" aria-live="polite">
            {range.first === range.last ? pad(range.first) : `${pad(range.first)}–${pad(range.last)}`} / {pad(total)}
          </span>
          <div className="flex gap-3">
            <button
              type="button"
              aria-label="Previous testimonials"
              onClick={() => page(-1)}
              disabled={range.first <= 1}
              className={ARROW_BUTTON}
            >
              <Arrow className="rotate-180" />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              onClick={() => page(1)}
              disabled={range.last >= total}
              className={ARROW_BUTTON}
            >
              <Arrow />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
