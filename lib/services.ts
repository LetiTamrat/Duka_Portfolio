/**
 * What Duka offers. One list feeds the home page "What we do" rows, the
 * Services page sections, the footer links, and the structured data.
 */

export type Service = {
  /** Anchor on the Services page: /services#<id>. */
  id: string;
  name: string;
  /** One line for the home page row. */
  blurb: string;
  /** Three chips for the home page row. */
  tags: readonly string[];
  /** Paragraph on the Services page. */
  body: string;
  /** Everything included, shown as chips on the Services page. */
  items: readonly string[];
  /** Client quote; leave out until there's a real one. */
  quote?: { text: string; author: string };
  /**
   * Keywords matched (case-insensitive, partial) against project tags in the
   * CMS, to show related work on the Services page.
   */
  projectKeywords: readonly string[];
};

export const SERVICES: readonly Service[] = [
  {
    id: "brand-strategy-positioning",
    name: "Brand strategy & positioning",
    blurb: "Clarity first: who you are, what you stand for, how you show up.",
    tags: ["Positioning", "Naming", "Research"],
    body: "We sharpen your position: who you serve, why you're different, and how you talk about it. Every choice is backed by research into your audience and your market.",
    items: [
      "Brand positioning",
      "Naming",
      "Brand voice & tone",
      "Brand story & narrative",
      "Competitive analysis",
      "Audience & market research",
      "Brand architecture",
    ],
    quote: { text: "Captured who we are perfectly. Duka really listened.", author: "Startup Garage" },
    projectKeywords: ["brand strategy", "branding strategy", "strategy & brand", "positioning", "naming", "brand building"],
  },
  {
    id: "visual-identity-brand-systems",
    name: "Visual identity & brand systems",
    blurb: "A look people remember, with clear rules that keep it consistent everywhere.",
    tags: ["Logo", "Visual identity", "Guidelines"],
    body: "We turn your strategy into a mark, a look, and clear rules for type, color, imagery, and layout, so your brand looks the same everywhere and your team can use it with confidence.",
    items: [
      "Logo design",
      "Visual identity design",
      "Brand guidelines documentation",
      "Design system architecture",
      "Typography system & type pairing",
      "Color palette & usage rules",
      "Icon & illustration system",
      "Asset library & templates",
      "Brand application standards (print, digital, environmental)",
      "Photography & imagery guidelines",
    ],
    quote: { text: "Iterated until it was perfect — couldn't be happier.", author: "Zemenay Tech" },
    projectKeywords: ["visual identity", "brand identity", "brand guidelines", "logo", "design system"],
  },
  {
    id: "creative-direction-content",
    name: "Creative direction & content",
    blurb: "Campaigns and content built to earn attention, then keep it.",
    tags: ["Campaigns", "Content", "Social media"],
    body: "We set the creative direction, build the campaigns, and keep a steady stream of content coming: written, shot, and designed by us. We manage the community it builds and report on what's working.",
    items: [
      "Creative direction",
      "Campaign concept & development",
      "Social media strategy & channel planning",
      "Social media management",
      "Content calendars & editorial planning",
      "Copywriting for content & social",
      "Photography & videography direction",
      "Graphic design for social & campaigns",
      "Community management & engagement",
      "Content performance analytics & reporting",
    ],
    quote: { text: "Helped us stand out in meaningful ways.", author: "Chewata Awaqi" },
    projectKeywords: ["content", "social media", "campaign", "creative direction", "photography", "video"],
  },
  {
    id: "websites-ecommerce",
    name: "Websites & e-commerce",
    blurb: "Sites and online stores that load fast, read clean, and turn visitors into customers.",
    tags: ["UX/UI", "Development", "E-commerce"],
    body: "We design the interface, build the site or online store, and test it for speed before launch. You get a fast website your team can update, with room to grow.",
    items: [
      "UX/UI design",
      "Website design",
      "Front-end development",
      "Back-end development",
      "E-commerce development",
      "Online store setup",
      "CMS setup & integration",
      "Site performance optimization",
      "Technical SEO foundations",
      "Responsive & mobile design",
      "Ongoing site maintenance",
    ],
    quote: { text: "Fast, clean, and on point. Exactly what we needed.", author: "Dermit" },
    projectKeywords: ["website", "web design", "web platform", "ui/ux", "ux/ui", "e-commerce", "ecommerce", "online store", "product catalog"],
  },
  {
    id: "software-business-systems",
    name: "Custom software & business systems",
    blurb: "Software built around how your business runs, from custom tools to ERP and CRM.",
    tags: ["Custom software", "ERP", "CRM"],
    body: "We build custom software and set up ERP and CRM systems that bring your sales, operations, and customer data into one place, shaped around how your team actually works.",
    items: [
      "Custom software development",
      "Business systems",
      "ERP solutions",
      "CRM solutions",
      "System integration",
      "Ongoing support & maintenance",
    ],
    projectKeywords: ["software", "erp", "crm", "web application", "automation", "inventory", "business system"],
  },
  {
    id: "digital-marketing-brand-management",
    name: "Digital marketing & brand management",
    blurb: "We stay on after launch to grow your reach and keep your brand sharp.",
    tags: ["Digital marketing", "Brand management", "Consulting"],
    body: "We grow your reach with digital marketing, then stay close to keep your brand sharp: refreshing assets, updating guidelines, and adjusting as the business grows.",
    items: [
      "Digital marketing strategy",
      "Performance marketing",
      "Brand management",
      "Brand health audits",
      "Asset updates and refreshes",
      "Brand guideline updates",
      "On-demand design support",
      "Brand training workshops for internal teams",
      "Ongoing strategic consulting",
    ],
    quote: { text: "Unique approach, result-focused every time.", author: "Invo Cash" },
    projectKeywords: ["digital marketing", "performance marketing", "seo", "brand management", "brand support", "marketing"],
  },
];

export const serviceHref = (service: Service) => `/services#${service.id}`;

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Projects whose tags match a service's keywords, in CMS order. */
export function projectsForService<P extends { services: readonly string[] }>(
  service: Service,
  projects: readonly P[],
): P[] {
  // Whole words only, so "erp" doesn't match "enterprise".
  const pattern = new RegExp(
    `(^|[^a-z])(${service.projectKeywords.map(escapeRegExp).join("|")})($|[^a-z])`,
    "i",
  );
  return projects.filter((project) => project.services.some((tag) => pattern.test(tag)));
}
