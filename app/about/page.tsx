import type { Metadata } from "next";
import Image from "next/image";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { PageHero } from "@/components/site/PageHero";
import { SectionLabel, Stripes } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "We're here to help you win for years. Duka is a strategy-led branding and digital agency.",
};

const TEAM = [
  { name: "Leti Tamrat", role: "Creative Director", src: "/team/LETI.png" },
  { name: "Thomas Tolossa", role: "Operations Manager", src: "/team/THOMAS.png" },
  { name: "Tsion Birhanu", role: "Senior Product Designer", src: "/team/TSION.png" },
  { name: "Dagmawit Negash", role: "Lead Developer", src: "/team/DAGMAWIT.png" },
  { name: "Sofoniyas Daniel", role: "Senior Graphics Designer", src: "/team/SOFONIAS.png" },
  { name: "Arsema Fikreyohanes", role: "Digital Marketer", src: "/team/ARSEMA.png" },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        variant="about"
        eyebrow="About us"
        lines={[
          { text: "We're here to help", mark: "*" },
          { text: "you win for years.", mark: "#" },
        ]}
        cta={{ label: "Meet the team", href: "#team" }}
      />

      {/* ── Why we're here ───────────────────────────────────── */}
      <section className="container-x studio-grid py-24 md:py-36">
        <SectionLabel>Why we&rsquo;re here</SectionLabel>
        <div>
          <TextReveal
            as="h2"
            text="Every business comes to us with a goal: something they've built, believe in, and want to grow."
            className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
          />
          <Reveal delay={0.15} className="mt-8">
            <p className="text-lg text-ink/65">
              Our job is to get them <em className="text-ink">there.</em>
            </p>
          </Reveal>
        </div>
      </section>

      <Stripes />

      {/* ── Our team ─────────────────────────────────────────── */}
      <section id="team" className="container-x studio-grid scroll-mt-24 py-24 md:py-36">
        <SectionLabel>Our team</SectionLabel>
        <div>
          <TextReveal
            as="h2"
            text="Our team."
            className="text-[clamp(2rem,3.4vw,2.75rem)]"
          />
          <Reveal delay={0.15} className="mt-6">
            <p className="max-w-2xl text-lg leading-relaxed text-ink/65">
              We are a passionate team of creative thinkers, problem solvers,
              and expert brand builders.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-20 md:grid-cols-3 md:gap-x-6 md:gap-y-14">
            {TEAM.map((member, i) => (
              <Reveal key={member.name} delay={(i % 3) * 0.08}>
                <article className="group">
                  <div className="relative mb-4 aspect-[4/5] overflow-hidden bg-ink/5">
                    <Image
                      src={member.src}
                      alt={member.name}
                      fill
                      sizes="(min-width: 768px) 25vw, 50vw"
                      className="object-cover grayscale transition-[filter,transform] duration-700 ease-out-expo group-hover:scale-[1.03] group-hover:grayscale-0"
                    />
                  </div>
                  <h3 className="text-lg md:text-xl">{member.name}</h3>
                  <p className="mt-1 font-mono text-xs uppercase text-ink/55">{member.role}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection headline="Let's build something together." />
    </>
  );
}
