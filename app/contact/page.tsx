import type { Metadata } from "next";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { PageHero } from "@/components/site/PageHero";
import { ArrowUpRight, SectionLabel, Stripes } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Every project starts with a conversation. This is where you start it.",
};

// TODO: real profile URLs pending from Duka — copy doc lists these as
// "[Telegram icon link] [Instagram icon link]" placeholders.
const SOCIALS = [
  { label: "Telegram", href: "#" },
  { label: "Instagram", href: "#" },
] as const;

const ROW = "grid gap-3 border-b border-ink py-7 md:grid-cols-[10rem_1fr] md:gap-8 md:py-9";
const ROW_LABEL = "font-mono text-xs uppercase text-ink/55 md:pt-3";
const BIG_LINK =
  "font-hero text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight tracking-[-0.04em] transition-colors duration-300 hover:text-accent";

export default function ContactPage() {
  return (
    <>
      <PageHero
        variant="contact"
        eyebrow="Contact"
        lines={[
          { text: "Every project starts", mark: "*" },
          { text: "with a conversation.", mark: "#" },
          { text: "This is where you start it.", mark: "™" },
        ]}
        cta={{ label: "Let's talk", href: "#form" }}
      />

      {/* ── Intro ────────────────────────────────────────────── */}
      <section className="container-x studio-grid py-24 md:py-36">
        <SectionLabel>Say hello</SectionLabel>
        <div>
          <TextReveal
            as="h2"
            text="Maybe it's a brand that needs a foundation strong enough to build years on. Maybe it's a website that needs to carry real weight. Maybe it's a content system built to compound."
            stagger={0.03}
            className="max-w-3xl text-[clamp(1.75rem,3vw,2.5rem)]"
          />
          <Reveal delay={0.15} className="mt-8">
            <p className="text-lg text-ink/65">
              Tell us what you&rsquo;re building. We&rsquo;ll help you win it.
            </p>
          </Reveal>
        </div>
      </section>

      <Stripes />

      {/* ── Contact details ──────────────────────────────────── */}
      <section className="container-x studio-grid py-24 md:py-36">
        <div>
          <SectionLabel>Direct access</SectionLabel>
          <Reveal delay={0.1} className="mt-6 lg:sticky lg:top-40">
            <p className="max-w-[16rem] text-[15px] leading-relaxed text-ink/60">
              Call, message, or email us directly. You&rsquo;ll always reach the
              people actually doing the work.
            </p>
          </Reveal>
        </div>

        <div>
          <TextReveal
            as="h2"
            text="Direct access, every time."
            className="mb-12 text-[clamp(2rem,3.4vw,2.75rem)]"
          />
          <Reveal delay={0.1}>
            <ul className="border-t border-ink">
              <li className={ROW}>
                <p className={ROW_LABEL}>Phone</p>
                <div className="flex flex-col gap-1">
                  <a href="tel:+251905093496" className={BIG_LINK}>
                    +251 905 093 496
                  </a>
                  <a href="tel:+251943195220" className={BIG_LINK}>
                    +251 943 195 220
                  </a>
                </div>
              </li>
              <li className={ROW}>
                <p className={ROW_LABEL}>Email</p>
                <a href="mailto:duka.creativess@gmail.com" className={`${BIG_LINK} break-all`}>
                  duka.creativess@gmail.com
                </a>
              </li>
              <li className={ROW}>
                <p className={ROW_LABEL}>Social</p>
                <div className="flex flex-wrap gap-x-10 gap-y-2">
                  {SOCIALS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${BIG_LINK} inline-flex items-center gap-2`}
                    >
                      {social.label}
                      <ArrowUpRight className="text-[0.6em]" />
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaSection headline="Send us a message." />
    </>
  );
}
