import type { Metadata } from "next";

import type { ContactInfo } from "@/lib/cms/types";
import {
  SITE_ALTERNATE_NAMES,
  SITE_CITY,
  SITE_COUNTRY,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "@/lib/site";

type PageMetadataInput = {
  /** Page title; the root layout appends " | Duka Branding Agency". */
  title: string;
  /** Use the title exactly as given, without the brand suffix. */
  absoluteTitle?: boolean;
  description: string;
  /** Root-relative path, used as the canonical URL. */
  path: string;
  /** Replaces the default share image. */
  image?: { url: string; alt?: string };
  noindex?: boolean;
};

/**
 * A page's own openGraph block replaces the root layout's, which drops the image
 * from app/opengraph-image.tsx, so every page has to name it explicitly.
 */
const DEFAULT_SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}: We're different, you should be too.`,
};

/** Title, description, canonical, and share tags for one page. */
export function pageMetadata({ title, description, path, image, noindex, absoluteTitle }: PageMetadataInput): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const images = [image ?? DEFAULT_SHARE_IMAGE];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

// ── Structured data ─────────────────────────────────────────────────────────

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const organizationRef = { "@id": ORGANIZATION_ID };

/** Keep only real profile URLs, without tracking parameters. */
const profileUrl = (url: string) => {
  try {
    const { protocol, origin, pathname } = new URL(url);
    return protocol === "https:" || protocol === "http:" ? `${origin}${pathname}` : null;
  } catch {
    return null;
  }
};

const e164 = (phone: string) => phone.replace(/[^\d+]/g, "");

/** Organization + WebSite: who Duka is, present on every public page. */
export function siteSchema(contact: ContactInfo) {
  return [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      alternateName: SITE_ALTERNATE_NAMES,
      url: absoluteUrl("/"),
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/graphics/Logo.png"),
        width: 3150,
        height: 1091,
      },
      description: SITE_DESCRIPTION,
      email: contact.email,
      telephone: contact.phones[0] && e164(contact.phones[0]),
      address: { "@type": "PostalAddress", addressLocality: SITE_CITY, addressCountry: SITE_COUNTRY },
      contactPoint: contact.phones.map((phone) => ({
        "@type": "ContactPoint",
        telephone: e164(phone),
        email: contact.email,
        contactType: "sales",
      })),
      sameAs: contact.socials.map((s) => profileUrl(s.url)).filter(Boolean),
      knowsAbout: [
        "Brand strategy",
        "Brand identity design",
        "Brand guidelines",
        "Content creation",
        "Social media marketing",
        "Website development",
      ],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE_NAME,
      alternateName: SITE_ALTERNATE_NAMES,
      url: absoluteUrl("/"),
      publisher: organizationRef,
      inLanguage: "en",
    },
  ];
}

/** A typed page node linked back to the site and the organization. */
export function webPageSchema(
  type: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage",
  { name, description, path }: { name: string; description: string; path: string },
) {
  return {
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: { "@id": WEBSITE_ID },
    about: organizationRef,
    inLanguage: "en",
  };
}

/** Home → … → current page. The Home crumb is added automatically. */
export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export const providerRef = organizationRef;
