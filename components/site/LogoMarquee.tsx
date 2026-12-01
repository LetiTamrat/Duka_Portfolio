import Image from "next/image";
import type { CSSProperties } from "react";

import type { Client } from "@/lib/cms/types";

/** Requested image height (2x the largest display size for sharp rendering). */
const IMG_HEIGHT = 96;

function Row({ clients, reverse, duration }: { clients: Client[]; reverse?: boolean; duration: number }) {
  // Twice the list: the track slides by half its width, then loops without a seam.
  const loop = [...clients, ...clients];
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <ul
        aria-label={reverse ? undefined : "Our clients"}
        className="marquee-track flex w-max items-center"
        data-direction={reverse ? "reverse" : undefined}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        {loop.map((client, i) => {
          const logo = client.logo!;
          const copy = i >= clients.length;
          return (
            <li
              key={`${client._id}-${i}`}
              aria-hidden={copy || undefined}
              className="flex h-12 shrink-0 items-center px-7 md:h-14 md:px-11"
            >
              <Image
                src={logo.src}
                alt={copy ? "" : logo.alt || client.name}
                width={Math.round((logo.width / logo.height) * IMG_HEIGHT)}
                height={IMG_HEIGHT}
                sizes="160px"
                className="h-full w-auto max-w-[8.5rem] object-contain opacity-75 grayscale transition-[opacity,filter] duration-500 hover:opacity-100 hover:grayscale-0 md:max-w-[10rem]"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * Client logos scrolling sideways in two rows that run in opposite
 * directions. Monochrome at rest, brand color on hover; hovering a row
 * pauses it. With reduced motion the rows stand still and scroll by hand.
 */
export function LogoMarquee({ clients }: { clients: Client[] }) {
  const withLogos = clients.filter((client) => client.logo);
  if (withLogos.length === 0) return null;

  // Short lists stay one row; longer ones split in two.
  const half = withLogos.length >= 10 ? Math.ceil(withLogos.length / 2) : withLogos.length;
  const rows = [withLogos.slice(0, half), withLogos.slice(half)].filter((row) => row.length > 0);

  return (
    <div className="flex flex-col gap-8 md:gap-12">
      {rows.map((row, i) => (
        <Row key={i} clients={row} reverse={i % 2 === 1} duration={Math.max(30, row.length * 4.5)} />
      ))}
    </div>
  );
}
