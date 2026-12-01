import type { Metadata } from "next";

import { StackCard, StackCards } from "@/components/motion/StackCards";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { JsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { Tag } from "@/components/site/ui";
import { breadcrumbSchema, pageMetadata, providerRef, webPageSchema } from "@/lib/seo";
import { ProjectFan } from "@/components/work/ProjectFan";
import { getProjects } from "@/lib/cms/api";
import { PILLARS, projectsForService, SERVICES } from "@/lib/services";
import { STACK_LAYOUT, STACK_THEMES, stackTheme } from "@/lib/stack";
import { absoluteUrl } from "@/lib/site";

const PAGE = {
  title: "Business Solutions: Systems, Web, Positioning & Growth",
  description:
    "Explore Duka's six core capabilities: custom business systems, web platforms & e-commerce, market positioning, visual systems, audience storytelling, and customer acquisition.",
  path: "/services",
};

export const metadata: Metadata = pageMetadata(PAGE);

export default async function ServicesPage() {
  const projects = await getProjects();

  return (
    <>
      <JsonLd
        graph={[
          webPageSchema("WebPage", { name: PAGE.title, description: PAGE.description, path: PAGE.path }),
          breadcrumbSchema([{ name: "Services", path: PAGE.path }]),
          ...SERVICES.map((service) => ({
            "@type": "Service",
            name: service.name,
            description: `${service.outcome} ${service.body}`,
            url: absoluteUrl(`${PAGE.path}#${service.id}`),
            provider: providerRef,
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: service.name,
              itemListElement: service.items.map((item) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: item },
              })),
            },
          })),
        ]}
      />
      <PageHero
        variant="services"
        lines={[
          { text: "Systems, positioning" },
          { text: "and growth, built to last." },
        ]}
        sub="We help organizations streamline operations, command authority in their market, and turn audience attention into measurable revenue."
        cta={{ label: "Discuss Your Goals", href: "#form" }}
      />

      <div className="bg-mist">
        {/* ── Intro ────────────────────────────────────────────── */}
        <section className="container-x studio-grid pb-10 pt-24 md:pb-16 md:pt-36">
          <TextReveal
            as="h2"
            text="Companies don't invest in systems, visual identity, or campaigns for their own sake. They invest in efficiency, credibility, and sustainable growth. Our integrated approach unites commercial strategy, tailored technology, distinctive visual craft, and audience growth so your business builds strong foundations today and scales smoothly tomorrow."
            stagger={0.02}
            className="max-w-4xl text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.3]"
          />
        </section>

        {/* ── Service sections: stacking cards ─────────────────── */}
        <section aria-label="Our services" className="mx-auto max-w-[90rem] px-4 pb-24 md:px-6 md:pb-36">
          <StackCards total={SERVICES.length} anchors={SERVICES.map((service) => service.id)}>
            {SERVICES.map((service, i) => {
              const themeKey = stackTheme(i);
              const theme = STACK_THEMES[themeKey];
              const number = String(i + 1).padStart(2, "0");
              const pillar = PILLARS.find((p) => p.id === service.pillar);
              return (
                <StackCard key={service.id} index={i} theme={themeKey} className={STACK_LAYOUT}>
                  {/* Title */}
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <span className="font-mono text-xs tracking-normal opacity-60 md:text-sm">
                        ({number}){pillar && ` · ${pillar.name}`}
                      </span>
                      <h2 className="mt-3 max-w-2xl font-hero text-[clamp(2.1rem,4.4vw,4.25rem)] leading-[0.95] tracking-[-0.045em] md:mt-4">
                        {service.name}
                      </h2>
                    </div>
                    <span
                      aria-hidden
                      className={`font-hero text-5xl leading-none tracking-[-0.05em] md:hidden ${theme.number}`}
                    >
                      {number}
                    </span>
                  </div>

                  {/* Related work */}
                  <ProjectFan
                    projects={projectsForService(service, projects)}
                    number={number}
                    numberClass={theme.number}
                  />

                  {/* Copy */}
                  <div className="flex flex-col gap-5 md:col-start-1 md:row-start-2 md:justify-between md:gap-8 md:pt-6">
                    <div>
                      <p className="max-w-xl font-display text-[clamp(1.15rem,1.8vw,1.5rem)] leading-tight">
                        {service.outcome}
                      </p>
                      <p className={`mt-3 max-w-xl text-[15px] leading-relaxed md:text-base ${theme.body}`}>
                        {service.body}
                      </p>
                    </div>

                    <div>
                      <p className="font-mono text-xs tracking-normal opacity-60 md:text-sm">
                        (What&rsquo;s included)
                      </p>
                      {/* Phones get the three headline tags; larger screens the full list. */}
                      <ul className="mt-3 flex flex-wrap gap-1.5 md:hidden" aria-label={`${service.name} highlights`}>
                        {service.tags.map((tag) => (
                          <li key={tag}>
                            <Tag tone={themeKey === "ink" ? "accent" : "dark"}>{tag}</Tag>
                          </li>
                        ))}
                      </ul>
                      <ul className="mt-3 hidden max-w-2xl flex-wrap gap-1.5 md:flex" aria-label={`${service.name} services`}>
                        {service.items.map((item) => (
                          <li key={item}>
                            <Tag tone={themeKey === "ink" ? "accent" : "dark"}>{item}</Tag>
                          </li>
                        ))}
                      </ul>

                      {service.quote && (
                        <figure className={`mt-6 hidden max-w-xl gap-3 border-t pt-5 tall-desktop:flex ${theme.rule}`}>
                          <span aria-hidden className={`font-hero text-3xl leading-none ${theme.mark}`}>
                            &ldquo;
                          </span>
                          <div>
                            <blockquote className="font-display text-lg leading-snug">
                              {service.quote.text}
                            </blockquote>
                            <figcaption className="mt-1.5 font-mono text-xs opacity-60">
                              ({service.quote.author})
                            </figcaption>
                          </div>
                        </figure>
                      )}
                    </div>
                  </div>
                </StackCard>
              );
            })}
          </StackCards>
        </section>
      </div>

      <CtaSection
        headline="Not sure which combination of systems, positioning, or growth work you need first?"
        sub="Tell us the business outcome you're aiming for. We'll help you pinpoint the highest-impact starting point and build a clear roadmap around it."
      />
    </>
  );
}
