import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { LogoGrid } from "@/components/site/LogoGrid";
import { PageHero } from "@/components/site/PageHero";
import { Testimonials } from "@/components/site/Testimonials";
import { Arrow, PillLink, SectionLabel, Tag } from "@/components/site/ui";
import { ProjectList } from "@/components/work/ProjectList";
import { getClients, getHome, getTeam } from "@/lib/cms/api";
import { pageMetadata } from "@/lib/seo";
import { SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Branding & Web Design Agency in Addis Ababa",
    description: SITE_DESCRIPTION,
    path: "/",
  }),
  title: { absolute: "Branding & Web Design Agency in Addis Ababa | Duka" },
};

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

export default async function HomePage() {
  const [home, clients, team] = await Promise.all([getHome(), getClients(), getTeam()]);

  return (
    <>
      <PageHero
        variant="home"
        tall
        eyebrow="Duka Creative Studio · Branding & web design in Addis Ababa"
        lines={[
          { text: "We're different,", mark: "*" },
          { text: "you should be too.", mark: "™" },
        ]}
        sub="Strategy-led. Built to last."
        cta={{ label: "Let's talk", href: "/contact" }}
      />

      {/* ── Highlighted projects ─────────────────────────────── */}
      {home.highlights.length > 0 && (
        <section className="container-x studio-grid py-24 md:py-36">
          <SectionLabel>Projects</SectionLabel>
          <div>
            <TextReveal
              as="h2"
              text={home.highlightsHeading}
              className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
            />
            <div className="mt-14 md:mt-20">
              <ProjectList projects={home.highlights} />
            </div>
            <Reveal delay={0.1} className="mt-12">
              <PillLink href="/work" tone="dark">
                All projects
              </PillLink>
            </Reveal>
          </div>
        </section>
      )}

      {/* ── What we do ───────────────────────────────────────── */}
      <section data-theme="dark" className="bg-ink text-canvas">
        <div className="container-x studio-grid py-24 md:py-36">
          <SectionLabel>What we do</SectionLabel>

          <div>
            <TextReveal
              as="h2"
              text="Five disciplines. One point of view."
              className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
            />
            <Reveal delay={0.15} className="mt-6">
              <p className="max-w-2xl text-lg leading-relaxed text-canvas/65">
                Brand, website, or content: every project starts from the same
                place, strategy.
              </p>
            </Reveal>

            <ul className="mt-14 border-t border-canvas/30 md:mt-20">
              {CAPABILITIES.map((cap, i) => (
                <li key={cap.href} className="border-b border-canvas/30">
                  <Reveal delay={i * 0.05} y={16}>
                    <Link href={cap.href} className="group flex flex-col gap-3 py-6 md:py-7">
                      <div className="flex items-center gap-x-6 gap-y-3 max-md:flex-wrap">
                        <h3 className="text-2xl transition-[transform,color] duration-500 ease-out-expo group-hover:translate-x-1.5 group-hover:text-accent md:text-[1.9rem]">
                          {cap.name}
                        </h3>
                        <div className="flex flex-wrap gap-2 md:gap-3">
                          {cap.tags.map((tag) => (
                            <Tag key={tag} tone="light">
                              {tag}
                            </Tag>
                          ))}
                        </div>
                        <Arrow className="ml-auto shrink-0 text-base transition-[transform,color] duration-500 ease-out-expo group-hover:translate-x-1 group-hover:text-accent max-md:hidden" />
                      </div>
                      <p className="max-w-xl text-[15px] leading-relaxed text-canvas/60">{cap.blurb}</p>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Client logos ─────────────────────────────────────── */}
      {clients.length > 0 && (
        <section className="container-x studio-grid py-24 md:py-36">
          <SectionLabel>Clients</SectionLabel>
          <div>
            <TextReveal
              as="h2"
              text="We love our clients."
              className="text-[clamp(2rem,3.4vw,2.75rem)]"
            />
            <Reveal delay={0.15} className="mt-14 md:mt-20">
              <LogoGrid clients={clients} />
            </Reveal>
          </div>
        </section>
      )}

      <Testimonials title="Clients say it better than we do." />

      {/* ── A little about us ────────────────────────────────── */}
      <section className="container-x studio-grid py-24 md:py-36">
        <SectionLabel>About us</SectionLabel>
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
            <PillLink href="/about" tone="dark">
              More about us
            </PillLink>
          </Reveal>
        </div>
      </section>

      <CtaSection headline="Let's help you achieve your goal." />
    </>
  );
}
