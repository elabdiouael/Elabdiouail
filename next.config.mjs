/**
 * Two build targets from one config:
 * - default (`npm run build`): Node / Vercel.
 * - static export (`npm run build:pages`): plain files in `out/` for GitHub
 *   Pages, served under NEXT_PUBLIC_BASE_PATH (e.g. '/Elabdiouail').
 * The site is a single prerendered page, so Cache Components are not used
 * (static export does not support them yet).
 */
const staticExport = process.env.NEXT_OUTPUT === 'export';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  devIndicators: false,
  ...(staticExport && {
    output: 'export',
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default nextConfig;
