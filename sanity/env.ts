/**
 * Sanity connection settings.
 *
 * The project ID and dataset are public (they ship to the browser anyway), so
 * they default to Duka's project — the site and /studio work on any host
 * without extra setup. Env vars (see .env.example) can still override them,
 * e.g. to point a preview deployment at another dataset.
 */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "asp700uz";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-10-01";

export const isSanityConfigured = /^[a-z0-9-]+$/.test(projectId);
