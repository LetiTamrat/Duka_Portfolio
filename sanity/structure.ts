import type { StructureResolver } from "sanity/structure";

/** Studio sidebar: the two page singletons first, then the collections. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Duka content")
    .items([
      S.listItem()
        .title("Home page")
        .id("homePage")
        .child(S.document().schemaType("homePage").documentId("homePage")),
      S.listItem()
        .title("Contact page")
        .id("contactPage")
        .child(S.document().schemaType("contactPage").documentId("contactPage")),
      S.divider(),
      S.documentTypeListItem("project").title("Projects"),
      S.documentTypeListItem("client").title("Clients"),
      S.documentTypeListItem("teamMember").title("Team members"),
    ]);
