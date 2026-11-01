import Image from "next/image";

import { CLIENT_LOGOS } from "@/lib/content";

/** Requested image height (2x the largest display size for sharp rendering). */
const IMG_HEIGHT = 96;

/**
 * Client wall: an even grid of logos, monochrome at rest, brand color on hover.
 */
export function LogoGrid() {
  return (
    <ul className="grid grid-cols-3 gap-x-6 gap-y-10 sm:grid-cols-4 md:gap-x-10 md:gap-y-14 lg:grid-cols-6">
      {CLIENT_LOGOS.map((logo) => (
        <li key={logo.name} className="flex h-12 items-center justify-center md:h-14">
          <Image
            src={logo.src}
            alt={logo.name}
            width={Math.round((logo.width / logo.height) * IMG_HEIGHT)}
            height={IMG_HEIGHT}
            className="max-h-full max-w-full object-contain opacity-80 grayscale transition-[opacity,filter] duration-500 hover:opacity-100 hover:grayscale-0"
          />
        </li>
      ))}
    </ul>
  );
}
