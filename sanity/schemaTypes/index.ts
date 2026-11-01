import { client, teamMember } from "./collections";
import { project } from "./project";
import { contactPage, homePage } from "./singletons";

export const schemaTypes = [homePage, contactPage, project, client, teamMember];

/** Document types edited as a single page rather than a list. */
export const SINGLETONS = ["homePage", "contactPage"] as const;
