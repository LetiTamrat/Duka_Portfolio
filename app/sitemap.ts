import type { MetadataRoute } from "next";

import { getProject, getProjectSlugs, isCaseStudyReady } from "@/lib/cms/api";
import { absoluteUrl } from "@/lib/site";

const STATIC_PATHS = ["/", "/about", "/how-we-work", "/services", "/work", "/contact"];

/**
 * Lists only pages meant for search. Static pages omit lastModified on purpose:
 * stamping them with the build date would tell Google they change when they don't.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getProjectSlugs();
  const projects = await Promise.all(slugs.map(getProject));

  return [
    ...STATIC_PATHS.map((path) => ({ url: absoluteUrl(path) })),
    ...projects.flatMap((p) =>
      p && isCaseStudyReady(p)
        ? [
            {
              url: absoluteUrl(`/work/${p.slug}`),
              lastModified: p._updatedAt,
              images: p.cover ? [p.cover.src] : undefined,
            },
          ]
        : [],
    ),
  ];
}
