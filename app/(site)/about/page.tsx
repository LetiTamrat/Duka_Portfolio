import type { Metadata } from "next";
import Image from "next/image";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { JsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { SectionIcon } from "@/components/site/SectionIcon";
import { getTeam } from "@/lib/cms/api";
import type { TeamMember } from "@/lib/cms/types";
import { TEAM_GROUPS } from "@/lib/content";
import { ORGANIZATION_ID, breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const PAGE = {
  title: "About Duka | Your Partner in Digital Systems & Business Growth",
  description:
    "Meet the strategists, engineers, designers, and growth specialists behind Duka. We partner with ambitious companies to build reliable systems, commanding market presence, and lasting customer demand.",
  path: "/about",
};

export const metadata: Metadata = pageMetadata({ ...PAGE, absoluteTitle: true });

const PRINCIPLES = [
  {
    title: "Business Outcomes First",
    body: "We measure success by tangible progress: operational efficiency, stronger market credibility, qualified leads, and revenue growth, never aesthetics in isolation.",
  },
  {
    title: "Built Under One Roof",
    body: "Engineers, product managers, strategists, visual designers, storytellers, and growth specialists collaborating on one unified roadmap for your company.",
  },
  {
    title: "Partners Beyond Launch",
    body: "Real momentum happens after go-live. We stay beside you to optimize performance, evolve your systems, and support every stage of expansion.",
  },
] as const;

/**
 * Team members under their CMS group, in TEAM_GROUPS order. Anyone without a
 * known group follows at the end, so nobody drops off the page.
 */
function groupTeam(team: TeamMember[]) {
  const known = new Set<string>(TEAM_GROUPS.map((g) => g.id));
  const groups: { name?: string; members: TeamMember[] }[] = TEAM_GROUPS.map((group) => ({
    name: group.name,
    members: team.filter((m) => m.group === group.id),
  }));
  const rest = team.filter((m) => !m.group || !known.has(m.group));
  // Until groups are set in the CMS, show one plain grid.
  if (rest.length === team.length) return [{ members: team }];
  if (rest.length) groups.push({ name: "Team", members: rest });
  return groups.filter((g) => g.members.length > 0);
}

export default async function AboutPage() {
  const team = await getTeam();
  const groups = groupTeam(team);

  return (
    <>
      <JsonLd
        graph={[
          webPageSchema("AboutPage", { name: PAGE.title, description: PAGE.description, path: PAGE.path }),
          breadcrumbSchema([{ name: "About", path: PAGE.path }]),
          ...team.map((member) => ({
            "@type": "Person",
            name: member.name,
            jobTitle: member.role,
            worksFor: { "@id": ORGANIZATION_ID },
          })),
        ]}
      />
      <PageHero
        variant="about"
        lines={[
          { text: "Helping businesses" },
          { text: "grow and keep winning." },
        ]}
        sub="We are an integrated digital systems, market positioning, and customer growth partner in Addis Ababa, helping ambitious organizations turn business goals into working tools, trusted presence, and measurable market momentum."
        cta={{ label: "Meet the Team", href: "#team" }}
      />

      {/* ── Why we're here ───────────────────────────────────── */}
      <section className="bg-mist">
        <div className="container-x studio-grid py-24 md:py-36">
          <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
            <div>
              <TextReveal
                as="h2"
                text="Every business comes to us with a goal. Our job is to build what gets you there."
                className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
              />
              <Reveal delay={0.15} className="mt-8 flex max-w-2xl flex-col gap-5 text-lg leading-relaxed text-ink/65">
                <p>
                  Behind every growing company is something worth protecting and scaling: a product you
                  believe in, a service customers rely on, and an ambition to lead your market.
                </p>
                <p>
                  Yet too many organizations stall because their internal systems, public presentation,
                  and customer outreach pull in different directions. Great design can&rsquo;t fix clunky
                  operations; strong software won&rsquo;t scale without clear positioning and consistent
                  audience engagement.
                </p>
                <p>
                  At Duka, we <span className="text-ink">close that gap.</span> We combine commercial
                  strategy, software engineering, visual craft, and demand generation so every part of
                  your business reinforces the next.
                </p>
              </Reveal>
            </div>
            <SectionIcon src="/graphics/process/strategy.webp" className="max-md:order-first" />
          </div>
        </div>
      </section>

      {/* ── How we think ─────────────────────────────────────── */}
      <section className="bg-paper text-ink">
        <div className="container-x studio-grid py-24 md:py-36">
          <div>
            <TextReveal as="h2" text="How we think." className="text-[clamp(2rem,3.4vw,2.75rem)]" />
            <ul className="mt-14 grid gap-10 border-t border-ink/25 pt-10 md:mt-20 md:grid-cols-3 md:gap-8">
              {PRINCIPLES.map((principle, i) => (
                <li key={principle.title}>
                  <Reveal delay={i * 0.08}>
                    <span aria-hidden className="font-mono text-xs text-ink/55 md:text-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 text-2xl md:text-[1.6rem]">{principle.title}</h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-ink/65">{principle.body}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Our team ─────────────────────────────────────────── */}
      <section id="team" className="container-x studio-grid scroll-mt-24 py-24 md:py-36">
        <div>
          <TextReveal
            as="h2"
            text="Strategists, engineers, designers, and growth specialists, aligned around your success."
            className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
          />
          <Reveal delay={0.15} className="mt-6">
            <p className="max-w-2xl text-lg leading-relaxed text-ink/65">
              When you work with Duka, you gain a dedicated multidisciplinary team capable of taking
              your company from strategic blueprint to technical execution and market traction.
            </p>
          </Reveal>

          {groups.map((group, g) => (
            <div key={group.name ?? "team"} className={g === 0 ? "mt-16 md:mt-20" : "mt-20 md:mt-28"}>
              {group.name && (
                <h3 className="mb-8 border-t border-ink pt-5 font-mono text-xs uppercase text-ink/55 md:mb-10 md:text-sm">
                  ({group.name})
                </h3>
              )}
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-14">
                {group.members.map((member, i) => (
                  <Reveal key={member._id} delay={(i % 3) * 0.08}>
                    <article className="group">
                      <div className="relative mb-4 aspect-[4/5] overflow-hidden bg-ink/5">
                        {member.photo && (
                          <Image
                            src={member.photo.src}
                            alt={member.photo.alt || `${member.name}, ${member.role}`}
                            fill
                            sizes="(min-width: 768px) 25vw, 50vw"
                            className="object-cover grayscale transition-[filter,transform] duration-700 ease-out-expo group-hover:scale-[1.03] group-hover:grayscale-0"
                          />
                        )}
                      </div>
                      <h4 className="text-lg md:text-xl">{member.name}</h4>
                      <p className="mt-1 font-mono text-xs uppercase text-ink/55">{member.role}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaSection
        headline="Ready for a partner invested in your long-term growth?"
        sub="Share where your business stands today and where you want to take it. We'll help you map out the right mix of systems, positioning, and customer growth initiatives."
      />
    </>
  );
}
