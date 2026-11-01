import Image from "next/image";

import type { CmsImage, CmsVideo, MediaAspect, MediaItem } from "@/lib/cms/types";

const COLS = ["", "md:grid-cols-1", "md:grid-cols-2", "md:grid-cols-3"] as const;

const ratioOf = (image?: CmsImage) => (image ? `${image.width}/${image.height}` : "16/9");

const itemRatio = (item: MediaItem) =>
  item.kind === "image" ? ratioOf(item.image) : ratioOf(item.video.poster);

/** Muted, looping, inline video — behaves like an animated image. */
export function LoopVideo({ video, className = "" }: { video: CmsVideo; className?: string }) {
  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={video.poster?.src}
      aria-label={video.alt}
      className={className}
    >
      <source src={video.src} type={video.mimeType ?? "video/mp4"} />
    </video>
  );
}

/**
 * One row of 1–3 images/videos. With the "auto" shape a single item keeps
 * its natural proportions, and multiple items are cropped to the first
 * item's ratio so the row lines up at one height.
 */
export function MediaRow({ items, aspect }: { items: MediaItem[]; aspect: MediaAspect }) {
  const count = Math.min(items.length, 3) as 1 | 2 | 3;
  const shared = aspect !== "auto" ? aspect : count > 1 ? itemRatio(items[0]) : null;
  const sizes = count === 1 ? "(min-width: 1440px) 1376px, 100vw" : `(min-width: 768px) ${Math.round(100 / count)}vw, 100vw`;

  return (
    <div className={`grid grid-cols-1 gap-4 ${COLS[count]}`}>
      {items.slice(0, 3).map((item) => {
        const ratio = shared ?? (item.kind === "video" ? itemRatio(item) : null);
        return (
          <div
            key={item._key}
            className="relative overflow-hidden bg-ink/5"
            style={ratio ? { aspectRatio: ratio } : undefined}
          >
            {item.kind === "image" ? (
              ratio ? (
                <Image
                  src={item.image.src}
                  alt={item.image.alt ?? ""}
                  fill
                  sizes={sizes}
                  placeholder={item.image.lqip ? "blur" : "empty"}
                  blurDataURL={item.image.lqip}
                  className="object-cover"
                />
              ) : (
                <Image
                  src={item.image.src}
                  alt={item.image.alt ?? ""}
                  width={item.image.width}
                  height={item.image.height}
                  sizes={sizes}
                  placeholder={item.image.lqip ? "blur" : "empty"}
                  blurDataURL={item.image.lqip}
                  className="h-auto w-full"
                />
              )
            ) : (
              <LoopVideo video={item.video} className="absolute inset-0 h-full w-full object-cover" />
            )}
          </div>
        );
      })}
    </div>
  );
}
