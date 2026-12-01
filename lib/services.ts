/**
 * What Duka offers: six services under three pillars. One list feeds the home
 * page "What we do" rows, the Services page sections, the footer links, and
 * the structured data.
 */

export const PILLARS = [
  { id: "systems", name: "Digital Systems & Platforms", outcome: "Operate smarter." },
  { id: "positioning", name: "Market Positioning & Visual Presence", outcome: "Stand out clearly." },
  { id: "growth", name: "Audience Storytelling & Customer Growth", outcome: "Win more customers." },
] as const;

export type PillarId = (typeof PILLARS)[number]["id"];

export type Service = {
  /** Anchor on the Services page: /services#<id>. Kept stable so old links still land. */
  id: string;
  /** Which of the three pillars the service sits under. */
  pillar: PillarId;
  name: string;
  /** One line for the home page row. */
  blurb: string;
  /** Three chips for the home page row. */
  tags: readonly string[];
  /** The business result, shown above the description on the Services page. */
  outcome: string;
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
    id: "software-business-systems",
    pillar: "systems",
    name: "Custom Business Systems",
    blurb:
      "Eliminate manual bottlenecks with tailored business systems built around how your team actually works, bringing sales, operations, and customer data into one reliable place.",
    tags: ["Custom software", "Operational systems", "Integration"],
    outcome: "Streamline operations and scale without manual bottlenecks.",
    body: "We build tailored business systems that bring your sales, operations, inventory, and customer records into one reliable hub, shaped around how your organization actually runs.",
    items: [
      "Custom software engineering",
      "Internal operational systems",
      "Sales & customer management systems",
      "Resource & workflow management systems",
      "System integration",
      "Ongoing technical support & maintenance",
    ],
    projectKeywords: [
      "software",
      "erp",
      "crm",
      "web application",
      "automation",
      "inventory",
      "business system",
      "enterprise software",
      "voice ai",
      "conversational ai",
    ],
  },
  {
    id: "websites-ecommerce",
    pillar: "systems",
    name: "Web Platforms & Online Storefronts",
    blurb:
      "Turn online visitors into paying customers with fast, clean, search-ready websites and online stores engineered for conversion and effortless management.",
    tags: ["UX/UI", "Web engineering", "E-commerce"],
    outcome: "Turn your digital presence into a 24/7 sales and lead engine.",
    body: "We design intuitive interfaces and engineer fast, conversion-focused websites and online stores tested for speed and search visibility, giving your team a dependable platform that's easy to update and built to scale.",
    items: [
      "UX/UI design",
      "Custom website design",
      "Front-end development",
      "Back-end development",
      "E-commerce development",
      "Online store setup",
      "CMS setup & integration",
      "Site speed & performance optimization",
      "Technical SEO foundations",
      "Responsive & mobile engineering",
      "Ongoing platform maintenance",
    ],
    quote: { text: "Fast, clean, and on point. Exactly what we needed.", author: "Dermit" },
    projectKeywords: [
      "website",
      "web design",
      "web platform",
      "ui/ux",
      "ux/ui",
      "e-commerce",
      "ecommerce",
      "online store",
      "product catalog",
    ],
  },
  {
    id: "brand-strategy-positioning",
    pillar: "positioning",
    name: "Market Positioning & Strategic Clarity",
    blurb:
      "Compete on value, not price. We clarify who you serve, why customers should choose you, and how your company claims its distinct space in crowded markets.",
    tags: ["Positioning", "Naming", "Research"],
    outcome: "Stand apart in crowded markets and attract higher-value customers.",
    body: "Growth accelerates when customers immediately understand why you matter. Backed by market and audience research, we define who you serve, what sets your offer apart, and the exact language that earns customer conviction.",
    items: [
      "Market positioning",
      "Company & product naming",
      "Voice & messaging tone",
      "Company story & commercial narrative",
      "Competitive landscape analysis",
      "Audience & market research",
      "Offering & portfolio architecture",
    ],
    quote: { text: "Captured who we are perfectly. Duka really listened.", author: "Startup Garage" },
    projectKeywords: ["brand strategy", "branding strategy", "strategy & brand", "positioning", "naming", "brand building"],
  },
  {
    id: "visual-identity-brand-systems",
    pillar: "positioning",
    name: "Visual Systems & Company Presentation",
    blurb:
      "Earn instant credibility across every digital and physical touchpoint with a memorable visual identity and practical rules your team can apply consistently.",
    tags: ["Identity systems", "Guidelines", "Design assets"],
    outcome: "Command instant trust across every digital and physical touchpoint.",
    body: "We translate your strategic positioning into an unmistakable visual identity and practical usage guidelines, equipping your team with cohesive templates and rules so your company looks sharp, credible, and consistent everywhere.",
    items: [
      "Logo & mark design",
      "Complete visual identity design",
      "Visual guidelines documentation",
      "Design system architecture",
      "Typography system & type pairing",
      "Color palette & usage rules",
      "Icon & illustration system",
      "Reusable asset library & templates",
      "Application standards (print, digital, environmental)",
      "Photography & imagery direction",
    ],
    quote: { text: "Iterated until it was perfect. Couldn't be happier.", author: "Zemenay Tech" },
    projectKeywords: [
      "visual identity",
      "brand identity",
      "brand guidelines",
      "visual guidelines",
      "logo",
      "design system",
      "packaging",
      "company presentation",
    ],
  },
  {
    id: "creative-direction-content",
    pillar: "growth",
    name: "Creative Direction & Audience Storytelling",
    blurb:
      "Capture attention and build lasting loyalty through purposeful campaigns, original visuals, and consistent storytelling that keeps your company top of mind.",
    tags: ["Campaigns", "Content production", "Social channels"],
    outcome: "Capture attention, nurture community, and stay top of mind.",
    body: "We shape creative campaigns and produce a consistent stream of high-craft storytelling written, filmed, photographed, and designed in-house, while actively engaging your audience and tracking what drives real response.",
    items: [
      "Creative direction",
      "Campaign concept & execution",
      "Social channel strategy & planning",
      "Social presence management",
      "Editorial calendars & content planning",
      "Copywriting for campaigns & social channels",
      "Photography & videography direction",
      "Visual design for campaigns & social platforms",
      "Community engagement & management",
      "Audience performance analytics & reporting",
    ],
    quote: { text: "Helped us stand out in meaningful ways.", author: "Chewata Awaqi" },
    projectKeywords: [
      "content",
      "social media",
      "social channel",
      "campaign",
      "creative direction",
      "storytelling",
      "photography",
      "video",
    ],
  },
  {
    id: "digital-marketing-brand-management",
    pillar: "growth",
    name: "Customer Acquisition & Growth Advisory",
    blurb:
      "Keep momentum compounding long after launch. We expand your reach, drive qualified leads, and continuously refine your market presence as your business scales.",
    tags: ["Demand generation", "Ongoing stewardship", "Consulting"],
    outcome: "Generate consistent demand, expand reach, and keep your presence sharp as you scale.",
    body: "We pair data-driven customer acquisition campaigns with ongoing strategic stewardship, helping you win new business, keep your visual assets current, align internal teams, and adapt seamlessly as your company grows.",
    items: [
      "Digital growth strategy",
      "Performance acquisition campaigns",
      "Ongoing identity & asset stewardship",
      "Market presence health audits",
      "Asset updates and visual refreshes",
      "Guideline updates as you expand",
      "On-demand design support",
      "Internal team alignment workshops",
      "Ongoing strategic consulting",
    ],
    quote: { text: "Unique approach, result-focused every time.", author: "Invo Cash" },
    projectKeywords: [
      "digital marketing",
      "performance marketing",
      "seo",
      "brand management",
      "brand support",
      "ongoing support",
      "marketing",
      "customer acquisition",
      "demand generation",
    ],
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

/** The services under each pillar, in list order. */
export const SERVICES_BY_PILLAR = PILLARS.map((pillar) => ({
  ...pillar,
  services: SERVICES.filter((service) => service.pillar === pillar.id),
}));
