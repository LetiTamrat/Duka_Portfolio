"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { Arrow, Tag } from "@/components/site/ui";
import type { ProjectCard } from "@/lib/cms/types";
import { DURATION, EASE_OUT_EXPO } from "@/lib/motion";

import { ProjectVisual } from "./ProjectVisual";

/**
 * Ruled project rows (name · tags · arrow) on mouse-driven desktops, where a
 * preview of the hovered project floats under the cursor. Touch and narrow
 * screens get a bento grid of covers instead.
 */
export function ProjectList({ projects }: { projects: ProjectCard[] }) {
  const [active, setActive] = useState<number | null>(null);
  const [canHover, setCanHover] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (min-width: 768px)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <>
      {/* Touch / small screens: no cursor to follow, so show the covers as a bento grid. */}
      <ProjectBento projects={projects} />

      <div
        className="hidden can-hover:block"
        onPointerMove={(e) => {
          x.set(e.clientX);
          y.set(e.clientY);
        }}
        onPointerLeave={() => setActive(null)}
      >
        <ul className="border-t border-ink">
          {projects.map((project, i) => (
            <li key={project._id} className="border-b border-ink">
              <Link
                href={`/work/${project.slug}`}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className={`group flex flex-col gap-3 py-6 transition-opacity duration-300 md:py-7 ${
                  active !== null && active !== i ? "md:opacity-40" : ""
                }`}
              >
                <div className="flex items-center gap-x-6 gap-y-3 max-md:flex-wrap">
                  <h3 className="text-2xl transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5 md:text-[1.9rem]">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {project.client && project.client.name !== project.title && (
                      <Tag tone="accent">{project.client.name}</Tag>
                    )}
                    {project.services.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                  <Arrow className="ml-auto shrink-0 text-base transition-transform duration-500 ease-out-expo group-hover:translate-x-1 max-md:hidden" />
                </div>
                {project.summary && (
                  <p className="max-w-xl text-[15px] leading-relaxed text-ink/60">{project.summary}</p>
                )}
              </Link>
            </li>
          ))}
        </ul>

        {canHover && (
          <motion.div
            aria-hidden
            style={{ x: sx, y: sy }}
            className="pointer-events-none fixed left-0 top-0 z-30"
          >
            <motion.div
              initial={false}
              animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.85 : 1 }}
              transition={{ duration: DURATION.fast, ease: EASE_OUT_EXPO }}
              className="relative -ml-[13rem] -mt-[8.5rem] h-[17rem] w-[26rem] overflow-hidden bg-ink shadow-2xl lg:-ml-[15rem] lg:-mt-[10rem] lg:h-[20rem] lg:w-[30rem]"
            >
              {projects.map((project, i) => (
                <div
                  key={project._id}
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <ProjectVisual project={project} sizes="480px" />
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </div>
    </>
  );
}

/**
 * Bento layout for touch / narrow screens: repeating rhythm of one wide
 * tile followed by two side-by-side tiles. A trailing lone tile goes wide.
 */
function ProjectBento({ projects }: { projects: ProjectCard[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 can-hover:hidden">
      {projects.map((project, i) => {
        const pos = i % 3;
        const wide = pos === 0 || (pos === 1 && i === projects.length - 1);
        // Skip the client when the project is named after them.
        const client = project.client?.name !== project.title ? project.client?.name : undefined;
        const tags = [client, ...project.services].filter(Boolean);

        return (
          <li key={project._id} className={wide ? "col-span-2" : ""}>
            <Reveal delay={wide ? 0 : (pos - 1) * 0.08} y={20}>
              <Link href={`/work/${project.slug}`} className="group block">
                <div
                  className={`relative overflow-hidden bg-ink/5 ${
                    wide ? "aspect-[4/3]" : "aspect-[4/5]"
                  }`}
                >
                  <ProjectVisual
                    project={project}
                    sizes={wide ? "100vw" : "50vw"}
                    className="transition-transform duration-700 ease-out-expo group-active:scale-[1.03]"
                  />
                  {wide && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 font-display text-xs uppercase tracking-wide text-canvas">
                      View
                      <Arrow />
                    </span>
                  )}
                </div>
                <h3 className={`mt-3 leading-tight ${wide ? "text-2xl" : "text-lg"}`}>
                  {project.title}
                </h3>
                {tags.length > 0 && (
                  <p className="mt-1 line-clamp-2 font-mono text-[11px] uppercase text-ink/55">
                    {tags.join(" · ")}
                  </p>
                )}
              </Link>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
