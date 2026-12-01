import type { Metadata } from "next";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { JsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { Testimonials } from "@/components/site/Testimonials";
import { GridGutter } from "@/components/site/ui";
import { ProjectGrid } from "@/components/work/ProjectGrid";
import { getProjects } from "@/lib/cms/api";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const PAGE = {
  title: "Client Results & Case Studies",
  description:
    "See how Duka helps businesses across coffee, agribusiness, healthcare, consulting, and entertainment modernize digitally, sharpen market presence, and grow.",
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
        lines={[
          { text: "Real businesses.", mark: "*" },
          { text: "Practical solutions.", mark: "#" },
          { text: "Measurable forward momentum.", mark: "™" },
        ]}
        sub="See how we've partnered with companies across industries to modernize their digital platforms, sharpen how they compete, and strengthen customer engagement."
        cta={{ label: "Explore Projects", href: "#projects" }}
      />

      {/* ── Intro + stats ────────────────────────────────────── */}
      <section className="container-x studio-grid py-24 md:py-36">
        <GridGutter />
        <div>
          <TextReveal
            as="h2"
            text="A fast-growing agribusiness needing a discoverable digital storefront. A specialty coffee producer preparing to stand out on retail shelves. A healthcare venture getting investor-ready."
            className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
          />
          <Reveal delay={0.15} className="mt-6">
            <p className="max-w-2xl text-lg leading-relaxed text-ink/65">
              Different industries, different objectives, same starting move: understand the business
              deeply, then build solutions designed to last.
            </p>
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
        <div className="container-x mb-10 flex items-end justify-end gap-6 md:mb-14">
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
          <GridGutter />
          <Reveal>
            <p className="max-w-4xl font-hero text-[clamp(1.9rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.04em]">
              &ldquo;Shipping is only step one. Every company above kept evolving
              after launch: new campaigns, technical refinements, fresh
              storytelling, and steady strategic check-ins. Your business
              doesn&rsquo;t stand still, and neither do we.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      <Testimonials />

      <CtaSection
        headline="Ready to build results like these for your business?"
        sub="Tell us what you're looking to solve or scale, and we'll show you how we can help."
      />
    </>
  );
}
