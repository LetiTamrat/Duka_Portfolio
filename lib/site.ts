/** Site-wide identity used by metadata, the sitemap, and structured data. */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://duka.agency").replace(/\/$/, "");
export const SITE_NAME = "Duka Branding Agency";

/** Other names people search for; helps Google tell Duka from unrelated "Duka" brands. */
export const SITE_ALTERNATE_NAMES = ["Duka", "Duka Creatives"];

/** Home page title: the brand leads, since "| Duka Branding Agency" after "…Agency" would repeat itself. */
export const SITE_TITLE = `${SITE_NAME} | Branding & Web Design in Addis Ababa`;

export const SITE_DESCRIPTION =
  "Duka is an independent branding, creative, and digital solutions agency in Addis Ababa, Ethiopia. We build brands, websites, and software that help businesses grow.";

export const SITE_CITY = "Addis Ababa";
/** ISO 3166 country code. */
export const SITE_COUNTRY = "ET";

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();
