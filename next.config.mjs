/**
 * Two build targets from one config:
 * - default (`npm run build`): Node / Vercel.
 * - static export (`npm run build:pages`): plain files in `out/` for GitHub
 *   Pages, served under NEXT_PUBLIC_BASE_PATH (e.g. '/Elabdiouail').
 * Server routes are named `route.server.js`: only the default build knows that
 * extension, so the static export simply leaves them out (the robot then answers
 * from its own notes and letters open the visitor's mail app).
 * The site is a single prerendered page, so Cache Components are not used
 * (static export does not support them yet).
 */
const staticExport = process.env.NEXT_OUTPUT === 'export';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** Models, textures and lightmaps: a returning visitor opens the museum from the browser cache. */
const ASSET_CACHE = 'public, max-age=86400, stale-while-revalidate=2592000';

const nextConfig = {
  devIndicators: false,
  pageExtensions: staticExport ? ['js', 'jsx'] : ['js', 'jsx', 'server.js'],
  ...(staticExport && {
    output: 'export',
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  // A static host (GitHub Pages) sets its own headers.
  ...(!staticExport && {
    headers: async () => ['/assets/:path*', '/draco/:path*'].map((source) => ({ source, headers: [{ key: 'Cache-Control', value: ASSET_CACHE }] })),
  }),
};

export default nextConfig;
