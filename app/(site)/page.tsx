import type { Metadata } from "next";
import Image from "next/image";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { CapabilityJourney } from "@/components/site/CapabilityJourney";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { PageHero } from "@/components/site/PageHero";
import { SectionIcon } from "@/components/site/SectionIcon";
import { Testimonials } from "@/components/site/Testimonials";
import { PillLink } from "@/components/site/ui";
import { ProjectBento } from "@/components/work/ProjectBento";
import { getClients, getHome, getTeam } from "@/lib/cms/api";
import { pageMetadata } from "@/lib/seo";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: SITE_TITLE,
  absoluteTitle: true,
  description: SITE_DESCRIPTION,
  path: "/",
});

export default async function HomePage() {
  const [home, clients, team] = await Promise.all([getHome(), getClients(), getTeam()]);

  return (
    <>
      <PageHero
        variant="home"
        tall
        lines={[
          { text: "Operate smarter." },
          { text: "Stand out clearly." },
          { text: "Win more customers." },
        ]}
        sub="From tailored business systems and high-converting web platforms to distinctive visual identity, storytelling, and demand generation, we build the tools and market presence your business needs to scale."
        cta={{ label: "Start a Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Solutions", href: "/services" }}
      />

      {/* ── Why businesses partner with Duka ─────────────────── */}
      <section className="bg-mist">
        <div className="container-x studio-grid py-24 md:py-36">
          <div>
            <TextReveal
              as="h2"
              text="Growing a business shouldn't require coordinating three disconnected vendors."
              className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
            />
            <Reveal delay={0.15} className="mt-6">
              <p className="max-w-2xl text-lg leading-relaxed text-ink/65">
                Most companies hit a ceiling when their internal systems slow them down, their market
                presence fails to earn trust, and their outreach doesn&rsquo;t convert. We unite
                engineering, strategic positioning, visual craft, and customer growth under one roof,
                so every move directly strengthens your bottom line.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── What we do ───────────────────────────────────────── */}
      <section className="bg-paper text-ink">
        <div className="container-x studio-grid py-24 md:py-36">
          <div>
            <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
              <div>
                <TextReveal
                  as="h2"
                  text="Six capabilities. One goal: moving your business forward."
                  className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
                />
                <Reveal delay={0.15} className="mt-6">
                  <p className="max-w-2xl text-lg leading-relaxed text-ink/65">
                    Whether you need smoother daily operations, a stronger competitive edge, or
                    consistent customer demand, every engagement starts with understanding how your
                    business creates value and where you want to go next.
                  </p>
                </Reveal>
              </div>
              <SectionIcon src="/graphics/process/system.webp" className="max-md:order-first" />
            </div>

            <div className="mt-16 md:mt-24">
              <CapabilityJourney />
            </div>

            <Reveal delay={0.1} className="mt-16 md:mt-20">
              <PillLink href="/services" tone="dark">
                Explore All Solutions
              </PillLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Highlighted projects ─────────────────────────────── */}
      {home.highlights.length > 0 && (
        <section className="container-x studio-grid py-24 md:py-36">
          <div>
            <TextReveal
              as="h2"
              text={home.highlightsHeading}
              className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
            />
            <Reveal delay={0.15} className="mt-6">
              <p className="max-w-2xl text-lg leading-relaxed text-ink/65">
                Real commercial and operational challenges solved through strategic thinking,
                tailored technology, and unmistakable market presence.
              </p>
            </Reveal>
            <div className="mt-14 md:mt-20">
              <ProjectBento projects={home.highlights} />
            </div>
            <Reveal delay={0.1} className="mt-12">
              <PillLink href="/work" tone="dark">
                View All Projects
              </PillLink>
            </Reveal>
          </div>
        </section>
      )}

      {/* ── Client logos ─────────────────────────────────────── */}
      {clients.length > 0 && (
        // Shares the light background with the projects above, so it skips its own top padding.
        <section className={`pb-24 md:pb-36 ${home.highlights.length > 0 ? "" : "pt-24 md:pt-36"}`}>
          <div className="container-x studio-grid">
            <TextReveal
              as="h2"
              text="Businesses building with Duka."
              className="text-[clamp(2rem,3.4vw,2.75rem)]"
            />
          </div>
          <Reveal delay={0.15} className="mx-auto mt-14 max-w-[90rem] md:mt-20">
            <LogoMarquee clients={clients} />
          </Reveal>
        </section>
      )}

      <Testimonials title="Don't take our word for it. Ask the businesses we support." />

      {/* ── A little about us ────────────────────────────────── */}
      <section className="container-x studio-grid py-24 md:py-36">
        <div>
          <TextReveal
            as="h2"
            text={home.aboutHeading}
            className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
          />
          <Reveal delay={0.15} className="mt-6">
            <p className="max-w-2xl text-lg leading-relaxed text-ink/65">{home.aboutBody}</p>
          </Reveal>

          {team.length > 0 && (
            <Reveal delay={0.2} className="mt-12">
              <ul className="flex flex-wrap gap-3" aria-label="Our team">
                {team.map((member) =>
                  member.photo ? (
                    <li
                      key={member._id}
                      className="relative h-20 w-16 overflow-hidden bg-ink/5 md:h-28 md:w-[5.5rem]"
                    >
                      <Image
                        src={member.photo.src}
                        alt={`${member.name}, ${member.role}`}
                        fill
                        sizes="96px"
                        className="object-cover grayscale transition-[filter] duration-500 hover:grayscale-0"
                      />
                    </li>
                  ) : null,
                )}
              </ul>
            </Reveal>
          )}

          <Reveal delay={0.25} className="mt-12">
            <PillLink href="/about#team" tone="dark">
              Meet the Team
            </PillLink>
          </Reveal>
        </div>
      </section>

      <CtaSection headline="Tell us your business goal. Let's build what gets you there." />
    </>
  );
}
