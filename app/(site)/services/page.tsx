import type { Metadata } from "next";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { JsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { SectionLabel, Tag } from "@/components/site/ui";
import { breadcrumbSchema, pageMetadata, providerRef, webPageSchema } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const PAGE = {
  title: "Branding, Web Design & Content Services",
  description:
    "Brand strategy, logo and visual identity design, brand guidelines, content, social media, and website development from one strategy-led team in Addis Ababa.",
  path: "/services",
};

export const metadata: Metadata = pageMetadata(PAGE);

const SERVICES = [
  {
    id: "strategy-brand-identity",
    name: "Strategy & brand identity",
    body: "We sharpen your position, then shape it into a name, a voice, and a mark that fits. Every choice is backed by research into your audience and your market.",
    items: [
      "Brand positioning",
      "Naming",
      "Brand voice & tone",
      "Brand story & narrative",
      "Competitive analysis",
      "Audience & market research",
      "Logo design",
      "Visual identity design",
      "Brand architecture",
    ],
    quote: "Captured who we are perfectly. Duka really listened.",
    author: "Startup Garage",
  },
  {
    id: "brand-guidelines-systems",
    name: "Brand guidelines & systems",
    body: "Clear, repeatable rules for type, color, imagery, and layout, so your brand looks the same everywhere. Your team gets a system they can use with confidence.",
    items: [
      "Brand guidelines documentation",
      "Design system architecture",
      "Typography system & type pairing",
      "Color palette & usage rules",
      "Icon & illustration system",
      "Asset library & templates",
      "Brand application standards (print, digital, environmental)",
      "Photography & imagery guidelines",
      "Internal brand rollout toolkit",
    ],
    quote: "Iterated until it was perfect — couldn't be happier.",
    author: "Zemenay Tech",
  },
  {
    id: "content-creation-social-media",
    name: "Content creation & social media",
    body: "A plan, a recognizable voice, and a steady stream of content: written, shot, and designed by us. We manage the community it builds and report on what's working.",
    items: [
      "Social media strategy & channel planning",
      "Content calendars & editorial planning",
      "Copywriting for content & social",
      "Photography & videography direction",
      "Graphic design for social & campaigns",
      "Community management & engagement",
      "Campaign content development",
      "Content performance analytics & reporting",
    ],
    quote: "Helped us stand out in meaningful ways.",
    author: "Chewata Awaqi",
  },
  {
    id: "website-development",
    name: "Website development",
    body: "We design the interface, build the site, and test it for speed before launch. You get a fast website your team can update, with room to grow.",
    items: [
      "UX/UI design",
      "Website design",
      "Front-end development",
      "Back-end development",
      "E-commerce development",
      "CMS setup & integration",
      "Site performance optimization",
      "Technical SEO foundations",
      "Responsive & mobile design",
      "Ongoing site maintenance",
    ],
    quote: "Fast, clean, and on point. Exactly what we needed.",
    author: "Dermit",
  },
  {
    id: "ongoing-brand-support",
    name: "Ongoing brand support",
    body: "We stay close after launch: refreshing assets, updating guidelines, and keeping your brand current as the business grows.",
    items: [
      "Brand health audits",
      "Periodic brand check-ins",
      "Asset updates and refreshes",
      "On-demand design support",
      "Brand guideline updates",
      "Brand training workshops for internal teams",
      "New-hire brand onboarding sessions",
      "Ongoing strategic consulting",
    ],
    quote: "Unique approach, result-focused every time.",
    author: "Invo Cash",
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        graph={[
          webPageSchema("WebPage", { name: PAGE.title, description: PAGE.description, path: PAGE.path }),
          breadcrumbSchema([{ name: "Services", path: PAGE.path }]),
          ...SERVICES.map((service) => ({
            "@type": "Service",
            name: service.name,
            description: service.body,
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
        eyebrow="Branding, web design & content services"
        lines={[
          { text: "A brand is a business", mark: "*" },
          { text: "built for the", mark: "#" },
          { text: "years ahead.", mark: "™" },
        ]}
        cta={{ label: "Start a project", href: "#form" }}
      />

      {/* ── Intro ────────────────────────────────────────────── */}
      <section className="container-x studio-grid py-24 md:py-36">
        <SectionLabel>Our approach</SectionLabel>
        <TextReveal
          as="h2"
          text="Our approach as a leading marketing and branding agency combines strategy, creative design, innovative technology, and performance marketing. We collaborate with our clients to build strong foundations, accelerate growth, and exceed goals."
          stagger={0.02}
          className="max-w-4xl text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.3]"
        />
      </section>

      {/* ── Service sections ─────────────────────────────────── */}
      <div className="container-x pb-12 pt-12 md:pt-20">
        {SERVICES.map((service, i) => (
          <article
            key={service.id}
            id={service.id}
            className="studio-grid scroll-mt-20 border-b border-ink py-16 last:border-b-0 md:py-24"
          >
            <div>
              <p className="font-mono text-sm text-ink/50">
                ({String(i + 1).padStart(2, "0")})
              </p>
            </div>

            <div>
              <Reveal>
                <h2 className="text-[clamp(2rem,3.4vw,2.75rem)]">{service.name}</h2>
              </Reveal>
              <Reveal delay={0.1} className="mt-6">
                <p className="max-w-2xl text-lg leading-relaxed text-ink/65">{service.body}</p>
              </Reveal>

              <Reveal delay={0.15} className="mt-10">
                <ul className="flex flex-wrap gap-2" aria-label={`${service.name} services`}>
                  {service.items.map((item) => (
                    <li key={item}>
                      <Tag>{item}</Tag>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.2} className="mt-12">
                <figure className="flex max-w-2xl gap-4 border-t border-ink/15 pt-6">
                  <span aria-hidden className="font-hero text-3xl leading-none text-accent">
                    &ldquo;
                  </span>
                  <div>
                    <blockquote className="font-display text-lg leading-snug">
                      {service.quote}
                    </blockquote>
                    <figcaption className="mt-2 font-mono text-xs text-ink/55">({service.author})</figcaption>
                  </div>
                </figure>
              </Reveal>
            </div>
          </article>
        ))}
      </div>

      <CtaSection headline="Tell us what you need. We'll handle the rest." />
    </>
  );
}
