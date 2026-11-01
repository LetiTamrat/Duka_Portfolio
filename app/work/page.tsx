import type { Metadata } from "next";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { PageHero } from "@/components/site/PageHero";
import { Testimonials } from "@/components/site/Testimonials";
import { Arrow, SectionLabel, Stripes, Tag } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Work",
  description:
    "A handful of the businesses we've helped get somewhere real. Strategy, identity, content, and websites built to last.",
};

// [Project Name] placeholders — real case-study names pending from Duka.
const PROJECTS = [
  {
    name: "[Project Name]",
    type: "Strategy & brand identity",
    client: "Startup Garage",
    outcome: "A brand confident enough to walk into any investor meeting without an explainer slide.",
  },
  {
    name: "[Project Name]",
    type: "Website development",
    client: "Dermit",
    outcome: "A site that finally loads as fast as the business moves.",
  },
  {
    name: "[Project Name]",
    type: "Content creation & social media",
    client: "Chewata Awaqi",
    outcome: "A feed people actually stopped scrolling for.",
  },
  {
    name: "[Project Name]",
    type: "Ongoing brand support",
    client: "Invo Cash",
    outcome: "A brand that keeps evolving without ever losing the thread it started with.",
  },
  {
    name: "[Project Name]",
    type: "Brand guidelines & systems",
    client: "Mukecha Studios",
    outcome: "One set of rules, followed the same way by every designer who touches the brand.",
  },
  {
    name: "[Project Name]",
    type: "Brand identity & website",
    client: "Ibex Gaming",
    outcome: "A look and a site sharp enough to hold their own against studios twice their size.",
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
      <PageHero
        variant="work"
        eyebrow="Selected work"
        lines={[
          { text: "A handful of the businesses", mark: "*" },
          { text: "we've helped get", mark: "#" },
          { text: "somewhere real.", mark: "™" },
        ]}
        cta={{ label: "Start a project", href: "#form" }}
      />

      {/* ── Intro + stats ────────────────────────────────────── */}
      <section className="container-x studio-grid py-24 md:py-36">
        <SectionLabel>Our work</SectionLabel>
        <div>
          <TextReveal
            as="h2"
            text="A brand that needed a spine. A website that stopped pulling its weight. Different asks, same first move: understand the business, then build to last."
            className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
          />
          <Reveal delay={0.15} className="mt-6">
            <p className="text-lg text-ink/65">That shows up on every page here.</p>
          </Reveal>

          <Reveal delay={0.2} className="mt-16 md:mt-20">
            <dl className="grid gap-10 border-t border-ink pt-10 sm:grid-cols-3">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-hero text-[clamp(2.75rem,5vw,4.5rem)] leading-none tracking-[-0.05em]">
                    {stat.value}
                  </dd>
                  <dd className="mt-3 font-mono text-xs uppercase text-ink/55">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <Stripes />

      {/* ── Selected work ────────────────────────────────────── */}
      <section className="container-x studio-grid py-24 md:py-36">
        <SectionLabel>Projects</SectionLabel>
        <ul className="border-t border-ink">
          {PROJECTS.map((project, i) => (
            <li key={project.client} className="border-b border-ink">
              <Reveal delay={i * 0.04} y={16}>
                <article className="group py-7 md:py-9">
                  <div className="flex items-center gap-x-6 gap-y-3 max-md:flex-wrap">
                    <h3 className="text-2xl transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5 md:text-[1.9rem]">
                      {project.name}
                    </h3>
                    <div className="flex flex-wrap gap-2 md:gap-3">
                      <Tag>{project.type}</Tag>
                      <Tag tone="accent">{project.client}</Tag>
                    </div>
                    <Arrow className="ml-auto shrink-0 text-base transition-[transform,color] duration-500 ease-out-expo group-hover:translate-x-1 group-hover:text-accent max-md:hidden" />
                  </div>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/60">{project.outcome}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Ongoing support interlude ────────────────────────── */}
      <section className="bg-accent text-ink">
        <div className="container-x studio-grid py-24 md:py-36">
          <p className="font-mono text-sm">(After launch)</p>
          <Reveal>
            <p className="max-w-4xl font-hero text-[clamp(1.9rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.04em]">
              &ldquo;Finishing is just the beginning. Every project above kept
              moving after it shipped: new templates, new content, small
              fixes, steady check-ins. Brands keep evolving. So do we.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      <Testimonials />

      <CtaSection headline="Want results like these? Get in touch." />
    </>
  );
}
