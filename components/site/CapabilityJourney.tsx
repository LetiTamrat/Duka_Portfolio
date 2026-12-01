"use client";

import Link from "next/link";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef, useState } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { Arrow, Tag } from "@/components/site/ui";
import { SERVICES, SERVICES_BY_PILLAR, serviceHref } from "@/lib/services";

/** Where on screen the progress line "is": 60% down the viewport. */
const OFFSET = ["start 60%", "end 60%"] as const;

const pad = (n: number) => String(n).padStart(2, "0");

type Pillar = (typeof SERVICES_BY_PILLAR)[number];

function Stage({ pillar, step }: { pillar: Pillar; step: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: [...OFFSET] });
  const [reached, setReached] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => setReached(v > 0));
  const active = reduce || reached;

  return (
    <li ref={ref} className="relative pl-12 md:pl-20">
      {/* Step marker on the line; fills once the line reaches it. */}
      <span
        aria-hidden
        className={`absolute left-0 top-0 flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[11px] transition-colors duration-500 md:h-9 md:w-9 md:text-xs ${
          active ? "border-accent bg-accent text-ink" : "border-ink/25 bg-paper text-ink/50"
        }`}
      >
        {pad(step)}
      </span>

      <div className="md:grid md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-10 lg:gap-14">
        {/* Outcome, pinned while its services scroll past on desktop. */}
        <div className="self-start md:sticky md:top-28">
          <p className="font-mono text-xs uppercase text-ink/55">{pillar.name}</p>
          <h3
            className={`mt-2 text-[clamp(1.75rem,2.8vw,2.5rem)] leading-tight transition-colors duration-500 ${
              active ? "text-ink" : "text-ink/35"
            }`}
          >
            {pillar.outcome}
          </h3>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 md:mt-0 md:gap-4">
          {pillar.services.map((service, i) => (
            <li key={service.id}>
              <Reveal delay={i * 0.08} y={20} className="h-full">
                <Link
                  href={serviceHref(service)}
                  className="group flex h-full flex-col gap-4 bg-canvas p-6 transition-colors duration-300 hover:bg-mist md:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-xs text-ink/45">{pad(SERVICES.indexOf(service) + 1)}</span>
                    <Arrow className="text-sm transition-[transform,color] duration-500 ease-out-expo group-hover:translate-x-1 group-hover:text-accent" />
                  </div>
                  <h4 className="text-xl leading-snug md:text-[1.4rem]">{service.name}</h4>
                  <p className="text-[15px] leading-relaxed text-ink/65">{service.blurb}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                    {service.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/**
 * The six services as a three-step path (operate smarter → stand out →
 * win customers). A line down the left fills as the reader scrolls, and
 * each step lights up when the line reaches it.
 */
export function CapabilityJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: [...OFFSET] });

  return (
    <div ref={ref} className="relative">
      {/* Track and fill, centred on the step markers. */}
      <span aria-hidden className="absolute bottom-0 left-[13px] top-0 w-0.5 bg-ink/10 md:left-[17px]" />
      <motion.span
        aria-hidden
        style={{ scaleY: reduce ? 1 : scrollYProgress }}
        className="absolute bottom-0 left-[13px] top-0 w-0.5 origin-top bg-accent md:left-[17px]"
      />

      <ol className="flex flex-col gap-16 md:gap-28">
        {SERVICES_BY_PILLAR.map((pillar, i) => (
          <Stage key={pillar.id} pillar={pillar} step={i + 1} />
        ))}
      </ol>
    </div>
  );
}
