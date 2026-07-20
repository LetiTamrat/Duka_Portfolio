import Link from "next/link";

import { ParallaxFloat } from "@/components/motion/ParallaxFloat";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { CtaSection } from "@/components/site/CtaSection";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { Testimonials } from "@/components/site/Testimonials";

const CAPABILITIES = [
  {
    index: "01",
    name: "Strategy & brand identity",
    blurb: "Clarity first: who you are, what you stand for, how you show up.",
    href: "/services#strategy-brand-identity",
  },
  {
    index: "02",
    name: "Brand guidelines & systems",
    blurb:
      "Clear rules that keep your brand consistent everywhere.",
    href: "/services#brand-guidelines-systems",
  },
  {
    index: "03",
    name: "Content creation & social media",
    blurb: "Visuals and stories built to earn attention, then keep it.",
    href: "/services#content-creation-social-media",
  },
  {
    index: "04",
    name: "Website development",
    blurb: "Sites that load fast, read clean, and turn visitors into customers.",
    href: "/services#website-development",
  },
  {
    index: "05",
    name: "Ongoing brand support",
    blurb:
      "We stay on after launch to keep your brand sharp.",
    href: "/services#ongoing-brand-support",
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative flex min-h-[82svh] flex-col items-center justify-center overflow-hidden py-24 text-center">
        {/* Brand asterisks drifting at different speeds behind the headline */}
        <ParallaxFloat
          src="/graphics/3d.png"
          width={2633}
          height={2722}
          drift={90}
          rotate={14}
          className="absolute -left-16 top-6 -z-10 w-28 sm:top-[16%] sm:w-52 md:-left-20 md:w-72 lg:w-[22rem]"
        />
        <ParallaxFloat
          src="/graphics/3d.png"
          width={2633}
          height={2722}
          drift={-70}
          rotate={-18}
          className="absolute -right-5 bottom-8 -z-10 w-16 sm:bottom-[14%] sm:right-4 sm:w-20 md:right-16 md:w-28"
        />
        <div className="container-x flex flex-col items-center">
          <h1 className="mx-auto max-w-5xl text-[clamp(3rem,8vw,6.5rem)]">
            <TextReveal text="We're different," as="span" />
            <br />
            <TextReveal
              text="you should be too."
              as="span"
              delay={0.25}
              className="italic"
            />
          </h1>

          <Reveal delay={0.6} className="mt-8">
            <p className="text-lg text-ink/70">Strategy-led. Built to last.</p>
          </Reveal>

          <Reveal delay={0.75} className="mt-12">
            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link
                href="/contact"
                className="border border-ink bg-ink px-8 py-4 text-sm text-canvas transition-[background-color,border-color,color] duration-500 ease-out-expo hover:border-accent hover:bg-accent hover:text-ink"
              >
                Let&rsquo;s talk.
              </Link>
              <Link
                href="/work"
                className="border border-ink px-8 py-4 text-sm text-ink transition-[background-color,color] duration-500 ease-out-expo hover:bg-ink hover:text-canvas"
              >
                See our work.
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Capability overview ──────────────────────────────── */}
      <section className="container-x py-24 md:py-36">
        <div className="mb-16 grid gap-6 md:mb-24 md:grid-cols-12">
          <TextReveal
            as="h2"
            text="Five disciplines. One point of view."
            className="text-[clamp(2rem,4.5vw,3.5rem)] md:col-span-7"
          />
          <Reveal delay={0.2} className="md:col-span-4 md:col-start-9 md:self-end">
            <p className="text-base leading-relaxed text-ink/70">
              Brand, website, or content: every project starts from the same
              place, strategy.
            </p>
          </Reveal>
        </div>

        <div className="border-b border-ink/15">
          {CAPABILITIES.map((cap, i) => (
            <Reveal key={cap.index} delay={i * 0.06} y={20}>
              <Link
                href={cap.href}
                className="group grid items-baseline gap-x-8 gap-y-2 border-t border-ink/15 py-8 transition-colors duration-500 hover:bg-white/60 md:grid-cols-[4rem_1.1fr_1.4fr_3rem] md:py-10"
              >
                <span className="text-sm text-ink/50 transition-colors duration-300 group-hover:text-accent">
                  {cap.index}
                </span>
                <h3 className="text-2xl transition-transform duration-500 ease-out-expo group-hover:translate-x-2 md:text-3xl">
                  {cap.name}
                </h3>
                <p className="text-sm leading-relaxed text-ink/60 md:text-base">
                  {cap.blurb}
                </p>
                <span
                  aria-hidden
                  className="hidden text-xl text-ink/50 transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-1.5 group-hover:text-ink md:block"
                >
                  &rarr;
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Why Duka ─────────────────────────────────────────── */}
      <section className="bg-ink text-canvas">
        <div className="container-x grid gap-12 py-24 md:grid-cols-12 md:py-40">
          <TextReveal
            as="h2"
            text="Different is the method."
            className="text-[clamp(2.25rem,5vw,4rem)] md:col-span-5"
          />
          <Reveal delay={0.2} className="md:col-span-6 md:col-start-7">
            <p className="text-lg leading-relaxed text-canvas/75 md:text-xl">
              What matters is what your brand identity, website, or content
              system does for your business. We build for results that last:
              strategy first, systems that grow with you, and a team that
              stays involved after launch.{" "}
              <em className="text-accent">Different is the whole point.</em>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────── */}
      <Testimonials title="Clients say it better than we do." />

      {/* ── Client logos ─────────────────────────────────────── */}
      <section className="border-t border-ink/15 py-20 md:py-28">
        <div className="container-x mb-12">
          <TextReveal
            as="h2"
            text="We love our clients."
            className="text-[clamp(1.75rem,3.5vw,2.75rem)]"
          />
        </div>
        <LogoMarquee />
      </section>

      {/* ── Final CTA ────────────────────────────────────────── */}
      <CtaSection headline="Let's help you achieve your goal." />
    </>
  );
}
