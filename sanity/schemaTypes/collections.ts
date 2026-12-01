import { defineField, defineType } from "sanity";

import { imageWithAlt } from "./project";

export const client = defineType({
  name: "client",
  title: "Clients",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Client name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      description: "PNG or SVG with a transparent background. Clients without a logo stay off the logo wall.",
    }),
    defineField({ name: "website", title: "Website", type: "url" }),
    defineField({
      name: "order",
      title: "Sort order",
      type: "number",
      description: "Lower numbers appear first on the logo wall.",
    }),
  ],
  orderings: [
    { title: "Sort order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
    { title: "Name", name: "nameAsc", by: [{ field: "name", direction: "asc" }] },
  ],
  preview: { select: { title: "name", media: "logo" } },
});

export const teamMember = defineType({
  name: "teamMember",
  title: "Team members",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Full name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    imageWithAlt("photo", "Photo"),
    defineField({
      name: "group",
      title: "Team group",
      type: "string",
      description: "Where this person appears on the About page. Leave empty to list them after the groups.",
      // Keep in sync with TEAM_GROUPS in lib/content.ts.
      options: {
        list: [
          { title: "Leadership & Delivery", value: "leadership" },
          { title: "Technology & Digital Products", value: "technology" },
          { title: "Visual Craft, Storytelling & Customer Growth", value: "growth" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "order",
      title: "Sort order",
      type: "number",
      description: "Lower numbers appear first.",
    }),
  ],
  orderings: [
    { title: "Sort order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});
