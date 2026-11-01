/**
 * Creates the Sanity webhook that tells the live site to refresh on Publish.
 * Skips creation if a webhook for the same URL already exists.
 *
 *   SITE_URL=https://duka-portfolio.vercel.app \
 *   HOOK_SECRET=<SANITY_REVALIDATE_SECRET> \
 *   npx sanity exec scripts/create-webhook.mjs --with-user-token
 *
 * Run it again with the new SITE_URL if you move to a custom domain.
 */
import { getCliClient } from "sanity/cli";

const PROJECT = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "asp700uz";
const SITE = (process.env.SITE_URL || "https://duka-portfolio.vercel.app").replace(/\/$/, "");
const URL = `${SITE}/api/revalidate`;
const secret = process.env.HOOK_SECRET;
if (!secret) throw new Error("HOOK_SECRET missing");

const client = getCliClient().withConfig({ useProjectHostname: false, apiVersion: "2021-10-04" });

const existing = await client.request({ url: `/hooks/projects/${PROJECT}` });
const dupe = existing.find((h) => h.url === URL);
if (dupe) {
  console.log(`Webhook already exists: ${dupe.name} (${dupe.id})`);
  process.exit(0);
}

const hook = await client.request({
  url: `/hooks/projects/${PROJECT}`,
  method: "POST",
  body: {
    type: "document",
    name: `Revalidate ${new globalThis.URL(SITE).hostname}`,
    description: `Expires cached pages on ${SITE} when content is published.`,
    url: URL,
    httpMethod: "POST",
    apiVersion: "v2025-10-01",
    includeDrafts: false,
    dataset: "production",
    rule: {
      on: ["create", "update", "delete"],
      filter: '_type in ["project", "client", "teamMember", "homePage", "contactPage"]',
      projection: "{_type}",
    },
    secret,
    headers: {},
    isDisabledByUser: false,
  },
});
console.log(`Created webhook: ${hook.name} (${hook.id}) → ${hook.url}`);
console.log(`Filter: ${hook.rule?.filter}`);
