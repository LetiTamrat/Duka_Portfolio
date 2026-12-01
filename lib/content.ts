/**
 * Shared, verbatim content used on more than one page.
 * Source of truth: "Duka Website Copy — Final.md".
 */

export const TESTIMONIALS = [
  {
    quote: "Captured who we are perfectly. Duka really listened.",
    author: "Startup Garage",
  },
  {
    quote: "Fast, clean, and on point. Exactly what we needed.",
    author: "Dermit",
  },
  {
    quote: "Iterated until it was perfect. Couldn't be happier.",
    author: "Zemenay Tech",
  },
  {
    quote: "High-level understanding of business needs.",
    author: "Efuye Gela",
  },
  {
    quote: "Helped us stand out in meaningful ways.",
    author: "Chewata Awaqi",
  },
  {
    quote: "Unique approach, result-focused every time.",
    author: "Invo Cash",
  },
] as const;


export const CLIENT_LOGOS = [
  { name: "4K Labs", src: "/logos/4k-labs.png", width: 1638, height: 811 },
  { name: "Afro Chic", src: "/logos/afro-chic.png", width: 4084, height: 2094 },
  { name: "Aspire", src: "/logos/aspire.png", width: 4065, height: 1070 },
  { name: "Chewata Awaqi", src: "/logos/chewata-awaqi.png", width: 1703, height: 544 },
  { name: "Creative Hub", src: "/logos/creative-hub.png", width: 8334, height: 4167 },
  { name: "Dermit", src: "/logos/dermit.png", width: 4254, height: 1119 },
  { name: "Dopebase", src: "/logos/dopebase.png", width: 6505, height: 1270 },
  { name: "Efuye Gela", src: "/logos/efuye-gela.png", width: 3363, height: 902 },
  { name: "Enkoy Tech", src: "/logos/enkoy-tech.png", width: 3964, height: 1156 },
  { name: "Ethio Buna", src: "/logos/ethio-buna.png", width: 7419, height: 4270 },
  { name: "Gion", src: "/logos/gion.png", width: 1285, height: 460 },
  { name: "Green Pill", src: "/logos/green-pill.png", width: 8361, height: 5043 },
  { name: "Health Net Africa", src: "/logos/health-net-africa.png", width: 6001, height: 4820 },
  { name: "Huwaa", src: "/logos/huwaa.png", width: 3731, height: 928 },
  { name: "Ibex Gaming", src: "/logos/ibex-gaming.png", width: 1629, height: 705 },
  { name: "Invo Cash", src: "/logos/invo-cash.png", width: 2194, height: 1587 },
  { name: "Muqecha", src: "/logos/muqecha.png", width: 2829, height: 1022 },
  { name: "Pinncon", src: "/logos/pinncon.png", width: 2416, height: 420 },
  { name: "Rozis", src: "/logos/rozis.png", width: 3087, height: 3066 },
  { name: "Unique", src: "/logos/unique.png", width: 4501, height: 1425 },
  { name: "Zemenay", src: "/logos/zemenay.png", width: 1830, height: 348 },
] as const;

/** "What are you looking to achieve?" options on the Contact page form. */
export const CONTACT_GOALS = [
  "Custom Business Systems & Software",
  "Web Platform or Online Storefront",
  "Market Positioning & Strategic Clarity",
  "Visual Identity & Design Systems",
  "Creative Campaigns & Audience Storytelling",
  "Customer Acquisition & Ongoing Growth Advisory",
  "Full Growth Partner (Multiple Areas)",
] as const;

/** About page team groups, in display order. Values match the CMS "Team group" field. */
export const TEAM_GROUPS = [
  { id: "leadership", name: "Leadership & Delivery" },
  { id: "technology", name: "Technology & Digital Products" },
  { id: "growth", name: "Visual Craft, Storytelling & Customer Growth" },
] as const;
