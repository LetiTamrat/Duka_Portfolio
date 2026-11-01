import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import { Arrow } from "@/components/site/ui";
import type { ProjectCard } from "@/lib/cms/types";

import { ProjectVisual } from "./ProjectVisual";

/** Pairs alternate wide/narrow so the grid reads as a staggered wall. */
const ROW_LAYOUTS = ["md:grid-cols-[3fr_2fr]", "md:grid-cols-[2fr_3fr]"] as const;

function ProjectTile({ project, priority }: { project: ProjectCard; priority?: boolean }) {
  // Skip the client when the project is named after them.
  const client = project.client?.name !== project.title ? project.client?.name : undefined;
  const tags = [client, ...project.services].filter(Boolean);

  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink/5 md:aspect-auto md:h-[30rem] lg:h-[36rem]">
        <ProjectVisual
          project={project}
          priority={priority}
          sizes="(min-width: 768px) 60vw, 100vw"
          className="transition-transform duration-1000 ease-out-expo group-hover:scale-[1.04]"
        />

        {/* Hover overlay (desktop): name + view pill on top, tags along the bottom */}
        <div className="absolute inset-0 hidden flex-col justify-between bg-ink/55 p-6 text-canvas opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 md:flex">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-[clamp(1.5rem,2.4vw,2.25rem)] leading-tight">{project.title}</h3>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 font-display text-xs uppercase tracking-wide">
              View
              <Arrow />
            </span>
          </div>
          <ul className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-canvas/70 px-3 py-1 font-display text-xs"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Caption (mobile) */}
      <div className="mt-4 md:hidden">
        <h3 className="text-2xl">{project.title}</h3>
        <p className="mt-1 font-mono text-xs uppercase text-ink/55">
          {tags.join(" · ")}
        </p>
      </div>
    </Link>
  );
}

/** Portfolio wall: staggered image pairs with reveal-on-hover details. */
export function ProjectGrid({ projects }: { projects: ProjectCard[] }) {
  const rows: ProjectCard[][] = [];
  for (let i = 0; i < projects.length; i += 2) rows.push(projects.slice(i, i + 2));

  return (
    <div className="flex flex-col gap-10 md:gap-4">
      {rows.map((row, r) => (
        <div
          key={row[0]._id}
          className={`grid gap-10 md:gap-4 ${row.length === 2 ? ROW_LAYOUTS[r % 2] : ""}`}
        >
          {row.map((project, i) => (
            <Reveal key={project._id} delay={i * 0.1} y={24}>
              <ProjectTile project={project} priority={r === 0} />
            </Reveal>
          ))}
        </div>
      ))}
    </div>
  );
}
