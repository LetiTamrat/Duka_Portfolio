import type { Metadata } from "next";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { ProcessStack, type ProcessStep } from "@/components/process/ProcessStack";
import { CtaSection } from "@/components/site/CtaSection";
import { JsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { GridGutter, PillLink } from "@/components/site/ui";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const PAGE = {
  title: "How We Work | Our Business-First Delivery Process",
  description:
    "From discovery and market research to custom systems, visual identity, launch, and ongoing optimization. See how Duka turns business goals into measurable results.",
  path: "/how-we-work",
};

export const metadata: Metadata = pageMetadata(PAGE);

const STEPS: readonly ProcessStep[] = [
  {
    index: "01",
    title: "Discovery",
    points: [
      "Kickoff call and business brief",
      "Revenue targets, ideal customers, and operational friction",
      "A review of your current systems, presence, and channels",
    ],
    icon: "/graphics/process/discovery.webp",
    theme: "paper",
    headline: "We start by understanding your business, not just your brief.",
    body: "We study your business model, revenue targets, operational friction, ideal customers, and what you've already tried. Every recommendation is grounded in the realities of the company you actually run.",
  },
  {
    index: "02",
    title: "Strategy & Research",
    points: [
      "Market and competitor research",
      "Audience behavior and buying triggers",
      "Technical and positioning gaps to close",
    ],
    icon: "/graphics/process/strategy.webp",
    theme: "accent",
    headline: "Informed decisions outperform guesswork.",
    body: "We examine your market, competitors, audience behavior, and technical or positioning gaps to uncover where you can gain an advantage. With a sharp foundation in place, every decision that follows moves faster and delivers stronger ROI.",
  },
  {
    index: "03",
    title: "Blueprint & Direction",
    points: [
      "Architecture and user flows for systems and platforms",
      "Positioning, visual language, and messaging",
      "Channel plans and campaign angles",
    ],
    icon: "/graphics/process/direction.webp",
    theme: "ink",
    headline: "Turning insight into a clear, actionable plan.",
    body: "Strategy takes tangible shape: architecture and user flows for business systems and web platforms; positioning, visual language, and messaging for company presentation; channel plans and campaign angles for audience growth. Everything answers one question: how does this help customers choose you and your team operate better?",
  },
  {
    index: "04",
    title: "Concepts, Prototypes & Options",
    points: [
      "Interactive prototypes and technical blueprints",
      "Visual concepts and campaign strategies, side by side",
      "The business reasoning behind every route",
    ],
    icon: "/graphics/process/options.webp",
    theme: "paper",
    headline: "Clear choices backed by clear reasoning.",
    body: "Rather than asking you to guess, we present well-reasoned directions (interactive prototypes, technical blueprints, visual concepts, or campaign strategies), explaining why each approach supports your business goals.",
  },
  {
    index: "05",
    title: "Collaborative Refinement",
    points: [
      "Focused review sessions",
      "Consolidated, clear feedback rounds",
      "Refinement until it meets your standards",
    ],
    icon: "/graphics/process/feedback.webp",
    theme: "accent",
    headline: "Your industry knowledge meets our craft.",
    body: "You know your customers and operations better than anyone; we bring specialized execution across engineering, design, and growth. Focused feedback rounds ensure every feature, visual detail, and message meets your standards.",
  },
  {
    index: "06",
    title: "Full System Build & Production",
    points: [
      "Tested software and web platforms",
      "Complete visual guidelines and design kits",
      "Launch-ready campaigns and editorial engines",
    ],
    icon: "/graphics/process/system.webp",
    theme: "ink",
    headline: "One aligned direction, built to perform.",
    body: "The chosen direction becomes a complete, production-ready system: tested software or web platforms, comprehensive visual guidelines and design kits, or launch-ready campaigns and editorial engines.",
  },
  {
    index: "07",
    title: "Launch, Onboarding & Handover",
    points: [
      "Smooth deployment and performance checks",
      "Source code, credentials, and design libraries handed over",
      "Documentation and team walkthroughs",
    ],
    icon: "/graphics/process/delivery.webp",
    theme: "paper",
    headline: "Everything deployed, documented, and owned by you.",
    body: "We manage smooth deployment, performance checks, and complete handover of source code, credentials, design libraries, documentation, and team walkthroughs, so your organization operates with total ownership and confidence.",
  },
  {
    index: "08",
    title: "Ongoing Optimization & Growth",
    points: [
      "Technical maintenance and performance tracking",
      "Fresh storytelling and campaign assets",
      "Strategic advisory as your business grows",
    ],
    icon: "/graphics/process/support.webp",
    theme: "accent",
    headline: "Launch is where business impact begins.",
    body: "Markets evolve and ambitious companies keep moving. We stay close after go-live with technical maintenance, performance tracking, fresh storytelling, and strategic advisory to keep your momentum growing.",
  },
];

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
        lines={[
          { text: "Every business challenge", mark: "*" },
          { text: "is different. Our commitment", mark: "#" },
          { text: "to results stays the same.", mark: "™" },
        ]}
        sub="Whether we're building internal business systems, launching an online storefront, sharpening how your company shows up in the market, or accelerating customer demand, we follow a disciplined process built around measurable outcomes."
        cta={{ label: "See Client Results", href: "/work" }}
      />

      {/* ── Intro ────────────────────────────────────────────── */}
      <section className="container-x studio-grid pb-10 pt-24 md:pb-16 md:pt-36">
        <GridGutter />
        <div>
          <TextReveal
            as="h2"
            text="From business objective to working solution."
            className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
          />
          <Reveal delay={0.15} className="mt-6">
            <p className="max-w-2xl text-lg leading-relaxed text-ink/65">
              Custom systems, a high-converting web platform, a cohesive visual identity, or an
              audience growth engine. Each follows the same structured path from discovery to
              lasting commercial impact.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Steps: stacking cards ────────────────────────────── */}
      <section aria-label="Our process, step by step" className="mx-auto max-w-[90rem] px-4 pb-24 md:px-6 md:pb-36">
        <ProcessStack steps={STEPS} />
      </section>

      {/* ── Why work with us ─────────────────────────────────── */}
      <section data-theme="dark" className="bg-ink text-canvas">
        <div className="container-x studio-grid py-24 md:py-36">
          <div>
            <PillLink href="/services" tone="light">
              Our Solutions
            </PillLink>
          </div>
          <div>
            <TextReveal
              as="h2"
              text="Built around your business, from internal infrastructure to market demand."
              className="max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)]"
            />
            <Reveal delay={0.15} className="mt-8">
              <p className="max-w-2xl text-lg leading-relaxed text-canvas/70">
                Because engineering, market positioning, visual design, and customer acquisition
                live under one roof at Duka, <em className="text-accent">nothing gets lost between vendors.</em>{" "}
                Your systems support a smoother customer experience, your visual presence elevates
                perceived value, and your audience outreach drives sustained growth.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaSection
        headline="Have a business goal in mind? Let's map out the first step."
        sub="Tell us what you're aiming to launch, fix, or scale, and we'll walk you through a clear plan to get there."
      />
    </>
  );
}
