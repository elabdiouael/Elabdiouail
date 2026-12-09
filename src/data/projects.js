import { SCENE_CONFIG } from '@/config/scene.config';

const { wallMounts, desk, colors } = SCENE_CONFIG;

export const PROJECTS = [
  {
    id: 'atelier-commerce',
    kind: 'project',
    title: 'Atelier Commerce',
    category: 'Full-Stack Platform',
    year: '2026',
    description:
      'Headless architectural furniture storefront with real-time spatial finish previews and sub-50ms edge checkout.',
    techStack: ['Next.js', 'Three.js', 'PostgreSQL', 'Stripe'],
    accentColor: colors.accentBlue,
    thumbnailUrl: null,
    videoUrl: '/videos/atelier-commerce.mp4',
    liveUrl: 'https://github.com/elabdiouael',
    repoUrl: 'https://github.com/elabdiouael/3dportfolio',
    position: [wallMounts.leftX, wallMounts.centerY, wallMounts.frontRowZ],
    rotation: wallMounts.leftRotation,
  },
  {
    id: 'meridian-spatial',
    kind: 'project',
    title: 'Meridian Analytics',
    category: 'Geospatial Engine',
    year: '2025',
    description:
      'Interactive urban mobility intelligence suite streaming millions of transit telemetry points at 60 fps.',
    techStack: ['React', 'WebGL', 'Node.js', 'ClickHouse'],
    accentColor: colors.accentEmerald,
    thumbnailUrl: null,
    videoUrl: '/videos/meridian-spatial.mp4',
    liveUrl: 'https://github.com/elabdiouael',
    repoUrl: 'https://github.com/elabdiouael',
    position: [wallMounts.leftX, wallMounts.centerY, wallMounts.backRowZ],
    rotation: wallMounts.leftRotation,
  },
  {
    id: 'pulse-ledger',
    kind: 'project',
    title: 'Pulse Treasury',
    category: 'Fintech Infrastructure',
    year: '2026',
    description:
      'Multi-currency treasury workstation featuring double-entry audit trails and automated liquidity forecasting.',
    techStack: ['Next.js', 'GraphQL', 'Redis', 'Docker'],
    accentColor: colors.accentEmerald,
    thumbnailUrl: null,
    videoUrl: '/videos/pulse-ledger.mp4',
    liveUrl: 'https://github.com/elabdiouael',
    repoUrl: 'https://github.com/elabdiouael',
    position: [wallMounts.rightX, wallMounts.centerY, wallMounts.frontRowZ],
    rotation: wallMounts.rightRotation,
  },
  {
    id: 'forma-design-os',
    kind: 'project',
    title: 'Forma Design OS',
    category: 'Developer Tooling',
    year: '2025',
    description:
      'Token-first design system compiler translating Figma variables into zero-runtime CSS Modules and accessibility audits.',
    techStack: ['JavaScript', 'CSS Modules', 'AST', 'CI/CD'],
    accentColor: colors.accentBlue,
    thumbnailUrl: null,
    videoUrl: null,
    liveUrl: 'https://github.com/elabdiouael',
    repoUrl: null,
    position: [wallMounts.rightX, wallMounts.centerY, wallMounts.backRowZ],
    rotation: wallMounts.rightRotation,
  },
];

export const ABOUT_EXHIBIT = {
  id: 'about-desk',
  kind: 'about',
  title: 'Ouael El Abdi',
  role: 'Full-Stack & Creative Web Engineer',
  category: 'Curator & Architect',
  year: 'Available for Select Work',
  description:
    'I build fast, tactile web applications and architectural interfaces where thoughtful engineering meets calm visual clarity.',
  techStack: ['Next.js', 'React Three Fiber', 'Node.js', 'PostgreSQL', 'System Design'],
  accentColor: colors.accentBlue,
  email: 'mailto:hello@elabdiouael.dev',
  emailLabel: 'hello@elabdiouael.dev',
  liveUrl: 'https://github.com/elabdiouael',
  githubUrl: 'https://github.com/elabdiouael',
  linkedinUrl: 'https://www.linkedin.com',
  position: [desk.position[0], desk.focusTargetY, desk.position[2]],
  rotation: desk.rotation,
};

export const TOUR_STOPS = [...PROJECTS, ABOUT_EXHIBIT];

export function getExhibitById(id) {
  if (!id) return null;
  if (id === ABOUT_EXHIBIT.id) return ABOUT_EXHIBIT;
  return PROJECTS.find((project) => project.id === id) || null;
}
