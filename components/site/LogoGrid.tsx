import Image from "next/image";

import type { Client } from "@/lib/cms/types";

/** Requested image height (2x the largest display size for sharp rendering). */
const IMG_HEIGHT = 96;

/**
 * Client wall: an even grid of logos, monochrome at rest, brand color on hover.
 */
export function LogoGrid({ clients }: { clients: Client[] }) {
  return (
    <ul className="grid grid-cols-3 gap-x-6 gap-y-10 sm:grid-cols-4 md:gap-x-10 md:gap-y-14 lg:grid-cols-6">
      {clients.map((client) =>
        client.logo ? (
          <li key={client._id} className="flex h-12 items-center justify-center md:h-14">
            <Image
              src={client.logo.src}
              alt={client.logo.alt || client.name}
              width={Math.round((client.logo.width / client.logo.height) * IMG_HEIGHT)}
              height={IMG_HEIGHT}
              sizes="(min-width: 1024px) 140px, (min-width: 640px) 20vw, 30vw"
              className="max-h-full max-w-full object-contain opacity-80 grayscale transition-[opacity,filter] duration-500 hover:opacity-100 hover:grayscale-0"
            />
          </li>
        ) : null,
      )}
    </ul>
  );
}
