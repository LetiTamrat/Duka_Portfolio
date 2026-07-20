import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";

export const metadata: Metadata = {
  title: "How We Work",
  description:
    "Every project is different. The goal stays the same. Eight steps from a first conversation to a system you can run your business on.",
};

const STEPS = [
  {
    index: "01",
    title: "Discovery",
    headline: "We start with the right questions.",
    body: "We start by learning your business: goals, customers, challenges, and what you've already tried. Every brief is built around the business you actually run.",
  },
  {
    index: "02",
    title: "Strategy & Research",
    headline: "Ideas are easy. Insight is earned.",
    body: "We study your market, competitors, and audience to find where you can stand out. Every decision after this gets easier, because the foundation is set here.",
  },
  {
    index: "03",
    title: "Direction",
    headline: "Strategy points the way. Direction gives it shape.",
    body: "Strategy becomes shape: color and tone for a brand, structure and flow for a website, voice and rhythm for content. One question guides it all: what does this need to do for your customer?",
  },
  {
    index: "04",
    title: "Building Multiple Directions",
    headline: "We build options, every time.",
    body: "You get several directions to choose from, each with clear reasoning: why it works and what it says about your business. Choosing a direction means choosing a strategy.",
  },
  {
    index: "05",
    title: "Feedback",
    headline: "Your read on it matters more than ours.",
    body: "You know your business; we bring the craft. Your feedback shapes the work until it feels right.",
  },
  {
    index: "06",
    title: "Finalizing the System",
    headline: "One direction. Every detail.",
    body: "The chosen direction becomes a complete system: identity, guidelines, website, or content plan, polished and ready to use.",
  },
  {
    index: "07",
    title: "Delivery",
    headline: "Everything you need, handed over completely.",
    body: "Files, assets, guidelines, credentials: everything, organized and handed over. It's yours, all of it.",
  },
  {
    index: "08",
    title: "Ongoing Support",
    headline: "Launch is a milestone in a longer story.",
    body: "Brands keep evolving after launch. We stay close for the fixes, refreshes, and whatever comes next.",
  },
] as const;

export default function HowWeWorkPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="container-x flex min-h-[70svh] flex-col items-center justify-center py-24 text-center md:py-36">
        <TextReveal
          as="h1"
          text="Every project is different. The goal stays the same."
          className="mx-auto max-w-4xl text-[clamp(2.5rem,6vw,5rem)]"
        />

        <Reveal delay={0.25} className="mt-10">
          <p className="mx-auto max-w-2xl text-center text-lg leading-relaxed text-ink/70">
            A brand, a website, or a content system. The goal is the same:
            your business, moving forward. Here&rsquo;s how we get from first
            conversation to finished work.
          </p>
        </Reveal>

        <Reveal delay={0.4} className="mt-10">
          <Link
            href="/work"
            className="border border-ink px-8 py-4 text-sm text-ink transition-[background-color,color] duration-500 ease-out-expo hover:bg-ink hover:text-canvas"
          >
            See our work.
          </Link>
        </Reveal>
      </section>

      {/* ── The process ──────────────────────────────────────── */}
      <section className="container-x border-t border-ink/15 py-24 md:py-36">
        <div className="flex flex-col gap-24 md:gap-36">
          {STEPS.map((step, i) => (
            <Reveal key={step.index} y={36}>
              <article
                className={`grid max-w-3xl gap-5 ${
                  i % 2 === 1 ? "md:ml-auto" : ""
                }`}
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-display text-5xl italic text-accent md:text-6xl">
                    {step.index}
                  </span>
                  <p className="text-xs uppercase tracking-[0.2em] text-ink/60">
                    {step.title}
                  </p>
                </div>
                <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)]">
                  {step.headline}
                </h2>
                <p className="text-base leading-relaxed text-ink/70 md:text-lg">
                  {step.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Why work with us ─────────────────────────────────── */}
      <section className="bg-ink text-canvas">
        <div className="container-x grid gap-12 py-24 md:grid-cols-12 md:py-40">
          <TextReveal
            as="h2"
            text="Built around your business."
            className="text-[clamp(2.25rem,5vw,4rem)] md:col-span-5"
          />
          <Reveal delay={0.2} className="md:col-span-6 md:col-start-7">
            <p className="text-lg leading-relaxed text-canvas/75 md:text-xl">
              We start with strategy, so every decision has a reason. We work
              across brand, web, and content, whatever your business needs.
              And we stay on after launch, because{" "}
              <em className="text-accent">
                real growth continues well beyond it.
              </em>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Closing CTA ──────────────────────────────────────── */}
      <CtaSection headline="Ready to start? Tell us about your project." />
    </>
  );
}
