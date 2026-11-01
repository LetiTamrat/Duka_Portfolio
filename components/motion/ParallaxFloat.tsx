"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";

type ParallaxFloatProps = {
  src: string;
  /** Intrinsic image size for next/image. */
  width: number;
  height: number;
  /** next/image `sizes` hint; keep it in step with the width classes. */
  sizes: string;
  /** Wrapper positioning/sizing classes. */
  className?: string;
  /** Vertical travel (px) across the element's scroll journey. */
  drift?: number;
  /** Degrees of rotation across the same journey. */
  rotate?: number;
};

/**
 * Decorative image that drifts and rotates as the page scrolls past it.
 * Purely visual: hidden from assistive tech, never intercepts the pointer.
 */
export function ParallaxFloat({
  src,
  width,
  height,
  sizes,
  className,
  drift = -80,
  rotate = 0,
}: ParallaxFloatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, drift]);
  const r = useTransform(scrollYProgress, [0, 1], [0, rotate]);

  return (
    <motion.div
      ref={ref}
      aria-hidden
      style={reduce ? undefined : { y, rotate: r }}
      className={`pointer-events-none ${className ?? ""}`}
    >
      <Image src={src} alt="" width={width} height={height} sizes={sizes} className="h-auto w-full" />
    </motion.div>
  );
}
