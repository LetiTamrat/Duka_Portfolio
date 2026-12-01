import { defineArrayMember, defineField, defineType } from "sanity";

/** Home page: the project highlights list and the short "about us" block. */
export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  fields: [
    defineField({
      name: "highlightsHeading",
      title: "Highlights heading",
      type: "string",
      initialValue: "Selected work.",
    }),
    defineField({
      name: "highlightedProjects",
      title: "Highlighted projects",
      description: "Drag to reorder. Shown right under the hero.",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "project" }] })],
      validation: (rule) => rule.max(8).unique(),
    }),
    defineField({
      name: "aboutHeading",
      title: "About section heading",
      type: "string",
    }),
    defineField({
      name: "aboutBody",
      title: "About section text",
      type: "text",
      rows: 4,
    }),
  ],
  preview: { prepare: () => ({ title: "Home page" }) },
});

/** Contact details, shared by the Contact page and the site footer. */
export const contactPage = defineType({
  name: "contactPage",
  title: "Contact page",
  type: "document",
  fields: [
    defineField({
      name: "introHeading",
      title: "Intro heading",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "introSub",
      title: "Intro text",
      description: "Leave a blank line between paragraphs.",
      type: "text",
      rows: 6,
    }),
    defineField({
      name: "directHeading",
      title: "Direct contact heading",
      type: "string",
    }),
    defineField({
      name: "directBody",
      title: "Direct contact text",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "phones",
      title: "Phone numbers",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: "socials",
      title: "Social links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "social",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", validation: (r) => r.required() }),
            defineField({ name: "url", title: "URL", type: "url", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "label", subtitle: "url" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Contact page" }) },
});
