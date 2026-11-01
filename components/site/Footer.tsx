import Link from "next/link";

import { ParallaxFloat } from "@/components/motion/ParallaxFloat";
import { ArrowUpRight, PillLink } from "@/components/site/ui";

const NAVIGATE = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
] as const;

const SERVICES = [
  { label: "Strategy & brand identity", href: "/services#strategy-brand-identity" },
  { label: "Brand guidelines & systems", href: "/services#brand-guidelines-systems" },
  { label: "Content creation & social media", href: "/services#content-creation-social-media" },
  { label: "Website development", href: "/services#website-development" },
  { label: "Ongoing brand support", href: "/services#ongoing-brand-support" },
] as const;

const CONTACT = [
  { label: "duka.creativess@gmail.com", href: "mailto:duka.creativess@gmail.com" },
  { label: "+251 905 093 496", href: "tel:+251905093496" },
  { label: "+251 943 195 220", href: "tel:+251943195220" },
] as const;

// TODO: real profile URLs pending from Duka — copy doc lists these as
// "[Telegram icon link] [Instagram icon link]" placeholders.
const SOCIALS = [
  { label: "Telegram", href: "#" },
  { label: "Instagram", href: "#" },
] as const;

const LINK = "link-slide text-canvas/70 transition-colors duration-300 hover:text-canvas";

export function Footer() {
  return (
    <footer data-theme="dark" className="relative overflow-hidden bg-ink text-canvas">
      <div className="container-x relative z-10 pb-10 pt-24 md:pt-32">
        {/* Band 1 — brand line + CTA */}
        <div className="studio-grid">
          <div>
            <PillLink href="/contact" tone="light">
              Contact
            </PillLink>
          </div>
          <p className="max-w-4xl font-hero text-[clamp(2.4rem,6vw,5.5rem)] leading-[1] tracking-[-0.05em]">
            We&rsquo;re <em className="text-accent">different</em>,<br />
            you should be too.
          </p>
        </div>

        {/* Band 2 — contact / navigate / services */}
        <div className="studio-grid mt-20 md:mt-28">
          <div aria-hidden className="hidden lg:block" />
          <div className="grid gap-12 text-[15px] sm:grid-cols-2 md:grid-cols-3">
            <div>
              <h2 className="mb-5 font-mono text-xs uppercase text-canvas/50">(Contact)</h2>
              <ul className="flex flex-col gap-2.5">
                {CONTACT.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={`${LINK} break-all font-display`}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label="Footer">
              <h2 className="mb-5 font-mono text-xs uppercase text-canvas/50">(Navigate)</h2>
              <ul className="flex flex-col gap-2.5">
                {NAVIGATE.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={`${LINK} font-display`}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="mb-5 font-mono text-xs uppercase text-canvas/50">(Services)</h2>
              <ul className="flex flex-col gap-2.5">
                {SERVICES.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={`${LINK} font-display`}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Band 3 — legal + socials */}
        <div className="mt-20 flex flex-col gap-4 border-t border-canvas/15 pt-6 font-mono text-xs text-canvas/55 sm:flex-row sm:items-center sm:justify-between md:mt-28">
          <p>&copy; 2026 Duka. All rights reserved.</p>
          <ul className="flex gap-6">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors duration-300 hover:text-accent"
                >
                  {s.label}
                  <ArrowUpRight />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Brand asterisk, cut into the bottom-right corner */}
      <ParallaxFloat
        src="/graphics/3d.png"
        width={2633}
        height={2722}
        drift={-50}
        rotate={10}
        className="absolute -bottom-24 -right-16 z-0 w-40 opacity-90 sm:w-52 md:-bottom-28 md:-right-20 md:w-72"
      />
    </footer>
  );
}
