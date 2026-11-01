import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { LogoGrid } from "@/components/site/LogoGrid";
import { PageHero } from "@/components/site/PageHero";
import { Testimonials } from "@/components/site/Testimonials";
import { Arrow, PillLink, SectionLabel, Stripes, Tag } from "@/components/site/ui";

const CAPABILITIES = [
  {
    name: "Strategy & brand identity",
    blurb: "Clarity first: who you are, what you stand for, how you show up.",
    tags: ["Positioning", "Naming", "Visual identity"],
    href: "/services#strategy-brand-identity",
  },
  {
    name: "Brand guidelines & systems",
    blurb: "Clear rules that keep your brand consistent everywhere.",
    tags: ["Guidelines", "Design systems", "Templates"],
    href: "/services#brand-guidelines-systems",
  },
  {
    name: "Content creation & social media",
    blurb: "Visuals and stories built to earn attention, then keep it.",
    tags: ["Social strategy", "Copywriting", "Campaigns"],
    href: "/services#content-creation-social-media",
  },
  {
    name: "Website development",
    blurb: "Sites that load fast, read clean, and turn visitors into customers.",
    tags: ["UX/UI", "Development", "E-commerce"],
    href: "/services#website-development",
  },
  {
    name: "Ongoing brand support",
    blurb: "We stay on after launch to keep your brand sharp.",
    tags: ["Audits", "Refreshes", "Consulting"],
    href: "/services#ongoing-brand-support",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <PageHero
        variant="home"
        tall
        eyebrow="Duka Creative Studio"
        lines={[
          { text: "We're different,", mark: "*" },
          { text: "you should be too.", mark: "™" },
        ]}
        sub="Strategy-led. Built to last."
        cta={{ label: "Let's talk", href: "/contact" }}
      />

      {/* ── Capability overview ──────────────────────────────── */}
      <section className="container-x studio-grid py-24 md:py-36">
        <SectionLabel>Services</SectionLabel>

        <div>
          <TextReveal
            as="h2"
            text="Five disciplines. One point of view."
            className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
          />
          <Reveal delay={0.15} className="mt-6">
            <p className="max-w-2xl text-lg leading-relaxed text-ink/65">
              Brand, website, or content: every project starts from the same
              place, strategy.
            </p>
          </Reveal>

          <ul className="mt-16 md:mt-24">
            {CAPABILITIES.map((cap, i) => (
              <li key={cap.href}>
                <Reveal delay={i * 0.05} y={16}>
                  <Link
                    href={cap.href}
                    className="group flex flex-col gap-3 border-b border-ink py-6 md:py-7"
                  >
                    <div className="flex items-center gap-x-6 gap-y-3 max-md:flex-wrap">
                      <h3 className="text-2xl transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5 md:text-[1.9rem]">
                        {cap.name}
                      </h3>
                      <div className="flex flex-wrap gap-2 md:gap-3">
                        {cap.tags.map((tag) => (
                          <Tag key={tag}>{tag}</Tag>
                        ))}
                      </div>
                      <Arrow className="ml-auto shrink-0 text-base transition-[transform,color] duration-500 ease-out-expo group-hover:translate-x-1 group-hover:text-accent max-md:hidden" />
                    </div>
                    <p className="max-w-xl text-[15px] leading-relaxed text-ink/60">{cap.blurb}</p>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Stripes />

      {/* ── Why Duka ─────────────────────────────────────────── */}
      <section data-theme="dark" className="mt-24 bg-ink text-canvas md:mt-36">
        <div className="container-x studio-grid py-24 md:py-36">
          <div>
            <PillLink href="/how-we-work" tone="light">
              How we work
            </PillLink>
          </div>
          <div>
            <TextReveal
              as="h2"
              text="Different is the method."
              className="text-[clamp(2rem,3.4vw,2.75rem)]"
            />
            <Reveal delay={0.15} className="mt-8">
              <p className="max-w-2xl text-lg leading-relaxed text-canvas/70">
                What matters is what your brand identity, website, or content
                system does for your business. We build for results that last:
                strategy first, systems that grow with you, and a team that
                stays involved after launch.{" "}
                <em className="text-accent">Different is the whole point.</em>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Client logos ─────────────────────────────────────── */}
      <section className="container-x studio-grid py-24 md:py-36">
        <SectionLabel>Clients</SectionLabel>
        <div>
          <TextReveal
            as="h2"
            text="We love our clients."
            className="text-[clamp(2rem,3.4vw,2.75rem)]"
          />
          <Reveal delay={0.15} className="mt-14 md:mt-20">
            <LogoGrid />
          </Reveal>
        </div>
      </section>

      <Testimonials title="Clients say it better than we do." />

      <CtaSection headline="Let's help you achieve your goal." />
    </>
  );
}
