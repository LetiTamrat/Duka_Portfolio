import { defineArrayMember, defineField, defineType } from "sanity";

/** Reusable image field with required alt text and hotspot cropping. */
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

export const project = defineType({
  name: "project",
  title: "Projects",
  type: "document",
  groups: [
    { name: "card", title: "Card & listing", default: true },
    { name: "case", title: "Case study page" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Project name",
      type: "string",
      group: "card",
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
    defineField({
      name: "year",
      title: "Year",
      type: "string",
      group: "card",
    }),
    defineField({
      name: "services",
      title: "Tags",
      type: "array",
      group: "card",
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
      validation: (rule) => rule.max(180),
    }),
    { ...imageWithAlt("coverImage", "Cover image"), group: "card" },
    defineField({
      name: "order",
      title: "Sort order",
      type: "number",
      group: "card",
      description: "Lower numbers appear first on the Work page.",
    }),
    defineField({
      name: "details",
      title: "Project facts",
      type: "array",
      group: "case",
      description: "Label + text pairs shown under the title, e.g. Scope, Deliverables, Result.",
      of: [
        defineArrayMember({
          type: "object",
          name: "detail",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", validation: (r) => r.required() }),
            defineField({ name: "value", title: "Text", type: "text", rows: 3, validation: (r) => r.required() }),
          ],
          preview: { select: { title: "label", subtitle: "value" } },
        }),
      ],
    }),
    defineField({
      name: "liveUrl",
      title: "Live website link",
      type: "url",
      group: "case",
    }),
    defineField({
      name: "body",
      title: "Case study sections",
      type: "array",
      group: "case",
      description: "Stack image rows and text sections in any order.",
      of: [
        defineArrayMember({
          type: "object",
          name: "gallery",
          title: "Image row",
          fields: [
            defineField({
              name: "images",
              title: "Images (1–3 per row)",
              type: "array",
              of: [
                defineArrayMember({
                  type: "image",
                  options: { hotspot: true },
                  fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
                }),
              ],
              validation: (rule) => rule.min(1).max(3),
            }),
          ],
          preview: {
            select: { images: "images", media: "images.0" },
            prepare: ({ images, media }) => ({
              title: `Image row (${Array.isArray(images) ? images.length : 0})`,
              media,
            }),
          },
        }),
        defineArrayMember({
          type: "object",
          name: "textSection",
          title: "Text section",
          fields: [
            defineField({ name: "label", title: "Small label", type: "string" }),
            defineField({ name: "heading", title: "Heading", type: "string", validation: (r) => r.required() }),
            defineField({ name: "body", title: "Text", type: "text", rows: 5 }),
          ],
          preview: { select: { title: "heading", subtitle: "label" } },
        }),
      ],
    }),
  ],
  orderings: [
    { title: "Sort order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", subtitle: "client.name", media: "coverImage" },
  },
});
