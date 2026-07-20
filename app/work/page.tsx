import type { Metadata } from "next";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { Testimonials } from "@/components/site/Testimonials";

export const metadata: Metadata = {
  title: "Work",
  description:
    "A handful of the businesses we've helped get somewhere real. Strategy, identity, content, and websites built to last.",
};

// [Project Name] placeholders — real case-study names pending from Duka.
const PROJECTS = [
  {
    index: "01",
    name: "[Project Name]",
    type: "Strategy & brand identity",
    client: "Startup Garage",
    outcome:
      "A brand confident enough to walk into any investor meeting without an explainer slide.",
  },
  {
    index: "02",
    name: "[Project Name]",
    type: "Website development",
    client: "Dermit",
    outcome: "A site that finally loads as fast as the business moves.",
  },
  {
    index: "03",
    name: "[Project Name]",
    type: "Content creation & social media",
    client: "Chewata Awaqi",
    outcome: "A feed people actually stopped scrolling for.",
  },
  {
    index: "04",
    name: "[Project Name]",
    type: "Ongoing brand support",
    client: "Invo Cash",
    outcome:
      "A brand that keeps evolving without ever losing the thread it started with.",
  },
  {
    index: "05",
    name: "[Project Name]",
    type: "Brand guidelines & systems",
    client: "Mukecha Studios",
    outcome:
      "One set of rules, followed the same way by every designer who touches the brand.",
  },
  {
    index: "06",
    name: "[Project Name]",
    type: "Brand identity & website",
    client: "Ibex Gaming",
    outcome:
      "A look and a site sharp enough to hold their own against studios twice their size.",
  },
] as const;

const STATS = [
  { value: "[X]+", label: "brands built" },
  { value: "[X]+", label: "websites shipped" },
  { value: "[X]+", label: "years with our clients" },
] as const;

export default function WorkPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="container-x flex min-h-[70svh] flex-col items-center justify-center py-24 text-center md:py-36">
        <TextReveal
          as="h1"
          text="A handful of the businesses we've helped get somewhere real."
          className="mx-auto max-w-4xl text-[clamp(2.5rem,5.5vw,4.5rem)]"
        />
        <Reveal delay={0.25} className="mt-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-lg leading-relaxed text-ink/70">
              A brand that needed a spine. A website that stopped pulling its
              weight. Different asks, same first move: understand the
              business, then build to last.
            </p>
            <p className="mt-6 font-display text-xl">
              That shows up on every page here.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.4} className="mt-16 w-full md:mt-20">
          <div className="mx-auto grid max-w-4xl gap-10 border-t border-ink/15 pt-12 text-center sm:grid-cols-3">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-none">
                  {stat.value}
                </p>
                <p className="mx-auto mt-3 max-w-[16rem] text-sm leading-relaxed text-ink/65">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── Selected work ────────────────────────────────────── */}
      <section className="container-x py-24 md:py-36">
        <div className="mb-14 md:mb-20">
          <p className="text-xs uppercase tracking-[0.2em] text-ink/60">
            Selected Work
          </p>
        </div>

        <div className="border-b border-ink/15">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.index} delay={i * 0.04} y={24}>
              <article className="group grid items-baseline gap-x-8 gap-y-3 border-t border-ink/15 py-10 transition-colors duration-500 hover:bg-white/60 md:grid-cols-[3.5rem_1.2fr_1fr_1.2fr] md:py-14">
                <span className="text-sm text-ink/50 transition-colors duration-300 group-hover:text-accent">
                  {project.index}
                </span>
                <h2 className="text-3xl transition-transform duration-500 ease-out-expo group-hover:translate-x-2 md:text-4xl">
                  {project.name}
                </h2>
                <p className="text-sm leading-relaxed text-ink/65">
                  {project.type}
                  <br />
                  <span className="text-ink">for {project.client}</span>
                </p>
                <p className="text-sm leading-relaxed text-ink/65 md:text-base">
                  {project.outcome}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Ongoing support interlude ────────────────────────── */}
      <section className="bg-ink text-canvas">
        <div className="container-x py-24 md:py-36">
          <Reveal>
            <p className="font-display max-w-4xl text-[clamp(1.75rem,4vw,3.25rem)] leading-snug">
              &ldquo;Finishing is just the beginning. Every project above kept
              moving after it shipped: new templates, new content, small
              fixes, steady check-ins. Brands keep evolving.{" "}
              <em className="text-accent">So do we.</em>&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────── */}
      <Testimonials />

      {/* ── Closing CTA ──────────────────────────────────────── */}
      <CtaSection headline="Want results like these? Get in touch." />
    </>
  );
}
