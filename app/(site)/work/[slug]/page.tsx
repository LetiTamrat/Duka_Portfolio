import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Reveal } from "@/components/motion/Reveal";
import { CtaSection } from "@/components/site/CtaSection";
import { JsonLd } from "@/components/site/JsonLd";
import { RichText } from "@/components/site/RichText";
import { Arrow, ArrowUpRight } from "@/components/site/ui";
import { LoopVideo, MediaRow } from "@/components/work/MediaRow";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { getProject, getProjects, getProjectSlugs, isCaseStudyReady } from "@/lib/cms/api";
import type { Project, ProjectBlock, ProjectCard } from "@/lib/cms/types";
import { breadcrumbSchema, pageMetadata, providerRef } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

// New projects published in the CMS render on first visit, then get cached.
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = await getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: projectTitle(project),
    description: projectDescription(project),
    path: `/work/${project.slug}`,
    image: project.cover && { url: shareImage(project.cover.src), alt: project.cover.alt ?? project.title },
    // Placeholder pages stay out of search until the case study is written.
    noindex: !isCaseStudyReady(project),
  });
}

/** The client's name, unless the project title already says it. */
const distinctClient = (project: ProjectCard) =>
  project.client?.name !== project.title ? project.client?.name : undefined;

function projectTitle(project: Project) {
  if (project.headline) return project.headline;
  return [project.title, distinctClient(project), project.services[0]].filter(Boolean).join(": ");
}

function projectDescription(project: Project) {
  const work = project.services.join(", ") || "Digital systems and market positioning";
  const context = `${work} for ${project.client?.name ?? project.title} by Duka, a business growth and digital solutions partner in Addis Ababa.`;
  return project.summary ? `${project.summary} ${context}` : context;
}

/** Sanity CDN crop at the size social networks expect. */
const shareImage = (src: string) => `${src}?w=1200&h=630&fit=crop&auto=format`;

/** Wide media container: slightly wider than the text column, like the reference. */
const MEDIA_WRAP = "mx-auto w-full max-w-[90rem] px-4 md:px-8";

function Block({ block }: { block: ProjectBlock }) {
  if (block._type === "mediaRow") {
    return (
      <Reveal className={MEDIA_WRAP}>
        <MediaRow items={block.items} aspect={block.aspect} />
      </Reveal>
    );
  }

  return (
    <section className="container-x studio-grid py-12 md:py-20">
      <p className="font-display text-sm uppercase tracking-wide">{block.label}</p>
      <Reveal>
        <h2 className="max-w-3xl text-[clamp(1.75rem,3vw,2.5rem)]">{block.heading}</h2>
        <RichText value={block.body} className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70" />
      </Reveal>
    </section>
  );
}

function SiblingLink({ project, dir }: { project: ProjectCard; dir: "prev" | "next" }) {
  const next = dir === "next";
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group flex flex-col gap-3 py-8 md:py-10 ${next ? "items-end text-right" : "items-start"}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 font-display text-xs uppercase tracking-wide text-canvas transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
        {!next && <Arrow className="rotate-180" />}
        {next ? "Next project" : "Previous project"}
        {next && <Arrow />}
      </span>
      <span className="font-hero text-[clamp(1.6rem,3.4vw,3rem)] leading-none tracking-[-0.05em] transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
        {project.title}
      </span>
      {distinctClient(project) && (
        <span className="font-mono text-xs uppercase text-ink/50">{project.client?.name}</span>
      )}
    </Link>
  );
}

export default async function ProjectPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const [project, all] = await Promise.all([getProject(slug), getProjects()]);
  if (!project) notFound();

  const index = all.findIndex((p) => p.slug === project.slug);
  const hasSiblings = index !== -1 && all.length > 1;
  const prev = hasSiblings ? all[(index - 1 + all.length) % all.length] : null;
  const next = hasSiblings ? all[(index + 1) % all.length] : null;
  const client = distinctClient(project);
  const tags = [client, ...project.services].filter((t): t is string => !!t);

  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "CreativeWork",
            "@id": `${absoluteUrl(`/work/${project.slug}`)}#project`,
            name: project.headline ?? project.title,
            description: projectDescription(project),
            url: absoluteUrl(`/work/${project.slug}`),
            image: project.cover?.src,
            creator: providerRef,
            dateCreated: project.year && /^\d{4}$/.test(project.year) ? project.year : undefined,
            dateModified: project._updatedAt,
            keywords: project.services.join(", ") || undefined,
            sourceOrganization: project.client && { "@type": "Organization", name: project.client.name },
          },
          breadcrumbSchema([
            { name: "Work", path: "/work" },
            { name: project.title, path: `/work/${project.slug}` },
          ]),
        ]}
      />
      {/* ── Headline + facts + tags ──────────────────────────── */}
      <section className="container-x pb-14 pt-32 md:pb-20 md:pt-40">
        <Link
          href="/work"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase text-ink/55 transition-colors hover:text-ink"
        >
          <Arrow className="rotate-180 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1" />
          All work
        </Link>

        <Reveal className="mt-8">
          <h1 className="max-w-4xl text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.1]">
            {project.headline ?? project.title}
          </h1>
          {(client || project.year) && (
            <p className="mt-4 font-mono text-sm text-ink/55">
              ({[client, project.year].filter(Boolean).join(" · ")})
            </p>
          )}
        </Reveal>

        <Reveal delay={0.1} className="mt-10 max-w-4xl">
          {project.details.length > 0 ? (
            <dl className="flex flex-col gap-5">
              {project.details.map((d) => (
                <div key={d._key}>
                  <dt className="font-display text-[15px] font-medium">{d.label}</dt>
                  <dd className="mt-1">
                    <RichText value={d.value} className="gap-2 text-[15px] leading-relaxed text-ink/70" />
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            project.summary && <p className="text-lg leading-relaxed text-ink/70">{project.summary}</p>
          )}
        </Reveal>

        <Reveal delay={0.15} className="mt-10">
          <ul className="flex flex-wrap items-center gap-2">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full border border-ink px-3 py-1 font-display text-xs">
                {tag}
              </li>
            ))}
            {project.liveUrl && (
              <li>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 font-display text-xs text-canvas transition-colors duration-300 hover:bg-accent hover:text-ink"
                >
                  Visit site
                  <ArrowUpRight />
                </a>
              </li>
            )}
          </ul>
        </Reveal>
      </section>

      {/* ── Top media: video, else cover ─────────────────────── */}
      <Reveal className={MEDIA_WRAP}>
        <div className="relative aspect-[4/3] overflow-hidden bg-ink/5 md:aspect-[4/3] lg:aspect-[16/10]">
          {project.coverVideo ? (
            <LoopVideo
              video={{ ...project.coverVideo, poster: project.coverVideo.poster ?? project.cover }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <ProjectVisual project={project} sizes="(min-width: 1440px) 1376px, 100vw" priority />
          )}
        </div>
      </Reveal>

      {/* ── Page sections: image rows + text, in editor order ── */}
      {project.body.length > 0 && (
        <div className="flex flex-col gap-4 pt-4">
          {/* Image rows sit tight like a gallery; text sections carry their own padding. */}
          {project.body.map((block) => (
            <Block key={block._key} block={block} />
          ))}
        </div>
      )}

      {/* ── Previous / next ──────────────────────────────────── */}
      {prev && next && (
        <nav aria-label="More projects" className="container-x pt-24 md:pt-36">
          <div className="grid grid-cols-2 gap-6 border-y border-ink">
            <SiblingLink project={prev} dir="prev" />
            <SiblingLink project={next} dir="next" />
          </div>
        </nav>
      )}

      <CtaSection headline="Want results like these? Get in touch." />
    </>
  );
}
