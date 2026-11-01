/**
 * Sanity CLI config — lets `npx sanity …` commands (cors, datasets, exec)
 * run from this folder without passing the project ID every time.
 */
import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "asp700uz",
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  },
});
