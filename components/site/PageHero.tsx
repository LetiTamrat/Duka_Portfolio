import type { CSSProperties } from "react";

import { AsciiField } from "@/components/ascii/AsciiField";
import type { AsciiVariant } from "@/components/ascii/presets";
import { PillLink } from "@/components/site/ui";
import { DURATION } from "@/lib/motion";

/** Timing for the CSS-only `.hero-enter` animation in globals.css. */
const enter = (delay: number, duration: number, rise?: string) =>
  ({
    "--hero-delay": `${delay}s`,
    "--hero-duration": `${duration}s`,
    "--hero-rise": rise,
  }) as CSSProperties;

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
 * headline, with the call to action centered underneath. The entrance is
 * CSS-only so the headline, usually the page's largest paint, doesn't wait
 * for JavaScript.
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

      <div className="container-x flex flex-1 flex-col items-center justify-center pb-20 pt-32 text-center">
        {/* The eyebrow sits inside the h1 so the page's main heading names what it's about. */}
        <h1 aria-label={`${eyebrow}. ${label}`} className="font-hero">
          <span
            style={enter(0.1, DURATION.slow)}
            className="hero-enter mb-6 block font-mono text-xs tracking-normal text-canvas/70 before:content-['('] after:content-[')'] md:mb-8 md:text-sm"
          >
            {eyebrow}
          </span>

          <span
            className="block leading-[0.98] tracking-[-0.055em]"
            style={{ fontSize: `clamp(2.6rem, ${vw}vw, 6.5rem)` }}
          >
            {lines.map((line, i) => (
              <span key={line.text} aria-hidden className="block overflow-visible">
                <span
                  className="hero-enter inline-block"
                  style={enter(0.2 + i * 0.12, DURATION.slow, "0.45em")}
                >
                  {line.text}
                  {line.mark && <span className="ml-[0.18em] font-normal">{line.mark}</span>}
                </span>
              </span>
            ))}
          </span>
        </h1>

        {sub && (
          <p
            style={enter(0.6, DURATION.base, "12px")}
            className="hero-enter mt-8 font-display text-lg text-canvas/80 md:text-xl"
          >
            {sub}
          </p>
        )}

        <div style={enter(0.75, DURATION.base, "12px")} className="hero-enter mt-10 md:mt-12">
          <PillLink href={cta.href} tone="light">
            {cta.label}
          </PillLink>
        </div>
      </div>
    </section>
  );
}
