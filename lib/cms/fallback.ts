/**
 * Built-in content used until Sanity is connected (no project ID in env).
 * Copy follows "Duka: Complete Website Content Restructure & Copy Refresh".
 */
import { CLIENT_LOGOS } from "@/lib/content";

import type { Client, ContactInfo, HomeContent, Project, TeamMember } from "./types";

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const FALLBACK_CLIENTS: Client[] = CLIENT_LOGOS.map((logo) => ({
  _id: `client-${slugify(logo.name)}`,
  name: logo.name,
  logo: { src: logo.src, width: logo.width, height: logo.height, alt: logo.name },
}));

const clientNamed = (name: string) => {
  const found = FALLBACK_CLIENTS.find((c) => c.name === name);
  return found ? { name: found.name, logo: found.logo } : { name };
};

export const FALLBACK_TEAM: TeamMember[] = [
  { name: "Leti Tamrat", role: "CEO & Creative Director", group: "leadership", file: "LETI" },
  { name: "Thomas Tolossa", role: "COO", group: "leadership", file: "THOMAS" },
  { name: "Dagmawit Negash", role: "Lead Developer", group: "technology", file: "DAGMAWIT" },
  { name: "Tsion Birhanu", role: "Senior Product Designer", group: "technology", file: "TSION" },
  { name: "Sofoniyas Daniel", role: "Senior Graphics Designer", group: "growth", file: "SOFONIAS" },
  { name: "Arsema Fikreyohanes", role: "Content Creator", group: "growth", file: "ARSEMA" },
].map((m) => ({
  _id: `team-${slugify(m.name)}`,
  name: m.name,
  role: m.role,
  group: m.group,
  photo: { src: `/team/${m.file}.png`, width: 1080, height: 1440, alt: m.name },
}));

// Named after the client until real case-study names arrive from Duka.
const PROJECT_SEED = [
  {
    client: "Startup Garage",
    services: ["Strategy & brand identity"],
    summary: "A brand confident enough to walk into any investor meeting without an explainer slide.",
  },
  {
    client: "Dermit",
    services: ["Website development"],
    summary: "A site that finally loads as fast as the business moves.",
  },
  {
    client: "Chewata Awaqi",
    services: ["Content creation & social media"],
    summary: "A feed people actually stopped scrolling for.",
  },
  {
    client: "Invo Cash",
    services: ["Ongoing brand support"],
    summary: "A brand that keeps evolving without ever losing the thread it started with.",
  },
  {
    client: "Muqecha",
    services: ["Brand guidelines & systems"],
    summary: "One set of rules, followed the same way by every designer who touches the brand.",
  },
  {
    client: "Ibex Gaming",
    services: ["Brand identity", "Website"],
    summary: "A look and a site sharp enough to hold their own against studios twice their size.",
  },
] as const;

export const FALLBACK_PROJECTS: Project[] = PROJECT_SEED.map((p) => ({
  _id: `project-${slugify(p.client)}`,
  title: p.client,
  slug: slugify(p.client),
  client: clientNamed(p.client),
  services: [...p.services],
  summary: p.summary,
  details: [],
  body: [],
}));

export const FALLBACK_HOME: HomeContent = {
  highlightsHeading: "Businesses we've helped move forward.",
  highlights: FALLBACK_PROJECTS.slice(0, 5),
  aboutHeading: "We're here to help your business win for years.",
  aboutBody:
    "Every business comes to us with a goal: streamlining operations, launching a new product, earning stronger market trust, or scaling what they've already built. Our multidisciplinary team of strategists, software engineers, designers, and growth specialists exists for one purpose: getting you there.",
};

export const FALLBACK_CONTACT: ContactInfo = {
  introHeading: "Tell us what your business needs next.",
  introSub:
    "Maybe you need tailored systems to run daily operations cleanly. Maybe you need a fast web platform or online store built to convert. Maybe it's time to sharpen how your company competes visually, or build a consistent engine for audience engagement and new customer acquisition.\n\nWhatever stage you're at, tell us where you want to go. We'll help you build the strategy and execution to get there.",
  directHeading: "Speak directly with the people solving the problem.",
  directBody: "No layers of red tape. Call, message, or email us directly to start a practical conversation with our team.",
  phones: ["+251 905 093 496", "+251 986 549 095"],
  email: "duka.creativess@gmail.com",
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/duka.creatives/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/company/duka-creatives/" },
  ],
};
