import { PortableText, type PortableTextComponents } from "next-sanity";

import type { PortableTextBlock } from "@/lib/cms/types";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="flex list-disc flex-col gap-1.5 pl-5">{children}</ul>,
  },
  listItem: {
    bullet: ({ children }) => <li className="pl-1">{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
    // Italics an editor sets in the CMS stay in the same sans face.
    em: ({ children }) => <em className="font-[inherit] italic">{children}</em>,
    link: ({ value, children }) => {
      const href: string = value?.href ?? "#";
      const external = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="text-ink underline decoration-1 underline-offset-[3px] transition-colors duration-300 hover:text-accent"
        >
          {children}
        </a>
      );
    },
  },
};

/** Renders CMS rich text (paragraphs, bold, italic, links, bullet lists). */
export function RichText({ value, className = "" }: { value: PortableTextBlock[]; className?: string }) {
  if (!value?.length) return null;
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      <PortableText value={value} components={components} />
    </div>
  );
}
