/**
 * CV / career content shown on the Wing A biography wall, the skills pedestal,
 * the reception plinth and the CV modal. Edit freely — placeholders are marked
 * in PORTFOLIO_SETUP.md. Order of `timeline` = left → right along the wall.
 */
export const PROFILE = {
  name: 'Ouael El Abdi',
  title: 'Full-Stack & Creative Web Engineer',
  location: 'Morocco · Remote',
  availability: 'Available for select projects',
  summary:
    'I design and build fast, tactile web applications — from real-time 3D interfaces to the APIs and data systems behind them — with a focus on performance, accessibility and calm visual clarity.',
  email: 'hello@elabdiouael.dev',
  githubUrl: 'https://github.com/elabdiouael',
  linkedinUrl: 'https://www.linkedin.com',
};

export const TIMELINE = [
  {
    id: 'tl-education',
    period: '2019 — 2022',
    role: 'Engineering Degree, Computer Science',
    org: 'Your University',
    kind: 'Education',
    highlights: ['Algorithms, distributed systems & computer graphics', 'Final project: real-time WebGL visualisation'],
    stack: ['C', 'Java', 'SQL', 'OpenGL'],
  },
  {
    id: 'tl-intern',
    period: '2022',
    role: 'Software Engineering Intern',
    org: 'Company Name',
    kind: 'Internship',
    highlights: ['Shipped internal dashboard used by 40+ staff', 'Introduced automated tests & CI'],
    stack: ['React', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'tl-fullstack',
    period: '2023 — 2024',
    role: 'Full-Stack Developer',
    org: 'Company Name',
    kind: 'Experience',
    highlights: ['Led migration to Next.js App Router', 'Cut page load time by 45%'],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'AWS'],
  },
  {
    id: 'tl-3d',
    period: '2024',
    role: 'Creative Developer — Real-time 3D',
    org: 'Freelance',
    kind: 'Experience',
    highlights: ['Interactive product configurators in Three.js', '60 fps on mid-range laptops'],
    stack: ['Three.js', 'R3F', 'GLSL', 'Blender'],
  },
  {
    id: 'tl-cert',
    period: '2025',
    role: 'Cloud & System Design Certification',
    org: 'Certification Body',
    kind: 'Milestone',
    highlights: ['Event-driven architectures', 'Observability & cost optimisation'],
    stack: ['Docker', 'Kubernetes', 'Redis'],
  },
  {
    id: 'tl-now',
    period: '2025 — Now',
    role: 'Senior Full-Stack Engineer',
    org: 'Company Name',
    kind: 'Current',
    highlights: ['Architecture of a multi-tenant SaaS platform', 'Mentoring a team of 4 engineers'],
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Three.js'],
  },
];

/** Core technical pillars shown on the illuminated skills pedestal. */
export const SKILL_PILLARS = [
  { label: 'Frontend', items: ['React', 'Next.js', 'CSS Modules', 'Accessibility'] },
  { label: 'Real-time 3D', items: ['Three.js', 'R3F', 'GLSL', 'Rapier'] },
  { label: 'Backend', items: ['Node.js', 'PostgreSQL', 'Redis', 'REST / GraphQL'] },
  { label: 'Platform', items: ['Docker', 'CI/CD', 'AWS', 'Observability'] },
];
