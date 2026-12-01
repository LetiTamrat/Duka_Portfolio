import "server-only";

import { createClient, type QueryParams } from "next-sanity";

import { apiVersion, dataset, isSanityConfigured, projectId } from "@/sanity/env";

import {
  FALLBACK_CLIENTS,
  FALLBACK_CONTACT,
  FALLBACK_HOME,
  FALLBACK_PROJECTS,
  FALLBACK_TEAM,
} from "./fallback";
import {
  CLIENTS_QUERY,
  CONTACT_QUERY,
  HOME_QUERY,
  PROJECT_QUERY,
  PROJECT_SLUGS_QUERY,
  PROJECTS_QUERY,
  TEAM_QUERY,
} from "./queries";
import type {
  Client,
  CmsImage,
  CmsVideo,
  ContactInfo,
  HomeContent,
  MediaAspect,
  MediaItem,
  PortableTextBlock,
  Project,
  ProjectBlock,
  ProjectCard,
  TeamMember,
} from "./types";

/**
 * Cache policy: every query is tagged with the document types it reads.
 * The Sanity webhook (app/api/revalidate) expires those tags on Publish,
 * so edits go live on the next request. The time-based window is only a
 * safety net in case the webhook isn't configured yet.
 */
const SAFETY_REVALIDATE_SECONDS = 300;

const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published" })
  : null;

async function sanityFetch<T>(query: string, tags: string[], params: QueryParams = {}): Promise<T | null> {
  if (!client) return null;
  try {
    return await client.fetch<T>(query, params, {
      next: { revalidate: SAFETY_REVALIDATE_SECONDS, tags },
    });
  } catch (error) {
    console.error("[cms] Sanity query failed, using fallback content.", error);
    return null;
  }
}

// ── Normalizers: drop half-filled images and empty strings ──────────────────

type RawImage = Partial<CmsImage> | null | undefined;

function img(raw: RawImage): CmsImage | undefined {
  if (!raw?.src || !raw.width || !raw.height) return undefined;
  return { src: raw.src, width: raw.width, height: raw.height, alt: raw.alt ?? undefined, lqip: raw.lqip ?? undefined };
}

type RawCard = Omit<ProjectCard, "cover" | "client"> & {
  cover?: RawImage;
  client?: { name: string; logo?: RawImage } | null;
};

/** Unfilled template values such as "[Project Name]" must never reach the page. */
const isPlaceholder = (value: string) => /^\[.*\]$/.test(value.trim());

function card(raw: RawCard): ProjectCard {
  return {
    ...raw,
    title: isPlaceholder(raw.title) ? (raw.client?.name ?? "Selected project") : raw.title,
    services: raw.services ?? [],
    summary: raw.summary ?? undefined,
    year: raw.year ?? undefined,
    client: raw.client ? { name: raw.client.name, logo: img(raw.client.logo) } : undefined,
    cover: img(raw.cover),
  };
}

const text = (value: string | null | undefined, fallback: string) =>
  value && value.trim() ? value : fallback;

// ── Public API ──────────────────────────────────────────────────────────────

export async function getHome(): Promise<HomeContent> {
  const data = await sanityFetch<{
    highlightsHeading?: string;
    highlights?: RawCard[] | null;
    aboutHeading?: string;
    aboutBody?: string;
  }>(HOME_QUERY, ["homePage", "project", "client"]);
  if (!data) return FALLBACK_HOME;
  return {
    highlightsHeading: text(data.highlightsHeading, FALLBACK_HOME.highlightsHeading),
    highlights: (data.highlights ?? []).filter((p): p is RawCard => !!p?.slug).map(card),
    aboutHeading: text(data.aboutHeading, FALLBACK_HOME.aboutHeading),
    aboutBody: text(data.aboutBody, FALLBACK_HOME.aboutBody),
  };
}

export async function getProjects(): Promise<ProjectCard[]> {
  const data = await sanityFetch<RawCard[]>(PROJECTS_QUERY, ["project", "client"]);
  return data ? data.filter((p) => !!p?.slug).map(card) : FALLBACK_PROJECTS;
}

type RawVideo = { src?: string | null; mimeType?: string | null; poster?: RawImage; alt?: string | null } | null | undefined;

function video(raw: RawVideo): CmsVideo | undefined {
  if (!raw?.src) return undefined;
  return { src: raw.src, mimeType: raw.mimeType ?? undefined, poster: img(raw.poster), alt: raw.alt ?? undefined };
}

type RawMediaItem = { _key: string; kind?: "image" | "video"; image?: RawImage; video?: RawVideo };
type RawBlock =
  | { _key: string; _type: "mediaRow"; aspect?: MediaAspect | null; items?: RawMediaItem[] | null }
  | { _key: string; _type: "textSection"; label?: string | null; heading?: string | null; body?: PortableTextBlock[] | null };

const ASPECTS: MediaAspect[] = ["auto", "16/9", "4/3", "1/1", "4/5"];

function block(raw: RawBlock): ProjectBlock | null {
  if (raw._type === "mediaRow") {
    const items = (raw.items ?? []).flatMap((item): MediaItem[] => {
      if (item.kind === "image") {
        const image = img(item.image);
        return image ? [{ _key: item._key, kind: "image", image }] : [];
      }
      if (item.kind === "video") {
        const v = video(item.video);
        return v ? [{ _key: item._key, kind: "video", video: v }] : [];
      }
      return [];
    });
    if (!items.length) return null;
    const aspect = raw.aspect && ASPECTS.includes(raw.aspect) ? raw.aspect : "auto";
    return { _key: raw._key, _type: "mediaRow", aspect, items: items.slice(0, 3) };
  }
  if (raw._type === "textSection" && raw.heading) {
    return {
      _key: raw._key,
      _type: "textSection",
      label: raw.label ?? undefined,
      heading: raw.heading,
      body: raw.body ?? [],
    };
  }
  return null;
}

export async function getProject(slug: string): Promise<Project | null> {
  if (!client) return FALLBACK_PROJECTS.find((p) => p.slug === slug) ?? null;
  const data = await sanityFetch<
    RawCard & {
      headline?: string | null;
      details?: Project["details"] | null;
      liveUrl?: string | null;
      coverVideo?: RawVideo;
      body?: RawBlock[] | null;
    }
  >(PROJECT_QUERY, ["project", "client"], { slug });
  if (!data) return null;
  return {
    ...card(data),
    headline: data.headline?.trim() || undefined,
    details: (data.details ?? []).filter((d) => d.label),
    liveUrl: data.liveUrl ?? undefined,
    coverVideo: video(data.coverVideo),
    body: (data.body ?? []).map(block).filter((b): b is ProjectBlock => !!b),
  };
}

/** A project enters Google once it has real case-study content, not just a one-liner. */
export const isCaseStudyReady = (project: Project) => project.details.length > 0 || project.body.length > 0;

export async function getProjectSlugs(): Promise<string[]> {
  const data = await sanityFetch<string[]>(PROJECT_SLUGS_QUERY, ["project"]);
  return data ?? FALLBACK_PROJECTS.map((p) => p.slug);
}

export async function getClients(): Promise<Client[]> {
  const data = await sanityFetch<(Omit<Client, "logo"> & { logo?: RawImage })[]>(CLIENTS_QUERY, ["client"]);
  if (!data) return FALLBACK_CLIENTS;
  return data.map((c) => ({ ...c, website: c.website ?? undefined, logo: img(c.logo) }));
}

export async function getTeam(): Promise<TeamMember[]> {
  const data = await sanityFetch<(Omit<TeamMember, "photo"> & { photo?: RawImage })[]>(TEAM_QUERY, ["teamMember"]);
  if (!data) return FALLBACK_TEAM;
  return data.map((m) => ({ ...m, role: (m.role ?? "").trim(), group: m.group ?? undefined, photo: img(m.photo) }));
}

export async function getContact(): Promise<ContactInfo> {
  const data = await sanityFetch<Partial<ContactInfo>>(CONTACT_QUERY, ["contactPage"]);
  if (!data) return FALLBACK_CONTACT;
  const phones = (data.phones ?? []).filter(Boolean);
  const socials = (data.socials ?? []).filter((s) => s?.label && s?.url);
  return {
    introHeading: text(data.introHeading, FALLBACK_CONTACT.introHeading),
    introSub: text(data.introSub, FALLBACK_CONTACT.introSub),
    directHeading: text(data.directHeading, FALLBACK_CONTACT.directHeading),
    directBody: text(data.directBody, FALLBACK_CONTACT.directBody),
    phones: phones.length ? phones : FALLBACK_CONTACT.phones,
    email: text(data.email, FALLBACK_CONTACT.email),
    socials: socials.length ? socials : FALLBACK_CONTACT.socials,
  };
}

/** "+251 905 093 496" → "tel:+251905093496" */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
