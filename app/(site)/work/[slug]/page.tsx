import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Reveal } from "@/components/motion/Reveal";
import { CtaSection } from "@/components/site/CtaSection";
import { Arrow, ArrowUpRight } from "@/components/site/ui";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { getProject, getProjects, getProjectSlugs } from "@/lib/cms/api";
import type { CmsImage, ProjectBlock } from "@/lib/cms/types";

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
  const name = project.client ? `${project.title} — ${project.client.name}` : project.title;
  return {
    title: name,
    description: project.summary,
    openGraph: project.cover ? { images: [{ url: project.cover.src }] } : undefined,
  };
}

const GALLERY_COLS = ["", "grid-cols-1", "md:grid-cols-2", "md:grid-cols-3"] as const;

function GalleryImage({ image, sizes }: { image: CmsImage; sizes: string }) {
  return (
    <Image
      src={image.src}
      alt={image.alt ?? ""}
      width={image.width}
      height={image.height}
      sizes={sizes}
      placeholder={image.lqip ? "blur" : "empty"}
      blurDataURL={image.lqip}
      className="h-full w-full object-cover"
    />
  );
}

function Block({ block }: { block: ProjectBlock }) {
  if (block._type === "gallery") {
    const count = Math.min(Math.max(block.images.length, 1), 3) as 1 | 2 | 3;
    if (!block.images.length) return null;
    return (
      <Reveal className="mx-auto w-full max-w-[90rem] px-4 md:px-8">
        <div className={`grid gap-4 ${GALLERY_COLS[count]}`}>
          {block.images.map((image, i) => (
            <div key={`${image.src}-${i}`} className="overflow-hidden bg-ink/5">
              <GalleryImage image={image} sizes={count === 1 ? "100vw" : `(min-width: 768px) ${Math.round(100 / count)}vw, 100vw`} />
            </div>
          ))}
        </div>
      </Reveal>
    );
  }

  return (
    <section className="container-x studio-grid py-10 md:py-16">
      <p className="font-display text-sm uppercase tracking-wide">{block.label}</p>
      <Reveal>
        <h2 className="max-w-3xl text-[clamp(1.75rem,3vw,2.5rem)]">{block.heading}</h2>
        {block.body && (
          <p className="mt-6 max-w-2xl whitespace-pre-line text-lg leading-relaxed text-ink/65">
            {block.body}
          </p>
        )}
      </Reveal>
    </section>
  );
}

export default async function ProjectPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const [project, all] = await Promise.all([getProject(slug), getProjects()]);
  if (!project) notFound();

  const index = all.findIndex((p) => p.slug === project.slug);
  const next = all.length > 1 ? all[(index + 1) % all.length] : null;
  const tags = [project.client?.name, ...project.services].filter((t): t is string => !!t);

  return (
    <>
      {/* ── Title + facts ────────────────────────────────────── */}
      <section className="container-x pb-14 pt-32 md:pb-20 md:pt-40">
        <Link
          href="/work"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase text-ink/55 transition-colors hover:text-ink"
        >
          <Arrow className="rotate-180 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1" />
          All work
        </Link>

        <Reveal className="mt-8">
          <h1 className="max-w-4xl text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.08]">
            {project.title}
          </h1>
          {(project.client || project.year) && (
            <p className="mt-4 font-mono text-sm text-ink/55">
              ({[project.client?.name, project.year].filter(Boolean).join(" · ")})
            </p>
          )}
        </Reveal>

        <Reveal delay={0.1} className="mt-10 max-w-3xl">
          {project.details.length > 0 ? (
            <dl className="flex flex-col gap-5">
              {project.details.map((d) => (
                <div key={d._key}>
                  <dt className="font-display text-[15px] font-medium">{d.label}</dt>
                  <dd className="mt-1 whitespace-pre-line text-[15px] leading-relaxed text-ink/70">
                    {d.value}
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

      {/* ── Cover ────────────────────────────────────────────── */}
      <Reveal className="mx-auto w-full max-w-[90rem] px-4 md:px-8">
        <div className="relative aspect-[4/3] overflow-hidden bg-ink/5 md:aspect-[16/9]">
          <ProjectVisual project={project} sizes="100vw" priority />
        </div>
      </Reveal>

      {/* ── Case study body ──────────────────────────────────── */}
      {project.body.length > 0 && (
        <div className="flex flex-col gap-4 pt-4 md:gap-4">
          {project.body.map((block) => (
            <Block key={block._key} block={block} />
          ))}
        </div>
      )}

      {/* ── Next project ─────────────────────────────────────── */}
      {next && next.slug !== project.slug && (
        <section className="container-x pt-24 md:pt-36">
          <Link href={`/work/${next.slug}`} className="group block border-y border-ink py-8 md:py-10">
            <p className="font-mono text-xs uppercase text-ink/55">Next project</p>
            <div className="mt-3 flex items-center justify-between gap-6">
              <p className="font-hero text-[clamp(2rem,5vw,4rem)] leading-none tracking-[-0.05em] transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
                {next.title}
                {next.client && <span className="text-ink/35"> — {next.client.name}</span>}
              </p>
              <Arrow className="shrink-0 text-3xl transition-[transform,color] duration-500 ease-out-expo group-hover:translate-x-1 group-hover:text-accent" />
            </div>
          </Link>
        </section>
      )}

      <CtaSection headline="Want results like these? Get in touch." />
    </>
  );
}
