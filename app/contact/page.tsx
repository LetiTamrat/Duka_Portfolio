import type { Metadata } from "next";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Every project starts with a conversation. This is where you start it.",
};

// TODO: real profile URLs pending from Duka — copy doc lists these as
// "[Telegram icon link] [Instagram icon link]" placeholders.
const SOCIALS = [
  { label: "Telegram", href: "#" },
  { label: "Instagram", href: "#" },
] as const;

export default function ContactPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="container-x flex min-h-[70svh] flex-col items-center justify-center py-24 text-center md:py-36">
        <TextReveal
          as="h1"
          text="Every project starts with a conversation. This is where you start it."
          className="mx-auto max-w-4xl text-[clamp(2.5rem,5.5vw,4.5rem)]"
        />

        <Reveal delay={0.25} className="mt-10">
          <div className="mx-auto flex max-w-2xl flex-col gap-6 text-center text-lg leading-relaxed text-ink/70">
            <p>
              Maybe it&rsquo;s a brand that needs a foundation strong enough to
              build years on. Maybe it&rsquo;s a website that needs to carry
              real weight. Maybe it&rsquo;s a content system built to compound.
            </p>
            <p className="font-display text-xl text-ink">
              Tell us what you&rsquo;re building. We&rsquo;ll help you win it.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.4} className="mt-12">
          <a
            href="#form"
            className="border border-ink bg-ink px-8 py-4 text-sm text-canvas transition-[background-color,border-color,color] duration-500 ease-out-expo hover:border-accent hover:bg-accent hover:text-ink"
          >
            Let&rsquo;s talk.
          </a>
        </Reveal>
      </section>

      {/* ── Contact details ──────────────────────────────────── */}
      <section className="container-x border-t border-ink/15 py-24 md:py-36">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <TextReveal
              as="h2"
              text="Direct access, every time."
              className="text-[clamp(1.9rem,3.5vw,2.75rem)]"
            />
            <Reveal delay={0.15} className="mt-6">
              <p className="text-base leading-relaxed text-ink/70">
                Call, message, or email us directly. You&rsquo;ll always reach
                the people actually doing the work.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <Reveal delay={0.1}>
              <ul className="flex flex-col">
                <li className="border-t border-ink/15 py-6">
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-ink/60">
                    Phone
                  </p>
                  <div className="flex flex-col gap-2">
                    <a
                      href="tel:+251905093496"
                      className="font-display text-2xl transition-colors duration-300 hover:text-accent md:text-3xl"
                    >
                      +251 905 093 496
                    </a>
                    <a
                      href="tel:+251943195220"
                      className="font-display text-2xl transition-colors duration-300 hover:text-accent md:text-3xl"
                    >
                      +251 943 195 220
                    </a>
                  </div>
                </li>

                <li className="border-t border-ink/15 py-6">
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-ink/60">
                    Email
                  </p>
                  <a
                    href="mailto:duka.creativess@gmail.com"
                    className="font-display break-all text-2xl transition-colors duration-300 hover:text-accent md:text-3xl"
                  >
                    duka.creativess@gmail.com
                  </a>
                </li>

                <li className="border-t border-b border-ink/15 py-6">
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-ink/60">
                    Social
                  </p>
                  <div className="flex flex-wrap gap-8">
                    {SOCIALS.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-slide font-display text-2xl transition-colors duration-300 hover:text-accent md:text-3xl"
                      >
                        {social.label} &#8599;
                      </a>
                    ))}
                  </div>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Closing ──────────────────────────────────────────── */}
      <CtaSection headline="Send us a message." />
    </>
  );
}
