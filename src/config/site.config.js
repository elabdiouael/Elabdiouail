/**
 * Public site origin, used to make share-image URLs absolute. Set
 * NEXT_PUBLIC_SITE_URL in production; on Vercel the production domain is
 * picked up automatically.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000');
