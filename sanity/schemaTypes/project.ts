import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { ImagesIcon } from "@sanity/icons/Images";
import { PlayIcon } from "@sanity/icons/Play";
import { ProjectsIcon } from "@sanity/icons/Projects";
import { TextIcon } from "@sanity/icons/Text";
import { defineArrayMember, defineField, defineType } from "sanity";

/** Reusable image field with alt text and hotspot cropping. */
export const imageWithAlt = (name: string, title: string, required = false) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alt text",
        type: "string",
        description: "Describe the image for screen readers and search engines.",
      }),
    ],
    validation: required ? (rule) => rule.required() : undefined,
  });

/** Paragraph text with bold, italic, links (and optionally bullet lists). */
const richText = (name: string, title: string, { lists = false, description = "" } = {}) =>
  defineField({
    name,
    title,
    description,
    type: "array",
    of: [
      defineArrayMember({
        type: "block",
        styles: [{ title: "Paragraph", value: "normal" }],
        lists: lists ? [{ title: "Bullet list", value: "bullet" }] : [],
        marks: {
          decorators: [
            { title: "Bold", value: "strong" },
            { title: "Italic", value: "em" },
          ],
          annotations: [
            defineArrayMember({
              name: "link",
              type: "object",
              title: "Link",
              fields: [
                defineField({
                  name: "href",
                  title: "URL",
                  type: "url",
                  validation: (rule) =>
                    rule.required().uri({ scheme: ["http", "https", "mailto", "tel"], allowRelative: true }),
                }),
              ],
            }),
          ],
        },
      }),
    ],
  });

const VIDEO_HELP = "MP4 or WebM, muted and looping. Keep it short (under ~20 MB) so pages load fast.";

/** A video inside an image row. */
const videoItem = defineArrayMember({
  name: "videoItem",
  title: "Video",
  type: "object",
  icon: PlayIcon,
  fields: [
    defineField({
      name: "file",
      title: "Video file",
      type: "file",
      description: VIDEO_HELP,
      options: { accept: "video/mp4,video/webm" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "poster",
      title: "Poster image",
      type: "image",
      description: "Shown while the video loads.",
    }),
    defineField({ name: "alt", title: "Description", type: "string" }),
  ],
  preview: {
    select: { title: "alt", media: "poster" },
    prepare: ({ title, media }) => ({ title: title || "Video", media: media ?? PlayIcon }),
  },
});

/** Page section: a row of 1–3 images and/or videos. */
const mediaRow = defineArrayMember({
  name: "mediaRow",
  title: "Images / videos",
  type: "object",
  icon: ImagesIcon,
  fields: [
    defineField({
      name: "items",
      title: "Images or videos (1–3 side by side)",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          title: "Image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
        }),
        videoItem,
      ],
      validation: (rule) => rule.required().min(1).max(3),
    }),
    defineField({
      name: "aspect",
      title: "Shape",
      type: "string",
      description:
        "Automatic keeps a single image as-is and lines up 2–3 items to the same height. Pick a shape to crop them all alike.",
      initialValue: "auto",
      options: {
        layout: "radio",
        direction: "horizontal",
        list: [
          { title: "Automatic", value: "auto" },
          { title: "Wide 16:9", value: "16/9" },
          { title: "4:3", value: "4/3" },
          { title: "Square", value: "1/1" },
          { title: "Portrait 4:5", value: "4/5" },
        ],
      },
    }),
  ],
  preview: {
    select: { items: "items", media: "items.0", aspect: "aspect" },
    prepare: ({ items, media, aspect }) => {
      const n = Array.isArray(items) ? items.length : 0;
      return {
        title: n === 1 ? "1 image" : `${n} images side by side`,
        subtitle: aspect && aspect !== "auto" ? `Shape ${aspect.replace("/", ":")}` : "Automatic shape",
        media: media?.asset ? media : (media?.poster ?? ImagesIcon),
      };
    },
  },
});

/** Page section: small label + heading + paragraphs. */
const textSection = defineArrayMember({
  name: "textSection",
  title: "Text",
  type: "object",
  icon: TextIcon,
  fields: [
    defineField({
      name: "label",
      title: "Small label",
      type: "string",
      description: "Short uppercase tag on the left, e.g. Animation & motion.",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    richText("body", "Text", { lists: true }),
  ],
  preview: {
    select: { title: "heading", subtitle: "label" },
    prepare: ({ title, subtitle }) => ({ title, subtitle: subtitle ? `Text · ${subtitle}` : "Text", media: TextIcon }),
  },
});

export const project = defineType({
  name: "project",
  title: "Projects",
  type: "document",
  icon: ProjectsIcon,
  groups: [
    { name: "card", title: "Listing card", default: true },
    { name: "page", title: "Project page" },
  ],
  fields: [
    // ── Listing card ────────────────────────────────────────────────────────
    defineField({
      name: "title",
      title: "Project name",
      type: "string",
      group: "card",
      description: "Short name for lists and tiles, e.g. Warszawski Tygrys.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL slug",
      type: "slug",
      group: "card",
      description: "The page address: /work/<slug>. Click Generate.",
      options: { source: "title", maxLength: 80 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "client",
      title: "Client",
      type: "reference",
      to: [{ type: "client" }],
      group: "card",
    }),
    defineField({ name: "year", title: "Year", type: "string", group: "card" }),
    defineField({
      name: "services",
      title: "Tags",
      type: "array",
      group: ["card", "page"],
      description: "Short labels shown as chips, e.g. Brand identity, Website, E-commerce.",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "summary",
      title: "One-line outcome",
      type: "text",
      rows: 2,
      group: "card",
      description: "Also opens the page's description in Google. One clear sentence works best.",
      validation: (rule) => rule.max(180),
    }),
    { ...imageWithAlt("coverImage", "Cover image"), group: ["card", "page"] },
    defineField({
      name: "order",
      title: "Sort order",
      type: "number",
      group: "card",
      description: "Lower numbers appear first on the Work page.",
    }),

    // ── Project page ────────────────────────────────────────────────────────
    defineField({
      name: "headline",
      title: "Page headline",
      type: "string",
      group: "page",
      description:
        "Big title at the top of the project page, e.g. 'Warszawski Tygrys – interactive restaurant website'. Leave empty to use the project name.",
    }),
    defineField({
      name: "details",
      title: "Project facts",
      type: "array",
      group: "page",
      description: "Label + text pairs under the headline, e.g. Scope, Tools, Design partner, Result.",
      of: [
        defineArrayMember({
          type: "object",
          name: "detail",
          icon: DocumentTextIcon,
          fields: [
            defineField({ name: "label", title: "Label", type: "string", validation: (r) => r.required() }),
            richText("value", "Text"),
          ],
          preview: { select: { title: "label" } },
        }),
      ],
    }),
    defineField({
      name: "liveUrl",
      title: "Live website link",
      type: "url",
      group: "page",
      description: "Adds a 'Visit site ↗' button next to the tags.",
    }),
    defineField({
      name: "coverVideo",
      title: "Top video (optional)",
      type: "file",
      group: "page",
      description: `Plays at the top of the project page instead of the cover image. ${VIDEO_HELP}`,
      options: { accept: "video/mp4,video/webm" },
    }),
    defineField({
      name: "body",
      title: "Page sections",
      type: "array",
      group: "page",
      description:
        "Mix image rows and text sections in any order. Drag to reorder. A project appears in Google once it has Project facts or Page sections.",
      of: [mediaRow, textSection],
    }),
  ],
  orderings: [
    { title: "Sort order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", subtitle: "client.name", media: "coverImage" },
  },
});
