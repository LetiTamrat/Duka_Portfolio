import type { Metadata } from "next";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { JsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { PillLink, SectionLabel, Tag } from "@/components/site/ui";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const PAGE = {
  title: "Our Branding & Web Design Process",
  description:
    "How Duka works: eight steps from discovery and research to direction, delivery, and ongoing support, whether you need a brand, a website, or a content system.",
  path: "/how-we-work",
};

export const metadata: Metadata = pageMetadata(PAGE);

const STEPS = [
  {
    index: "01",
    title: "Discovery",
    headline: "We start with the right questions.",
    body: "We start by learning your business: goals, customers, challenges, and what you've already tried. Every brief is built around the business you actually run.",
  },
  {
    index: "02",
    title: "Strategy & Research",
    headline: "Ideas are easy. Insight is earned.",
    body: "We study your market, competitors, and audience to find where you can stand out. Every decision after this gets easier, because the foundation is set here.",
  },
  {
    index: "03",
    title: "Direction",
    headline: "Strategy points the way. Direction gives it shape.",
    body: "Strategy becomes shape: color and tone for a brand, structure and flow for a website, voice and rhythm for content. One question guides it all: what does this need to do for your customer?",
  },
  {
    index: "04",
    title: "Building Multiple Directions",
    headline: "We build options, every time.",
    body: "You get several directions to choose from, each with clear reasoning: why it works and what it says about your business. Choosing a direction means choosing a strategy.",
  },
  {
    index: "05",
    title: "Feedback",
    headline: "Your read on it matters more than ours.",
    body: "You know your business; we bring the craft. Your feedback shapes the work until it feels right.",
  },
  {
    index: "06",
    title: "Finalizing the System",
    headline: "One direction. Every detail.",
    body: "The chosen direction becomes a complete system: identity, guidelines, website, or content plan, polished and ready to use.",
  },
  {
    index: "07",
    title: "Delivery",
    headline: "Everything you need, handed over completely.",
    body: "Files, assets, guidelines, credentials: everything, organized and handed over. It's yours, all of it.",
  },
  {
    index: "08",
    title: "Ongoing Support",
    headline: "Launch is a milestone in a longer story.",
    body: "Brands keep evolving after launch. We stay close for the fixes, refreshes, and whatever comes next.",
  },
] as const;

export default function HowWeWorkPage() {
  return (
    <>
      <JsonLd
        graph={[
          webPageSchema("WebPage", { name: PAGE.title, description: PAGE.description, path: PAGE.path }),
          breadcrumbSchema([{ name: "How We Work", path: PAGE.path }]),
        ]}
      />
      <PageHero
        variant="how-we-work"
        eyebrow="How we work: our branding & web design process"
        lines={[
          { text: "Every project", mark: "*" },
          { text: "is different.", mark: "#" },
          { text: "The goal stays the same.", mark: "™" },
        ]}
        cta={{ label: "See our work", href: "/work" }}
      />

      {/* ── Intro ────────────────────────────────────────────── */}
      <section className="container-x studio-grid py-24 md:py-36">
        <SectionLabel>The process</SectionLabel>
        <div>
          <TextReveal
            as="h2"
            text="A brand, a website, or a content system. The goal is the same: your business, moving forward."
            className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
          />
          <Reveal delay={0.15} className="mt-6">
            <p className="max-w-2xl text-lg leading-relaxed text-ink/65">
              Here&rsquo;s how we get from first conversation to finished work.
            </p>
          </Reveal>

          {/* ── Steps ─────────────────────────────────────────── */}
          <ol className="mt-16 border-t border-ink md:mt-24">
            {STEPS.map((step) => (
              <li key={step.index} className="border-b border-ink">
                <Reveal y={20} className="grid gap-4 py-10 md:grid-cols-[5rem_1fr] md:gap-8 md:py-14">
                  <span className="font-hero text-4xl tracking-[-0.05em] text-ink/30 md:text-5xl">
                    {step.index}
                  </span>
                  <div>
                    <Tag>{step.title}</Tag>
                    <h3 className="mt-5 text-[clamp(1.6rem,2.6vw,2.25rem)]">{step.headline}</h3>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/65 md:text-lg">
                      {step.body}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Why work with us ─────────────────────────────────── */}
      <section data-theme="dark" className="bg-ink text-canvas">
        <div className="container-x studio-grid py-24 md:py-36">
          <div>
            <PillLink href="/services" tone="light">
              Our services
            </PillLink>
          </div>
          <div>
            <TextReveal
              as="h2"
              text="Built around your business."
              className="text-[clamp(2rem,3.4vw,2.75rem)]"
            />
            <Reveal delay={0.15} className="mt-8">
              <p className="max-w-2xl text-lg leading-relaxed text-canvas/70">
                We start with strategy, so every decision has a reason. We work
                across brand, web, and content, whatever your business needs.
                And we stay on after launch, because{" "}
                <em className="text-accent">real growth continues well beyond it.</em>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaSection headline="Ready to start? Tell us about your project." />
    </>
  );
}
