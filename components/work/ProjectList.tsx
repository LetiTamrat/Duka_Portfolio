"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

import { Arrow, Tag } from "@/components/site/ui";
import type { ProjectCard } from "@/lib/cms/types";
import { DURATION, EASE_OUT_EXPO } from "@/lib/motion";

import { ProjectVisual } from "./ProjectVisual";

/**
 * Ruled project rows (name · tags · arrow). On hover-capable screens a
 * preview of the hovered project floats under the cursor.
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
    <div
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
  );
}
