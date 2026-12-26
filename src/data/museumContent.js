/**
 * Single source of truth for every word shown in the museum: identity, career
 * timeline, education, skills and the six Project Cinema exhibits.
 * `cv.js` and `exhibits.js` read from here; placement stays in those files.
 */
export const IDENTITY = {
  name: 'Ouael El Abdi',
  title: 'Software Engineer & IT Systems Engineer',
  location: 'Oujda, Morocco',
  availability: 'Open to engineering roles & select freelance projects',
  summary:
    'Full-stack systems architecture, enterprise billing & ETL engines, real-time 3D web, and computer-vision & AI workflows — from the PostgreSQL schema to the pixel.',
  focus: ['Full-Stack Systems Architecture', 'Enterprise Billing & ETL Engines', 'Real-Time 3D Web', 'Computer Vision & AI Workflows'],
  email: 'hello@elabdiouael.dev',
  githubUrl: 'https://github.com/elabdiouael',
  linkedinUrl: 'https://www.linkedin.com',
};

/** Career + education, oldest → newest (left → right along the career wall). */
export const CAREER = [
  {
    id: 'tl-ofppt',
    period: '2021 — 2023',
    role: 'Technicien Spécialisé — Développement Full Stack (Bac+2)',
    org: 'OFPPT ISTA Lazaret',
    kind: 'Education',
    highlights: ['Full-stack web foundations: databases, APIs, front-end', 'Agile team projects'],
    stack: ['PHP', 'Laravel', 'JavaScript', 'MySQL'],
  },
  {
    id: 'tl-freelance',
    period: '2023 — 2025',
    role: 'International Freelance Full-Stack Developer',
    org: 'Paris, Oujda & Remote',
    kind: 'Experience',
    highlights: ['Delivered 7+ production platforms', 'Migrated a 70-table medical clinic system from Laravel Blade to React.js'],
    stack: ['React', 'Laravel', 'Spring Boot', 'PostgreSQL'],
  },
  {
    id: 'tl-supmti',
    period: '2023 — 2026',
    role: "Diplôme d'Ingénieur en Systèmes d'Information (Bac+5)",
    org: 'École SUPMTI, Oujda',
    kind: 'Education',
    highlights: ['Information-systems engineering & software architecture', 'Enterprise data platforms'],
    stack: ['Java', 'Spring Boot', 'Python', 'DDD'],
  },
  {
    id: 'tl-itc',
    period: '2024',
    role: 'Full-Stack Developer Intern',
    org: 'ITC Center',
    kind: 'Internship',
    highlights: ['Built and maintained Agile web applications'],
    stack: ['React', 'Node.js', 'SQL'],
  },
  {
    id: 'tl-seomaniak',
    period: '2025',
    role: 'Machine Learning & Python Trainer',
    org: 'Seomaniak',
    kind: 'Experience',
    highlights: ['Trained Bac+3 engineering students & internal teams on Python and ML pipelines'],
    stack: ['Python', 'Pandas', 'scikit-learn'],
  },
  {
    id: 'tl-encg',
    period: '2025 — 2026',
    role: 'Technical Trainer & Workshop Speaker',
    org: 'ENCG Oujda / Risen Club',
    kind: 'Milestone',
    highlights: ['Led practical software-engineering & AI / Vibecoding workshops'],
    stack: ['AI tooling', 'Next.js', 'Git'],
  },
  {
    id: 'tl-kyntus',
    period: '2026 — Present',
    role: 'Software & IT Systems Engineer (Cadre — CDI)',
    org: 'Kyntus Networks Morocco',
    kind: 'Current',
    highlights: [
      'Architected & deployed enterprise billing, quality and production platforms',
      'Pipelines processing 100k+ records',
    ],
    stack: ['Spring Boot', 'Next.js', 'PostgreSQL', 'Docker', 'Jenkins'],
  },
];

/** Skills vitrine & wall matrix. */
export const SKILLS = [
  { label: 'Backend & Architecture', items: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'PHP', 'Laravel', 'DDD'] },
  { label: 'Frontend & 3D', items: ['TypeScript', 'Next.js', 'React', 'Three.js', 'GLSL', 'Pure CSS'] },
  { label: 'Data & DevOps', items: ['PostgreSQL', 'PostGIS', 'Docker', 'Jenkins', 'Git', 'Linux'] },
  { label: 'AI & Vision', items: ['YOLOv8', 'EasyOCR', 'FastAPI ML', 'Pandas'] },
];

/** The six Project Cinema flagship exhibits (order = cinema wall order); `category` drives the 2D filter bar, `motif` the animated line art of the museum screens (scene/exhibits/previewMotifs). */
export const PROJECTS_CONTENT = [
  {
    id: 'kyntus-nexus',
    motif: 'ledger',
    category: 'Enterprise',
    title: 'KyntusOS / Nexus',
    subtitle: 'Enterprise workflow, pilot ranking & high-volume billing engine',
    year: '2026',
    role: 'Software & Systems Engineer',
    techStack: ['Spring Boot', 'Next.js', 'PostgreSQL', 'Docker', 'Jenkins'],
    highlights: ['100k+ Excel / CSV rows per ETL run', 'Automated billing reconciliation', 'Pilot ranking & production workflows'],
  },
  {
    id: 'k-qualite',
    motif: 'quality',
    category: 'Enterprise',
    title: 'K-Qualité (ContratQ)',
    subtitle: 'Enterprise quality governance, penalty & bonus analytics',
    year: '2026',
    role: 'Full-Stack Engineer',
    techStack: ['Spring Boot', 'Next.js', 'PostgreSQL', 'Three.js'],
    highlights: ['Contract quality KPIs', 'Penalty & bonus computation', 'Analytics dashboards'],
  },
  {
    id: 'diagblood',
    motif: 'radar',
    category: 'Real-time & 3D',
    title: 'DiagBlood',
    subtitle: 'Emergency blood donation & hospital IoT cold-chain spatial radar',
    year: '2025',
    role: 'Full-Stack & Systems Engineer',
    techStack: ['Spring Boot', 'PostGIS', 'WebSockets', 'RFID / JSONB'],
    highlights: ['Live donor radar on PostGIS', 'Cold-chain RFID telemetry', 'Real-time hospital alerts'],
  },
  {
    id: 'voice-governance',
    motif: 'voice',
    category: 'Real-time & 3D',
    title: 'Biometric Voice Governance OS',
    subtitle: 'Audio-reactive 3D HUD & multimodal voice attendance system',
    year: '2025',
    role: 'Full-Stack & 3D Engineer',
    techStack: ['Next.js', 'Three.js', 'Spring Boot', 'FastAPI', 'WebAuthn'],
    highlights: ['Audio-reactive 3D HUD', 'Voice + WebAuthn attendance', 'Multimodal identity checks'],
  },
  {
    id: 'safevision',
    motif: 'vision',
    category: 'AI & Vision',
    title: 'SafeVision AI',
    subtitle: 'Automated PPE compliance & industrial data validation',
    year: '2025',
    role: 'AI & Full-Stack Engineer',
    techStack: ['Python', 'FastAPI', 'YOLOv8', 'EasyOCR', 'Ionic / Angular'],
    highlights: ['Real-time PPE detection', 'OCR data validation', 'Mobile inspection app'],
  },
  {
    id: 'meca-sanaati',
    motif: 'routes',
    category: 'Web Platforms',
    title: 'Meca Travel & Sanaati',
    subtitle: 'Travel booking engine & vocational LMS with video gating',
    year: '2024',
    role: 'Lead Full-Stack Developer',
    techStack: ['Spring Boot 3', 'Next.js', 'Laravel', 'Livewire'],
    highlights: ['End-to-end booking engine', 'Video-gated course progress', 'Admin back-offices'],
  },
];
