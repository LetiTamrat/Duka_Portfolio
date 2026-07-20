import { CLIENTS } from "@/lib/content";

/**
 * Infinite client-logo loop.
 * PLACEHOLDER: renders text wordmarks until real logo files arrive —
 * drop images into public/logos/ and map them here in place of the names.
 */
export function LogoMarquee() {
  const loop = [...CLIENTS, ...CLIENTS];

  return (
    <div className="marquee-mask relative overflow-hidden py-8">
      <ul className="animate-marquee flex w-max items-center gap-20 pr-20">
        {loop.map((name, i) => (
          <li
            key={`${name}-${i}`}
            aria-hidden={i >= CLIENTS.length}
            className="font-display whitespace-nowrap text-3xl text-ink/55 transition-colors duration-500 hover:text-ink"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
