/**
 * Built-in content used until Sanity is connected (no project ID in env).
 * Mirrors "Duka Website Copy — Final.md"; the seed script pushes this same
 * content into Sanity so the CMS starts from what's live today.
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
  { name: "Leti Tamrat", role: "Creative Director", file: "LETI" },
  { name: "Thomas Tolossa", role: "Operations Manager", file: "THOMAS" },
  { name: "Tsion Birhanu", role: "Senior Product Designer", file: "TSION" },
  { name: "Dagmawit Negash", role: "Lead Developer", file: "DAGMAWIT" },
  { name: "Sofoniyas Daniel", role: "Senior Graphics Designer", file: "SOFONIAS" },
  { name: "Arsema Fikreyohanes", role: "Digital Marketer", file: "ARSEMA" },
].map((m) => ({
  _id: `team-${slugify(m.name)}`,
  name: m.name,
  role: m.role,
  photo: { src: `/team/${m.file}.png`, width: 1080, height: 1440, alt: m.name },
}));

// [Project Name] placeholders — real case-study names pending from Duka.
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
  title: "[Project Name]",
  slug: slugify(p.client),
  client: clientNamed(p.client),
  services: [...p.services],
  summary: p.summary,
  details: [],
  body: [],
}));

export const FALLBACK_HOME: HomeContent = {
  highlightsHeading: "Selected work.",
  highlights: FALLBACK_PROJECTS.slice(0, 5),
  aboutHeading: "We're here to help you win for years.",
  aboutBody:
    "Every business comes to us with a goal: something they've built, believe in, and want to grow. Our job is to get them there.",
};

export const FALLBACK_CONTACT: ContactInfo = {
  introHeading:
    "Maybe it's a brand that needs a foundation strong enough to build years on. Maybe it's a website that needs to carry real weight. Maybe it's a content system built to compound.",
  introSub: "Tell us what you're building. We'll help you win it.",
  directHeading: "Direct access, every time.",
  directBody:
    "Call, message, or email us directly. You'll always reach the people actually doing the work.",
  phones: ["+251 905 093 496", "+251 943 195 220"],
  email: "duka.creativess@gmail.com",
  // TODO: real profile URLs pending from Duka.
  socials: [
    { label: "Telegram", url: "#" },
    { label: "Instagram", url: "#" },
  ],
};
