/**
 * Sanity connection settings, read from env vars (see .env.example).
 * When no project ID is set the site renders its built-in fallback content,
 * so it keeps working before the CMS is connected.
 */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-10-01";

export const isSanityConfigured = /^[a-z0-9-]+$/.test(projectId);
