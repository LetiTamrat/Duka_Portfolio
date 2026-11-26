"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

import { useArrive } from "@/components/motion/StackCards";
import { ArrowUpRight } from "@/components/site/ui";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import type { ProjectCard } from "@/lib/cms/types";

/** Resting spread per card count: x in % of a card's width, rotation in deg. */
const SPREADS: Record<number, { x: number; y: number; r: number }[]> = {
  1: [{ x: 0, y: 0, r: -4 }],
  2: [
    { x: -30, y: 4, r: -7 },
    { x: 30, y: -2, r: 6 },
  ],
  3: [
    { x: -42, y: 6, r: -9 },
    { x: 42, y: 6, r: 9 },
    { x: 0, y: 0, r: 0 },
  ],
};

type ProjectFanProps = {
  projects: readonly ProjectCard[];
  /** Large step/service number shown behind the fan on desktop. */
  number: string;
  numberClass: string;
};

/**
 * Up to three project covers fanned out like a hand of cards. They slide in
 * stacked and spread as the card arrives; each links to its case study.
 * With no matching projects, the Duka asterisk stands in.
 */
export function ProjectFan({ projects, number, numberClass }: ProjectFanProps) {
  const ref = useRef<HTMLDivElement>(null);
  const arrive = useArrive(ref);
  const shown = projects.slice(0, 3);
  const spread = SPREADS[shown.length] ?? [];

  return (
    <div
      ref={ref}
      className="relative min-h-0 py-4 md:col-start-2 md:row-span-2 md:row-start-1 md:py-0"
    >
      <span
        aria-hidden
        className={`absolute right-0 top-0 hidden font-hero text-[clamp(4rem,8vw,7.5rem)] leading-none tracking-[-0.05em] md:block ${numberClass}`}
      >
        {number}
      </span>

      {shown.length ? (
        <ul aria-label="Related projects" className="relative h-full">
          {shown.map((project, i) => (
            <FanCard key={project._id} project={project} to={spread[i]} arrive={arrive} />
          ))}
        </ul>
      ) : (
        <div className="flex h-full items-center justify-center">
          <Image
            src="/graphics/3d.png"
            alt=""
            width={2633}
            height={2722}
            sizes="(min-width: 768px) 30vw, 50vw"
            className="process-float h-auto max-h-full w-auto max-w-[70%] object-contain"
          />
        </div>
      )}
    </div>
  );
}

type FanCardProps = {
  project: ProjectCard;
  to: { x: number; y: number; r: number };
  arrive: MotionValue<number>;
};

function FanCard({ project, to, arrive }: FanCardProps) {
  const reduce = useReducedMotion();
  const x = useTransform(arrive, [0.2, 1], ["0%", `${to.x}%`]);
  const y = useTransform(arrive, [0, 1], [`${to.y + 30}%`, `${to.y}%`]);
  const rotate = useTransform(arrive, [0.2, 1], [0, to.r]);

  return (
    <motion.li
      style={reduce ? { x: `${to.x}%`, y: `${to.y}%`, rotate: to.r } : { x, y, rotate }}
      className="absolute left-1/2 top-1/2 aspect-[4/5] h-[82%] max-h-[30rem] max-w-[44%] md:max-w-[54%] -translate-x-1/2 -translate-y-1/2 hover:z-10"
    >
      <Link
        href={`/work/${project.slug}`}
        className="group relative block h-full overflow-hidden rounded-2xl bg-canvas shadow-[0_18px_40px_-18px_rgba(12,12,12,0.55)] ring-1 ring-ink/10 transition-transform duration-500 ease-out-expo can-hover:hover:-translate-y-3"
      >
        <ProjectVisual
          project={project}
          sizes="(min-width: 768px) 22vw, 45vw"
          className="transition-transform duration-700 ease-out-expo can-hover:group-hover:scale-105"
        />
        <span className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 rounded-full bg-paper/90 px-3 py-2 font-display text-[10px] uppercase leading-none tracking-wide text-ink backdrop-blur-sm md:inset-x-3 md:bottom-3 md:text-[11px]">
          <span className="truncate">{project.title}</span>
          <ArrowUpRight className="shrink-0 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </Link>
    </motion.li>
  );
}
