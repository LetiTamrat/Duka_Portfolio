import type { Metadata } from "next";
import Image from "next/image";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";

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
      {/* ── Hero — Why we're here ────────────────────────────── */}
      <section className="container-x flex min-h-[70svh] flex-col items-center justify-center py-24 text-center md:py-36">
        <TextReveal
          as="h1"
          text="We're here to help you win for years."
          className="mx-auto max-w-4xl text-[clamp(2.5rem,6vw,5rem)]"
        />

        <Reveal delay={0.3} className="mt-12 md:mt-16">
          <div className="mx-auto flex max-w-2xl flex-col gap-7 text-lg leading-relaxed text-ink/75">
            <p>
              Every business comes to us with a goal: something they&rsquo;ve
              built, believe in, and want to grow.
            </p>
            <p className="font-display text-2xl text-ink">
              Our job is to get them there.
            </p>
          </div>
        </Reveal>
      </section>

      {/* ── Our team ─────────────────────────────────────────── */}
      <section className="container-x border-t border-ink/15 py-24 md:py-36">
        <div className="mb-16 grid gap-6 md:mb-24 md:grid-cols-12">
          <TextReveal
            as="h2"
            text="Our team."
            className="text-[clamp(2rem,4.5vw,3.5rem)] md:col-span-4"
          />
          <Reveal delay={0.15} className="md:col-span-5 md:col-start-7 md:self-end">
            <p className="text-lg leading-relaxed text-ink/70">
              We are a passionate team of creative thinkers, problem solvers,
              and expert brand builders.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 md:gap-8">
          {TEAM.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.08} className={i % 3 === 1 ? "md:mt-12" : ""}>
              <article className="group">
                <div className="relative mb-4 aspect-[3/4] overflow-hidden border border-ink/15 bg-ink/5">
                  <Image
                    src={member.src}
                    alt={member.name}
                    fill
                    sizes="(min-width: 768px) 30vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/70 to-transparent"
                  />
                  <h3
                    aria-label={member.name}
                    className="absolute bottom-4 left-4 right-4 font-display text-2xl leading-[1.05] text-canvas transition-colors duration-300 group-hover:text-accent md:bottom-5 md:left-5 md:text-4xl"
                  >
                    <span aria-hidden>{member.name.split(" ")[0]}</span>
                    <br aria-hidden />
                    <span aria-hidden>
                      {member.name.split(" ").slice(1).join(" ")}
                    </span>
                  </h3>
                </div>
                <p className="text-sm text-ink/65">{member.role}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Closing CTA ──────────────────────────────────────── */}
      <CtaSection headline="Let's build something together." />
    </>
  );
}
