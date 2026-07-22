import Image from "next/image";

import { CLIENT_LOGOS } from "@/lib/content";

/** Requested image height (2x the largest display size for sharp rendering). */
const IMG_HEIGHT = 96;

/**
 * Infinite client-logo loop. Logos render grayscale at rest and take
 * their brand colors on hover.
 */
export function LogoMarquee() {
  const loop = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <div className="marquee-mask relative overflow-hidden py-8">
      <ul className="animate-marquee flex w-max items-center gap-14 pr-14 md:gap-16 md:pr-16">
        {loop.map((logo, i) => (
          <li
            key={`${logo.name}-${i}`}
            aria-hidden={i >= CLIENT_LOGOS.length}
            className="flex h-12 w-28 items-center justify-center md:h-14 md:w-36"
          >
            <Image
              src={logo.src}
              alt={logo.name}
              width={Math.round((logo.width / logo.height) * IMG_HEIGHT)}
              height={IMG_HEIGHT}
              className="max-h-full max-w-full object-contain opacity-70 grayscale transition-[opacity,filter] duration-500 hover:opacity-100 hover:grayscale-0"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
