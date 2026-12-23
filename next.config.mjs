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

const nextConfig = {
  devIndicators: false,
  pageExtensions: staticExport ? ['js', 'jsx'] : ['js', 'jsx', 'server.js'],
  ...(staticExport && {
    output: 'export',
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default nextConfig;
