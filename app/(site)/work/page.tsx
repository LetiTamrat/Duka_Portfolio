import type { Metadata } from "next";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { JsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { Testimonials } from "@/components/site/Testimonials";
import { SectionLabel } from "@/components/site/ui";
import { ProjectGrid } from "@/components/work/ProjectGrid";
import { getProjects } from "@/lib/cms/api";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const PAGE = {
  title: "Branding & Web Design Portfolio",
  description:
    "Selected branding, website, and content projects by Duka for businesses like Startup Garage, Dermit, and Ibex Gaming. Strategy-led work built to last.",
  path: "/work",
};

export const metadata: Metadata = pageMetadata(PAGE);

// Replace [X] with real numbers to publish a stat; placeholders are never shown.
const STATS: { value: string; label: string }[] = [
  { value: "[X]+", label: "brands built" },
  { value: "[X]+", label: "websites shipped" },
  { value: "[X]+", label: "years with our clients" },
].filter((stat) => !stat.value.includes("[X]"));

export default async function WorkPage() {
  const projects = await getProjects();

  return (
    <>
      <JsonLd
        graph={[
          webPageSchema("CollectionPage", { name: PAGE.title, description: PAGE.description, path: PAGE.path }),
          breadcrumbSchema([{ name: "Work", path: PAGE.path }]),
        ]}
      />
      <PageHero
        variant="work"
        eyebrow="Selected branding & web design work"
        lines={[
          { text: "A handful of the businesses", mark: "*" },
          { text: "we've helped get", mark: "#" },
          { text: "somewhere real.", mark: "™" },
        ]}
        cta={{ label: "See the projects", href: "#projects" }}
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

          {STATS.length > 0 && (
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
          )}
        </div>
      </section>

      {/* ── Project wall ─────────────────────────────────────── */}
      <section id="projects" className="scroll-mt-20 pb-24 md:pb-36">
        <div className="container-x mb-10 flex items-end justify-between gap-6 md:mb-14">
          <SectionLabel>Projects</SectionLabel>
          <p className="font-mono text-xs text-ink/55">
            ({String(projects.length).padStart(2, "0")})
          </p>
        </div>
        <div className="mx-auto w-full max-w-[90rem] px-4 md:px-8">
          <ProjectGrid projects={projects} />
        </div>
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
