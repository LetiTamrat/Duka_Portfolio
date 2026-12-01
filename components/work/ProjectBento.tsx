import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import { ArrowUpRight } from "@/components/site/ui";
import type { ProjectCard } from "@/lib/cms/types";

import { ProjectVisual } from "./ProjectVisual";

type Size = "big" | "wide" | "small";

/**
 * Each group of four fills a 4×2 grid: a big square, a wide tile on top
 * right, and two small tiles under it. A shorter last group shares one row.
 */
function layout(index: number, total: number): Size {
  const groupStart = index - (index % 4);
  const inGroup = Math.min(4, total - groupStart);
  const pos = index % 4;
  if (inGroup === 4) return pos === 0 ? "big" : pos === 1 ? "wide" : "small";
  if (inGroup === 3) return pos === 0 ? "wide" : "small";
  return "wide";
}

/** Grid placement per size; a lone tile in a short group spans the full row. */
function spanClass(size: Size, index: number, total: number) {
  const groupStart = index - (index % 4);
  const inGroup = Math.min(4, total - groupStart);
  if (size === "big") return "md:col-span-2 md:row-span-2";
  if (size === "wide") return inGroup === 1 ? "md:col-span-4" : "md:col-span-2";
  return "md:col-span-1";
}

const SIZES: Record<Size, string> = {
  big: "(min-width: 768px) 50vw, 100vw",
  wide: "(min-width: 768px) 50vw, 100vw",
  small: "(min-width: 768px) 25vw, 100vw",
};

function Tile({ project, size, priority }: { project: ProjectCard; size: Size; priority?: boolean }) {
  // Skip the client when the project is named after them.
  const client = project.client?.name !== project.title ? project.client?.name : undefined;
  const tags = [client, ...project.services].filter(Boolean) as string[];
  const big = size === "big";

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group relative block aspect-[4/3] h-full overflow-hidden bg-ink md:aspect-auto"
    >
      <ProjectVisual
        project={project}
        sizes={SIZES[size]}
        priority={priority}
        className="transition-transform duration-1000 ease-out-expo group-hover:scale-[1.04]"
      />

      {/* Fade behind the caption so text reads on any cover. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[85%] bg-gradient-to-t from-ink/95 via-ink/65 to-transparent"
      />

      <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-canvas text-ink transition-colors duration-300 group-hover:bg-accent md:right-5 md:top-5">
        <ArrowUpRight />
        <span className="sr-only">View project</span>
      </span>

      <div className="absolute inset-x-0 bottom-0 p-5 text-canvas md:p-6 lg:p-7">
        <h3
          className={`leading-tight ${
            big ? "text-[clamp(1.6rem,2.6vw,2.4rem)]" : "text-[clamp(1.25rem,1.7vw,1.6rem)]"
          }`}
        >
          {project.title}
        </h3>
        {tags.length > 0 && (
          <p className={`mt-2 font-mono text-[11px] uppercase text-canvas/70 ${big ? "" : "line-clamp-1"}`}>
            {tags.join(" · ")}
          </p>
        )}
        {project.summary && size !== "small" && (
          <p
            className={`mt-3 max-w-xl text-[15px] leading-relaxed text-canvas/80 ${
              big ? "line-clamp-3" : "line-clamp-2"
            }`}
          >
            {project.summary}
          </p>
        )}
      </div>
    </Link>
  );
}

/** Highlighted projects as a bento grid of cover tiles with captions. */
export function ProjectBento({ projects }: { projects: ProjectCard[] }) {
  return (
    <ul className="grid gap-3 md:auto-rows-[15rem] md:grid-cols-4 md:gap-4 lg:auto-rows-[18rem]">
      {projects.map((project, i) => {
        const size = layout(i, projects.length);
        return (
          <li key={project._id} className={spanClass(size, i, projects.length)}>
            <Reveal delay={(i % 4) * 0.08} y={24} className="h-full">
              <Tile project={project} size={size} priority={i === 0} />
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
