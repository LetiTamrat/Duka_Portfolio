import Link from "next/link";

import { ParallaxFloat } from "@/components/motion/ParallaxFloat";

const NAVIGATE = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
] as const;

const CONTACT = [
  { label: "+251 905 093 496", href: "tel:+251905093496" },
  { label: "+251 943 195 220", href: "tel:+251943195220" },
  { label: "duka.creativess@gmail.com", href: "mailto:duka.creativess@gmail.com" },
] as const;

// TODO: real profile URLs pending from Duka — copy doc lists these as
// "[Telegram icon link] [Instagram icon link]" placeholders.
const SOCIALS = {
  telegram: "#",
  instagram: "#",
} as const;

function TelegramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden
    >
      <path d="M21.5 4.5 2.9 11.7c-.8.3-.8 1.4.1 1.6l4.7 1.5 1.8 5.6c.2.8 1.2 1 1.8.4l2.6-2.5 4.9 3.6c.6.4 1.5.1 1.6-.7l3-15.3c.2-.9-.7-1.6-1.9-1.4Z" />
      <path d="m9.5 14.8 8.7-8.2" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-accent text-ink">
      {/* Band 1 — oversized brand line */}
      <div className="container-x relative z-10 pb-10 pt-16 md:pb-24 md:pt-36">
        <p className="font-display max-w-6xl text-[clamp(1.9rem,8vw,7rem)] leading-[1.05] tracking-tight">
          We&rsquo;re <em>different</em>, you should be
          too.
        </p>
      </div>

      {/* Band 2 — link + contact grid */}
      <div className="container-x relative z-10 grid grid-cols-2 gap-8 pb-12 md:grid-cols-3 md:gap-12 md:pb-20">
        <nav aria-label="Footer">
          <h2 className="font-display mb-4 text-lg md:mb-6">Navigate</h2>
          <ul className="flex flex-col gap-2 md:gap-3">
            {NAVIGATE.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="link-slide text-sm text-ink/70 transition-colors duration-300 hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display mb-4 text-lg md:mb-6">Contact us</h2>
          <ul className="flex flex-col gap-2 md:gap-3">
            {CONTACT.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`link-slide text-ink/70 transition-colors duration-300 hover:text-ink ${
                    item.label.includes("@")
                      ? "text-[13px] tracking-tight md:text-sm md:tracking-normal"
                      : "text-sm"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display mb-4 text-lg md:mb-6">Follow</h2>
          <ul className="flex items-center gap-5">
            <li>
              <a
                href={SOCIALS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Duka on Telegram"
                className="inline-flex h-11 w-11 items-center justify-center border border-ink/40 text-ink/80 transition-[background-color,border-color,color,transform] duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-accent"
              >
                <TelegramIcon />
              </a>
            </li>
            <li>
              <a
                href={SOCIALS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Duka on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center border border-ink/40 text-ink/80 transition-[background-color,border-color,color,transform] duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-accent"
              >
                <InstagramIcon />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Band 3 — legal bar */}
      <div className="relative z-10 border-t border-ink/20">
        <div className="container-x py-6 text-xs text-ink/70 md:py-8">
          <p>&copy; 2026 Duka. All rights reserved.</p>
        </div>
      </div>

      {/* White brand asterisk, cut into the bottom-right corner */}
      <ParallaxFloat
        src="/graphics/3d_white.png"
        width={2633}
        height={2723}
        drift={-50}
        rotate={10}
        className="absolute -bottom-16 -right-12 z-0 w-48 sm:w-64 md:-bottom-24 md:-right-16 md:w-96"
      />
    </footer>
  );
}
