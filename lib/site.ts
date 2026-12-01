/** Site-wide identity used by metadata, the sitemap, and structured data. */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://duka.agency").replace(/\/$/, "");
export const SITE_NAME = "Duka";

/** What Duka is, in one line: shown next to the name where there's room. */
export const SITE_DESCRIPTOR = "Business Growth & Digital Solutions Partner | Addis Ababa, Ethiopia";

/** Other names people search for; helps Google tell Duka from unrelated "Duka" brands. */
export const SITE_ALTERNATE_NAMES = ["Duka Creatives", "Duka Branding Agency"];

/** Home page title: the brand leads, so the " | Duka" suffix isn't added. */
export const SITE_TITLE = `${SITE_NAME} | Digital Systems, Market Positioning & Customer Growth Partner`;

export const SITE_DESCRIPTION =
  "Duka helps businesses achieve their goals through custom business systems, high-converting web platforms, distinctive market positioning, and customer acquisition in Addis Ababa and beyond.";

export const SITE_CITY = "Addis Ababa";
/** ISO 3166 country code. */
export const SITE_COUNTRY = "ET";

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();
