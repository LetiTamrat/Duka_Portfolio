/** Shapes the frontend renders — identical whether data comes from Sanity or the fallback. */

export type CmsImage = {
  src: string;
  width: number;
  height: number;
  alt?: string;
  lqip?: string;
};

export type Client = {
  _id: string;
  name: string;
  logo?: CmsImage;
  website?: string;
};

export type TeamMember = {
  _id: string;
  name: string;
  role: string;
  photo?: CmsImage;
};

export type ProjectCard = {
  _id: string;
  title: string;
  slug: string;
  client?: { name: string; logo?: CmsImage };
  year?: string;
  services: string[];
  summary?: string;
  cover?: CmsImage;
};

export type ProjectBlock =
  | { _key: string; _type: "gallery"; images: CmsImage[] }
  | { _key: string; _type: "textSection"; label?: string; heading: string; body?: string };

export type Project = ProjectCard & {
  details: { _key: string; label: string; value: string }[];
  liveUrl?: string;
  body: ProjectBlock[];
};

export type HomeContent = {
  highlightsHeading: string;
  highlights: ProjectCard[];
  aboutHeading: string;
  aboutBody: string;
};

export type ContactInfo = {
  introHeading: string;
  introSub: string;
  directHeading: string;
  directBody: string;
  phones: string[];
  email: string;
  socials: { label: string; url: string }[];
};
