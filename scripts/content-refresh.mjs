/**
 * Applies "Duka: Complete Website Content Restructure & Copy Refresh" to the
 * content that lives in Sanity: home and contact copy, team roles and groups,
 * project tags and summaries, and the Beklac Dairy and Ethio Buna case studies.
 *
 *   npm run content-refresh            # dry run: prints every change, writes nothing
 *   npm run content-refresh -- --apply # writes the changes in one transaction
 *
 * --apply needs SANITY_API_WRITE_TOKEN in .env.local (an Editor token from
 * sanity.io/manage → API → Tokens); the dry run works without it. Only the fields listed here are
 * touched; images, media rows, and everything else stay as they are.
 * Note: the contact form delivers to the contact email, so contact@duka.agency
 * must be a working inbox before this runs.
 */
import { createClient } from "@sanity/client";

const APPLY = process.argv.includes("--apply");
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "asp700uz";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (APPLY && !token) {
  console.error("Missing SANITY_API_WRITE_TOKEN in .env.local, which --apply needs.");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: "2025-10-01",
  useCdn: false,
  perspective: token ? "raw" : "published",
});

const key = () => Math.random().toString(36).slice(2, 14);

/** Plain paragraphs → Portable Text blocks. */
const blocks = (...paragraphs) =>
  paragraphs.map((text) => ({
    _type: "block",
    _key: key(),
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: key(), text, marks: [] }],
  }));

const detail = (label, text) => ({ _key: key(), label, value: blocks(text) });

// ── Copy ────────────────────────────────────────────────────────────────────

const HOME = {
  highlightsHeading: "Businesses we've helped move forward.",
  aboutHeading: "We're here to help your business win for years.",
  aboutBody:
    "Every business comes to us with a goal: streamlining operations, launching a new product, earning stronger market trust, or scaling what they've already built. Our multidisciplinary team of strategists, software engineers, designers, and growth specialists exists for one purpose: getting you there.",
};
/** Home "Selected work", in this order. */
const HIGHLIGHT_SLUGS = ["beklacdairy", "EthioBuna", "AspireInsight", "Unique-Healthcare"];

const CONTACT = {
  introHeading: "Tell us what your business needs next.",
  introSub:
    "Maybe you need tailored systems to run daily operations cleanly. Maybe you need a fast web platform or online store built to convert. Maybe it's time to sharpen how your company competes visually, or build a consistent engine for audience engagement and new customer acquisition.\n\nWhatever stage you're at, tell us where you want to go. We'll help you build the strategy and execution to get there.",
  directHeading: "Speak directly with the people solving the problem.",
  directBody:
    "No layers of red tape. Call, message, or email us directly to start a practical conversation with our team.",
  email: "contact@duka.agency",
};

/** name → [role, group, order]. Order follows the doc's About page. */
const TEAM = {
  "Leti Tamrat": ["CEO & Creative Director", "leadership", 1],
  "Thomas Tolossa": ["COO", "leadership", 2],
  "Binyamin Tamirat": ["CTO", "leadership", 3],
  "Amdeyesus Taye": ["Account Director", "leadership", 4],
  "Firaol Lemessa": ["Product Manager", "leadership", 5],
  "Dagmawit Negash": ["Lead Developer", "technology", 6],
  "Tsion Birhanu": ["Senior Product Designer", "technology", 7],
  "Yomiyu Endalkachew": ["Growth & Acquisition Lead", "growth", 8],
  "Sofoniyas Daniel": ["Senior Graphics Designer", "growth", 9],
  "Arsema Fikreyohanes": ["Content Creator", "growth", 10],
  "Nathan Dawit": ["Cinematographer", "growth", 11],
};

/** slug → card fields (tags + summary). */
const PROJECT_CARDS = {
  beklacdairy: {
    services: ["Web Platform Engineering", "Technical SEO", "Content Creation", "Ongoing Support"],
    summary:
      "Engineered a high-performance web platform and search foundation that modernizes dairy product discovery for everyday consumers and wholesale buyers.",
  },
  EthioBuna: {
    services: ["Market Positioning", "Visual Identity", "Packaging Design"],
    summary:
      "Created an end-to-end visual identity and tactile retail packaging system designed to elevate shelf presence and support commercial expansion.",
  },
  AspireInsight: {
    services: ["Strategic Positioning", "Visual Guidelines & Systems", "Social Channel Management"],
    summary:
      "Established a scalable visual system and consistent audience presence that reinforces executive authority across every client engagement.",
  },
  "Unique-Healthcare": {
    services: ["Market Positioning", "Visual Identity", "Company Presentation"],
    summary:
      "Crafted a clear, authoritative healthcare identity built to earn patient, partner, and investor confidence from day one.",
  },
};

/**
 * slug → case study. `sections` replaces the text of the existing text
 * sections, matched by their current label; headings and media stay.
 */
const CASE_STUDIES = {
  beklacdairy: {
    headline: "Beklac Dairy: Modernizing Dairy Distribution Through a High-Performance Digital Platform",
    year: "2026",
    details: [
      ["Solutions Delivered:", "Web Platform Engineering · Technical SEO · Content Creation · Ongoing Support"],
      ["Industry:", "Agribusiness & FMCG / Premium Dairy Production."],
      ["Key Offerings:", "Pasteurized milk, fresh yogurt, and traditional Ethiopian Ayib."],
      [
        "Business Impact:",
        "Strengthened organic discoverability, streamlined product access for households and wholesale buyers, and established a scalable online foundation for growth.",
      ],
    ],
    sections: {
      "About the Project": {
        label: "The Business Context",
        paragraphs: [
          "Beklac Dairy is raising the standard of local dairy production by delivering farm-fresh, safely processed products to households and businesses. To match the caliber of their operations, they needed a reliable digital platform that communicated strict quality standards while making it simple for both retail shoppers and B2B buyers to explore products and get in touch.",
        ],
      },
      "The Challenge & Solution": {
        label: "The Challenge & Strategic Solution",
        paragraphs: [
          "The Challenge: In a competitive FMCG market, relying solely on offline distribution limited visibility and made it harder for wholesale partners and consumers to verify product lines and availability.",
          "The Solution: Duka designed and engineered a fast, responsive web platform paired with technical SEO foundations. Streamlined product showcases, transparent quality storytelling, and direct inquiry pathways turned Beklac Dairy's website into an active commercial channel.",
        ],
      },
      "Results & Impact": {
        label: "Business Results",
        paragraphs: [
          "With stronger search visibility and crisp mobile performance, Beklac Dairy expanded customer trust, improved direct buyer connectivity, and positioned itself as a forward-thinking leader in local dairy innovation.",
        ],
      },
    },
  },
  EthioBuna: {
    headline: "Ethio Buna: Positioning Authentic Ethiopian Coffee for Retail & Digital Expansion",
    year: "2025",
    details: [
      ["Solutions Delivered:", "Market Positioning · Visual Identity · Packaging Design"],
      ["Industry:", "Specialty Coffee & Hospitality / Artisan Roasters."],
      [
        "Key Offerings:",
        "Single-origin Ethiopian specialty beans, traditional coffee ceremonies, and custom retail packaging.",
      ],
      [
        "Business Impact:",
        "Elevated shelf visibility, sharpened competitive positioning, and created a cohesive visual ecosystem ready for retail and online growth.",
      ],
    ],
    sections: {
      "About the Project": {
        label: "The Business Context",
        paragraphs: [
          "Ethio Buna brings the richness of Ethiopian coffee heritage to modern consumers through carefully sourced single-origin beans and specialty experiences. To compete effectively across retail shelves and digital storefronts, they needed a distinctive visual identity that matched the premium quality of their product.",
        ],
      },
      "The Challenge & Solution": {
        label: "The Challenge & Strategic Solution",
        paragraphs: [
          "The Challenge: Specialty coffee is a crowded category. Ethio Buna needed a unified identity and packaging system that honored authentic Ethiopian roots without feeling dated, capable of standing beside leading global specialty roasters.",
          "The Solution: Duka built a strategic visual identity and tactile packaging system anchored in rich storytelling, distinctive typography, and earthy color palettes engineered to draw attention on retail shelves and translate cleanly to digital channels.",
        ],
      },
      "Results & Impact": {
        label: "Business Results",
        paragraphs: [
          "Ethio Buna launched with a memorable, unified commercial presentation that strengthens shelf engagement, deepens buyer loyalty, and provides a scalable visual foundation for future product lines and market expansion.",
        ],
      },
    },
  },
};

// ── Build the patches ───────────────────────────────────────────────────────

const tx = client.transaction();
const log = [];
const warn = [];

// Drafts are only visible with a token.
const drafts = token
  ? await client.fetch(`*[_id in path("drafts.**") && _type in ["homePage","contactPage","teamMember","project"]]._id`)
  : [];
if (!token) warn.push("No token: couldn't check for unpublished drafts.");
if (drafts.length) warn.push(`Unpublished drafts exist (publishing them later would overwrite these changes): ${drafts.join(", ")}`);

// Home
const projects = await client.fetch(
  `*[_type == "project" && !(_id in path("drafts.**"))]{ _id, title, "slug": slug.current, body }`,
);
const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
const highlightRefs = HIGHLIGHT_SLUGS.map((slug) => bySlug[slug]).filter(Boolean);
if (highlightRefs.length !== HIGHLIGHT_SLUGS.length) warn.push("Some home highlight projects were not found.");
tx.patch("homePage", (p) =>
  p.set({
    ...HOME,
    highlightedProjects: highlightRefs.map((proj) => ({ _type: "reference", _ref: proj._id, _key: key() })),
  }),
);
log.push(`homePage: headings + about text; highlights → ${highlightRefs.map((p) => p.title).join(", ")}`);

// Contact
tx.patch("contactPage", (p) => p.set(CONTACT));
log.push(`contactPage: intro heading/text, direct access heading/text, email → ${CONTACT.email} (phones unchanged)`);

// Team
const team = await client.fetch(`*[_type == "teamMember" && !(_id in path("drafts.**"))]{ _id, name, role }`);
for (const member of team) {
  const entry = TEAM[member.name.trim()];
  if (!entry) {
    warn.push(`Team member "${member.name}" isn't in the doc; left unchanged.`);
    continue;
  }
  const [role, group, order] = entry;
  tx.patch(member._id, (p) => p.set({ role, group, order }));
  log.push(`team ${member.name}: "${member.role}" → "${role}" (${group}, #${order})`);
}
for (const name of Object.keys(TEAM)) {
  if (!team.some((m) => m.name.trim() === name)) warn.push(`"${name}" is in the doc but not in the CMS.`);
}

// Project cards
for (const [slug, fields] of Object.entries(PROJECT_CARDS)) {
  const project = bySlug[slug];
  if (!project) {
    warn.push(`Project "${slug}" not found; skipped.`);
    continue;
  }
  tx.patch(project._id, (p) => p.set(fields));
  log.push(`project ${project.title}: tags → ${fields.services.join(" · ")}`);
}

// Case studies
for (const [slug, study] of Object.entries(CASE_STUDIES)) {
  const project = bySlug[slug];
  if (!project) continue;
  const set = {
    headline: study.headline,
    year: study.year,
    details: study.details.map(([label, text]) => detail(label, text)),
  };
  for (const section of project.body ?? []) {
    if (section._type !== "textSection") continue;
    const next = study.sections[section.label?.trim()];
    if (!next) {
      warn.push(`${project.title}: text section "${section.label}" not in the doc; left unchanged.`);
      continue;
    }
    set[`body[_key=="${section._key}"].label`] = next.label;
    set[`body[_key=="${section._key}"].body`] = blocks(...next.paragraphs);
  }
  tx.patch(project._id, (p) => p.set(set));
  const sections = (Object.keys(set).length - 3) / 2;
  log.push(`case study ${project.title}: headline, year, details, ${sections} text sections`);
}

// ── Run ─────────────────────────────────────────────────────────────────────

console.log(`${APPLY ? "Applying" : "Dry run"}: ${projectId}/${dataset}\n`);
for (const line of log) console.log("  •", line);
if (warn.length) {
  console.log("\nNotes:");
  for (const line of warn) console.log("  !", line);
}

if (APPLY) {
  const result = await tx.commit({ visibility: "async" });
  console.log(`\nDone. Transaction ${result.transactionId}`);
} else {
  console.log("\nNothing written. Re-run with --apply to publish these changes.");
}
