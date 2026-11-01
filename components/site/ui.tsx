import Link from "next/link";
import type { ReactNode } from "react";

/** Small arrow used in labels, pills and list rows. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden
      className={`inline-block h-[0.7em] w-[0.7em] ${className}`}
    >
      <path d="M1 6h10M6.5 1.5 11 6l-4.5 4.5" />
    </svg>
  );
}

/** Diagonal arrow for outbound / call-to-action links. */
export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden
      className={`inline-block h-[0.7em] w-[0.7em] ${className}`}
    >
      <path d="M2 10 10 2M3.5 2H10v6.5" />
    </svg>
  );
}

/** Uppercase section label that sits in the narrow left column. */
export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="font-display flex items-center gap-2 self-start text-sm uppercase tracking-wide">
      {children}
      <Arrow />
    </p>
  );
}

/** Black (or inverted) chip for categories and service items. */
export function Tag({
  children,
  tone = "dark",
}: {
  children: ReactNode;
  tone?: "dark" | "light" | "accent";
}) {
  const tones = {
    dark: "bg-ink text-canvas",
    light: "bg-canvas text-ink",
    accent: "bg-accent text-ink",
  } as const;
  return (
    <span
      className={`inline-block px-2 py-1 font-display text-[11px] uppercase leading-none tracking-wide ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

type PillProps = {
  href: string;
  children: ReactNode;
  tone?: "light" | "dark" | "outline-light" | "outline-dark";
  external?: boolean;
  className?: string;
};

/** Rounded pill link with a trailing arrow. */
export function PillLink({ href, children, tone = "light", external, className = "" }: PillProps) {
  const tones = {
    light: "bg-paper text-ink hover:bg-accent",
    dark: "bg-ink text-canvas hover:bg-accent hover:text-ink",
    "outline-light": "border border-canvas/50 text-canvas hover:border-accent hover:bg-accent hover:text-ink",
    "outline-dark": "border border-ink text-ink hover:bg-ink hover:text-canvas",
  } as const;
  const classes = `group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-5 py-3 font-display text-sm uppercase tracking-wide transition-colors duration-300 ${tones[tone]} ${className}`;
  const inner = (
    <>
      {children}
      <Arrow className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
    </>
  );
  if (external || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}

/** Stacked bars of growing weight — the studio's section divider. */
export function Stripes({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const color = tone === "dark" ? "bg-ink" : "bg-canvas";
  return (
    <div aria-hidden className="container-x">
      <div className="flex flex-col gap-3 py-2 md:gap-4">
        <span className={`block h-px ${color}`} />
        <span className={`block h-2 ${color}`} />
        <span className={`block h-4 ${color}`} />
        <span className={`block h-px ${color}`} />
      </div>
    </div>
  );
}
