import Image from "next/image";

import type { ProjectCard } from "@/lib/cms/types";

type ProjectVisualProps = {
  project: Pick<ProjectCard, "title" | "cover" | "client">;
  /** next/image `sizes` hint for the cover. */
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * A project's cover image, filling its (relatively positioned) parent.
 * Until a cover is uploaded, shows the client's logo on a quiet panel —
 * or the client name set large when there's no logo either.
 */
export function ProjectVisual({ project, sizes, priority, className = "" }: ProjectVisualProps) {
  if (project.cover) {
    return (
      <Image
        src={project.cover.src}
        alt={project.cover.alt ?? project.title}
        fill
        sizes={sizes}
        priority={priority}
        placeholder={project.cover.lqip ? "blur" : "empty"}
        blurDataURL={project.cover.lqip}
        className={`object-cover ${className}`}
      />
    );
  }

  const logo = project.client?.logo;
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#ffffff_0%,#e8e6e1_70%)] ${className}`}
    >
      {logo ? (
        <div className="relative h-[34%] w-[52%]">
          <Image
            src={logo.src}
            alt={logo.alt ?? project.client?.name ?? project.title}
            fill
            sizes="(min-width: 768px) 30vw, 60vw"
            className="object-contain"
          />
        </div>
      ) : (
        <span className="px-6 text-center font-hero text-[clamp(2rem,4vw,3.5rem)] leading-none tracking-[-0.05em] text-ink">
          {project.client?.name ?? project.title}
        </span>
      )}
    </div>
  );
}
