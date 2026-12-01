import { Fragment_Mono, Inter, Inter_Tight, Space_Grotesk } from "next/font/google";

/** Body copy. */
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

/** Section headings, nav, labels — the studio grotesk. */
export const grotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-grotesk",
});

/** Hero headlines over the ASCII field — tight, heavy-tracked display. */
export const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
  variable: "--font-inter-tight",
});

/** Glyphs for the ASCII renderer and small meta labels. */
export const mono = Fragment_Mono({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-fragment",
});
