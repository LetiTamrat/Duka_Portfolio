/**
 * One-time import of the site's current content into Sanity.
 *
 *   npm run seed
 *
 * Needs NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET and
 * SANITY_API_WRITE_TOKEN in .env.local. Uses createIfNotExists, so running
 * it again never overwrites edits made in the Studio.
 */
import { createReadStream, existsSync } from "node:fs";
import path from "node:path";

import { createClient } from "@sanity/client";

const { NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, SANITY_API_WRITE_TOKEN: token } = process.env;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

if (!projectId || !token) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN in .env.local");
  process.exit(1);
}

const client = createClient({ projectId, dataset, token, apiVersion: "2025-10-01", useCdn: false });
const root = path.resolve(import.meta.dirname, "..", "public");

const slugify = (s) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const key = () => Math.random().toString(36).slice(2, 10);

async function upload(relPath, alt) {
  const file = path.join(root, relPath);
  if (!existsSync(file)) {
    console.warn(`  ! missing ${relPath}, skipped`);
    return undefined;
  }
  const asset = await client.assets.upload("image", createReadStream(file), {
    filename: path.basename(file),
  });
  return { _type: "image", asset: { _type: "reference", _ref: asset._id }, ...(alt ? { alt } : {}) };
}

// ── Source content (mirrors lib/content.ts + lib/cms/fallback.ts) ───────────

const CLIENTS = [
  ["4K Labs", "4k-labs"], ["Afro Chic", "afro-chic"], ["Aspire", "aspire"],
  ["Chewata Awaqi", "chewata-awaqi"], ["Creative Hub", "creative-hub"], ["Dermit", "dermit"],
  ["Dopebase", "dopebase"], ["Efuye Gela", "efuye-gela"], ["Enkoy Tech", "enkoy-tech"],
  ["Ethio Buna", "ethio-buna"], ["Gion", "gion"], ["Green Pill", "green-pill"],
  ["Health Net Africa", "health-net-africa"], ["Huwaa", "huwaa"], ["Ibex Gaming", "ibex-gaming"],
  ["Invo Cash", "invo-cash"], ["Muqecha", "muqecha"], ["Pinncon", "pinncon"],
  ["Rozis", "rozis"], ["Unique", "unique"], ["Zemenay", "zemenay"],
];

const TEAM = [
  ["Leti Tamrat", "Creative Director", "LETI"],
  ["Thomas Tolossa", "Operations Manager", "THOMAS"],
  ["Tsion Birhanu", "Senior Product Designer", "TSION"],
  ["Dagmawit Negash", "Lead Developer", "DAGMAWIT"],
  ["Sofoniyas Daniel", "Senior Graphics Designer", "SOFONIAS"],
  ["Arsema Fikreyohanes", "Digital Marketer", "ARSEMA"],
];

const PROJECTS = [
  ["Startup Garage", ["Strategy & brand identity"], "A brand confident enough to walk into any investor meeting without an explainer slide."],
  ["Dermit", ["Website development"], "A site that finally loads as fast as the business moves."],
  ["Chewata Awaqi", ["Content creation & social media"], "A feed people actually stopped scrolling for."],
  ["Invo Cash", ["Ongoing brand support"], "A brand that keeps evolving without ever losing the thread it started with."],
  ["Muqecha", ["Brand guidelines & systems"], "One set of rules, followed the same way by every designer who touches the brand."],
  ["Ibex Gaming", ["Brand identity", "Website"], "A look and a site sharp enough to hold their own against studios twice their size."],
];

// ── Import ─────────────────────────────────────────────────────────────────

async function run() {
  console.log(`Seeding ${projectId}/${dataset}…`);

  console.log("Clients");
  for (const [i, [name, file]] of CLIENTS.entries()) {
    const logo = await upload(`logos/${file}.png`, name);
    await client.createIfNotExists({ _id: `client-${slugify(name)}`, _type: "client", name, order: i + 1, logo });
    console.log(`  ✓ ${name}`);
  }
  // Startup Garage has a project but no logo on the wall yet.
  await client.createIfNotExists({ _id: "client-startup-garage", _type: "client", name: "Startup Garage", order: 99 });

  console.log("Team");
  for (const [i, [name, role, file]] of TEAM.entries()) {
    const photo = await upload(`team/${file}.png`, name);
    await client.createIfNotExists({ _id: `team-${slugify(name)}`, _type: "teamMember", name, role, order: i + 1, photo });
    console.log(`  ✓ ${name}`);
  }

  console.log("Projects");
  for (const [i, [clientName, services, summary]] of PROJECTS.entries()) {
    const slug = slugify(clientName);
    await client.createIfNotExists({
      _id: `project-${slug}`,
      _type: "project",
      title: "[Project Name]",
      slug: { _type: "slug", current: slug },
      client: { _type: "reference", _ref: `client-${slug}` },
      services,
      summary,
      order: i + 1,
    });
    console.log(`  ✓ ${clientName}`);
  }

  console.log("Pages");
  await client.createIfNotExists({
    _id: "homePage",
    _type: "homePage",
    highlightsHeading: "Selected work.",
    highlightedProjects: PROJECTS.slice(0, 5).map(([clientName]) => ({
      _key: key(),
      _type: "reference",
      _ref: `project-${slugify(clientName)}`,
    })),
    aboutHeading: "We're here to help you win for years.",
    aboutBody:
      "Every business comes to us with a goal: something they've built, believe in, and want to grow. Our job is to get them there.",
  });
  await client.createIfNotExists({
    _id: "contactPage",
    _type: "contactPage",
    introHeading:
      "Maybe it's a brand that needs a foundation strong enough to build years on. Maybe it's a website that needs to carry real weight. Maybe it's a content system built to compound.",
    introSub: "Tell us what you're building. We'll help you win it.",
    directHeading: "Direct access, every time.",
    directBody: "Call, message, or email us directly. You'll always reach the people actually doing the work.",
    phones: ["+251 905 093 496", "+251 943 195 220"],
    email: "duka.creativess@gmail.com",
    socials: [],
  });
  console.log("  ✓ Home page, Contact page");

  console.log("\nDone. Open /studio to edit.");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
