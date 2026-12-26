/**
 * Social share card (Open Graph / Twitter), rendered at build time by
 * next/og. ImageResponse only understands inline styles, so its palette and
 * sizes live here rather than in a CSS module.
 */
export const OG_CONFIG = {
  size: { width: 1200, height: 630 },
  padding: 72,
  colors: {
    plaster: '#f4f1ea',
    ink: '#16233f',
    muted: '#5d574d',
    brass: '#b8935a',
  },
  /** Width of the wall of layered earth on the right. */
  wall: 400,
  font: { name: 72, title: 30, eyebrow: 18, footer: 20 },
  eyebrow: 'INTERACTIVE 3D PORTFOLIO',
  footer: 'Walk the museum · Next.js · React Three Fiber · WebGL',
};
