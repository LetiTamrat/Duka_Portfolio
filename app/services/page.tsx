import type { Metadata } from "next";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "A brand is a business built for the years ahead. Strategy, identity, content, and digital products from one team with one point of view.",
};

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
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="container-x flex min-h-[70svh] flex-col items-center justify-center py-24 text-center md:py-36">
        <TextReveal
          as="h1"
          text="A brand is a business built for the years ahead."
          className="mx-auto max-w-4xl text-[clamp(2.5rem,6vw,5rem)]"
        />

        <Reveal delay={0.25} className="mt-10">
          <p className="mx-auto max-w-2xl text-center text-lg leading-relaxed text-ink/70">
            Our approach as a leading marketing and branding agency combines
            strategy, creative design, innovative technology, and performance
            marketing. We collaborate with our clients to build strong
            foundations, accelerate growth, and exceed goals.
          </p>
        </Reveal>
      </section>

      {/* ── Service sections ─────────────────────────────────── */}
      <section className="container-x py-12 md:py-20">
        {SERVICES.map((service) => (
          <article
            key={service.id}
            id={service.id}
            className="grid gap-10 border-t border-ink/15 py-20 first:border-t-0 md:grid-cols-12 md:py-28"
          >
            <div className="md:col-span-4">
              <Reveal>
                <h2 className="max-w-xs text-[clamp(1.9rem,3.5vw,2.75rem)]">
                  {service.name}
                </h2>
              </Reveal>
              <Reveal delay={0.15} className="mt-10 hidden md:block">
                <figure className="border-l-2 border-accent pl-6">
                  <blockquote className="font-display text-lg italic leading-snug text-ink/80">
                    &ldquo;{service.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 text-xs tracking-wide text-ink/60">
                    {service.author}
                  </figcaption>
                </figure>
              </Reveal>
            </div>

            <div className="md:col-span-7 md:col-start-6">
              <Reveal delay={0.1}>
                <p className="text-lg leading-relaxed text-ink/75">
                  {service.body}
                </p>
              </Reveal>

              <Reveal delay={0.2} className="mt-12">
                <p className="mb-5 text-xs uppercase tracking-[0.2em] text-ink/60">
                  Services
                </p>
                <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 border-b border-ink/15 pb-3 text-sm text-ink/75"
                    >
                      <span aria-hidden className="text-accent">
                        +
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.25} className="mt-10 md:hidden">
                <figure className="border-l-2 border-accent pl-6">
                  <blockquote className="font-display text-lg italic leading-snug text-ink/80">
                    &ldquo;{service.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 text-xs tracking-wide text-ink/60">
                    {service.author}
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </article>
        ))}
      </section>

      {/* ── Closing CTA ──────────────────────────────────────── */}
      <CtaSection headline="Tell us what you need. We'll handle the rest." />
    </>
  );
}
