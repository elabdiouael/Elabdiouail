/**
 * Where the site is served from.
 * - SITE_URL: public origin, used to make share-image URLs absolute. Set
 *   NEXT_PUBLIC_SITE_URL in production (Vercel's domain is picked up automatically).
 * - BASE_PATH: sub-path for project sites such as GitHub Pages
 *   (https://user.github.io/<repo>/ → '/<repo>'); empty when served at the root.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000');

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** Prefixes a file from /public with the base path ('/assets/x.glb' → '/repo/assets/x.glb'). */
export const publicUrl = (path) => `${BASE_PATH}${path}`;
