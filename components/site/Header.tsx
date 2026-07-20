"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { DURATION, EASE_OUT_EXPO, EASE_SOFT, STAGGER } from "@/lib/motion";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const pathname = usePathname();
  const closeMenu = () => setMenuOpen(false);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  // Slide the header away while the footer is on screen.
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setAtFooter(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <>
    <motion.header
      animate={{ y: atFooter && !menuOpen ? "-100%" : 0 }}
      transition={{ duration: DURATION.fast, ease: EASE_SOFT }}
      className="sticky top-0 z-50 border-b border-ink/5 bg-canvas/85 backdrop-blur-md"
    >
      <div className="container-x flex h-20 items-center justify-between">
        <Link href="/" aria-label="Duka home" className="relative z-50">
          <Image
            src="/graphics/logo.svg"
            alt="Duka"
            width={1575}
            height={545}
            priority
            unoptimized
            className="h-8 w-auto md:h-9"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative text-sm tracking-wide transition-colors duration-300 ${
                  active
                    ? "text-ink"
                    : "link-slide text-ink/70 hover:text-ink"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-line"
                    transition={{ duration: DURATION.fast, ease: EASE_SOFT }}
                    className="absolute -bottom-2 left-0 h-[2px] w-full bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
            transition={{ duration: DURATION.fast, ease: EASE_SOFT }}
            className="block h-px w-6 bg-ink"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }}
            transition={{ duration: DURATION.fast, ease: EASE_SOFT }}
            className="block h-px w-6 bg-ink"
          />
        </button>
      </div>

    </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.fast, ease: EASE_SOFT }}
            className="fixed inset-0 z-40 flex flex-col bg-ink px-6 pb-10 pt-32 md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {[{ label: "Home", href: "/" }, ...NAV_LINKS].map((link, i) => (
                <li key={link.href}>
                  <motion.div
                    initial={{ y: "0.5em", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: DURATION.base,
                      delay: i * STAGGER.base,
                      ease: EASE_OUT_EXPO,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="font-display text-5xl leading-tight text-canvas transition-colors duration-300 hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>

          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
