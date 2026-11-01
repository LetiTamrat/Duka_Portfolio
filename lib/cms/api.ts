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
  ContactInfo,
  HomeContent,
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

function card(raw: RawCard): ProjectCard {
  return {
    ...raw,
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

export async function getProject(slug: string): Promise<Project | null> {
  if (!client) return FALLBACK_PROJECTS.find((p) => p.slug === slug) ?? null;
  const data = await sanityFetch<
    RawCard & {
      details: Project["details"];
      liveUrl?: string;
      body: (ProjectBlock & { images?: RawImage[] })[];
    }
  >(PROJECT_QUERY, ["project", "client"], { slug });
  if (!data) return null;
  return {
    ...card(data),
    details: data.details ?? [],
    liveUrl: data.liveUrl ?? undefined,
    body: (data.body ?? []).map((block) =>
      block._type === "gallery"
        ? { ...block, images: (block.images ?? []).map(img).filter((i): i is CmsImage => !!i) }
        : block,
    ),
  };
}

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
  return data.map((m) => ({ ...m, photo: img(m.photo) }));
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
