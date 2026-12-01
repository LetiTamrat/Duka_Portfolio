"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { ArrowUpRight } from "@/components/site/ui";
import { DURATION, EASE_OUT_EXPO, EASE_SOFT, STAGGER } from "@/lib/motion";

const NAV_LINKS = [
  { label: "About", href: "/about", mark: "*" },
  { label: "How We Work", href: "/how-we-work", mark: "#" },
  { label: "Solutions", href: "/services", mark: "+" },
  { label: "Work", href: "/work", mark: "//" },
] as const;

/** Header bar height (px) — the probe line for theme detection. */
const PROBE_Y = 40;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [onDark, setOnDark] = useState(true);
  const pathname = usePathname();
  const closeMenu = () => setMenuOpen(false);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  // Invert the header whenever a dark section sits underneath it.
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const dark = [...document.querySelectorAll<HTMLElement>("[data-theme='dark']")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= PROBE_Y && r.bottom >= PROBE_Y;
      });
      setOnDark(dark);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  const light = onDark || menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          light ? "text-canvas" : "bg-canvas/85 text-ink backdrop-blur-md"
        }`}
      >
        <div className="mx-auto grid h-20 max-w-[90rem] grid-cols-[1fr_auto] items-center px-4 md:grid-cols-[1fr_auto_1fr] md:px-8">
          <Link href="/" aria-label="Duka home" className="relative z-50 justify-self-start">
            <Image
              src={light ? "/graphics/logo-light.svg" : "/graphics/logo.svg"}
              alt="Duka"
              width={1575}
              height={545}
              priority
              unoptimized
              className="h-7 w-auto md:h-8"
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-12 md:flex lg:gap-16">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group font-display text-[15px] transition-opacity duration-300 ${
                    active ? "opacity-100" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  <span className={active ? "" : "link-slide"}>{link.label}</span>
                  <sup
                    aria-hidden
                    className={`ml-1 text-[10px] transition-colors duration-300 ${
                      active ? "text-accent" : "group-hover:text-accent"
                    }`}
                  >
                    {link.mark}
                  </sup>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-self-end">
            <Link
              href="/contact"
              aria-current={pathname === "/contact" ? "page" : undefined}
              className="group hidden items-center gap-1.5 font-display text-[15px] md:inline-flex"
            >
              <span className="link-slide">Start a Conversation</span>
              <ArrowUpRight className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="relative z-50 flex h-11 w-11 flex-col items-end justify-center gap-1.5 md:hidden"
            >
              <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 3.5, width: 24 } : { rotate: 0, y: 0, width: 24 }}
                transition={{ duration: DURATION.fast, ease: EASE_SOFT }}
                className="block h-[2px] bg-current"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -3.5, width: 24 } : { rotate: 0, y: 0, width: 14 }}
                transition={{ duration: DURATION.fast, ease: EASE_SOFT }}
                className="block h-[2px] bg-current"
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.fast, ease: EASE_SOFT }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-4 pb-10 pt-28 md:hidden"
          >
            <ul className="flex flex-col">
              {[{ label: "Home", href: "/", mark: "" }, ...NAV_LINKS, { label: "Contact", href: "/contact", mark: "↗" }].map(
                (link, i) => (
                  <li key={link.href} className="border-b border-canvas/15">
                    <motion.div
                      initial={{ y: "0.5em", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: DURATION.base, delay: i * STAGGER.base, ease: EASE_OUT_EXPO }}
                    >
                      <Link
                        href={link.href}
                        onClick={closeMenu}
                        className="flex items-baseline justify-between py-4 font-hero text-4xl tracking-[-0.04em] text-canvas transition-colors duration-300 hover:text-accent"
                      >
                        {link.label}
                        <span aria-hidden className="font-mono text-sm text-canvas/50">
                          {link.mark}
                        </span>
                      </Link>
                    </motion.div>
                  </li>
                ),
              )}
            </ul>
            <p className="font-mono text-xs text-canvas/50">/ 2026 / duka.creativess@gmail.com</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
