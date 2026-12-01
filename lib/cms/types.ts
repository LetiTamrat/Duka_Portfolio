/** Shapes the frontend renders — identical whether data comes from Sanity or the fallback. */
import type { PortableTextBlock } from "next-sanity";

export type { PortableTextBlock };

export type CmsImage = {
  src: string;
  width: number;
  height: number;
  alt?: string;
  lqip?: string;
};

export type CmsVideo = {
  src: string;
  mimeType?: string;
  poster?: CmsImage;
  alt?: string;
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
  /** About page group: one of TEAM_GROUPS' ids. */
  group?: string;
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
  _updatedAt?: string;
};

export type MediaItem =
  | { _key: string; kind: "image"; image: CmsImage }
  | { _key: string; kind: "video"; video: CmsVideo };

/** "auto" or a CSS aspect-ratio like "16/9". */
export type MediaAspect = "auto" | "16/9" | "4/3" | "1/1" | "4/5";

export type ProjectBlock =
  | { _key: string; _type: "mediaRow"; aspect: MediaAspect; items: MediaItem[] }
  | { _key: string; _type: "textSection"; label?: string; heading: string; body: PortableTextBlock[] };

export type Project = ProjectCard & {
  headline?: string;
  details: { _key: string; label: string; value: PortableTextBlock[] }[];
  liveUrl?: string;
  coverVideo?: CmsVideo;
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
