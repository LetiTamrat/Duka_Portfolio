import Image from "next/image";

import { Reveal } from "@/components/motion/Reveal";

/**
 * A 3D icon beside a section's text, from the same set as the How We Work
 * steps. Smaller and above the text on phones, on the right from tablets up,
 * with the same gentle idle bob.
 */
export function SectionIcon({ src, className = "" }: { src: string; className?: string }) {
  return (
    <Reveal delay={0.2} y={24} className={`justify-self-start md:justify-self-end ${className}`}>
      <Image
        src={src}
        alt=""
        width={800}
        height={800}
        sizes="(min-width: 1024px) 320px, (min-width: 768px) 240px, 144px"
        className="process-float h-auto w-36 md:w-60 lg:w-80"
      />
    </Reveal>
  );
}
