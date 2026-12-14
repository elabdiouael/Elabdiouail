import { PROJECTS } from '@/data/exhibitRegistry';
import { UNMOUNTED_PROJECTS } from '@/data/exhibits';

/**
 * The work list of the 2D portfolio. It starts from the six Project Cinema
 * exhibits (museumContent.js) and can hold more: add an object to
 * EXTRA_PROJECTS with the same fields — it shows up in the 2D work list,
 * the filters, the case-study modal and the command palette (the 3D museum
 * keeps its six screens).
 *
 * Videos: drop the MP4 at the project's `videoUrl` (H.264, 720p/1080p,
 * < 8 MB). Until it exists, an animated preview is drawn instead.
 */
const EXTRA_PROJECTS = [
  // {
  //   id: 'my-project',
  //   category: 'Web Platforms',
  //   title: 'My Project',
  //   subtitle: 'One line about it',
  //   year: '2026',
  //   role: 'Full-Stack Developer',
  //   techStack: ['Next.js', 'Spring Boot'],
  //   highlights: ['What it does', 'What was hard'],
  //   videoUrl: '/assets/videos/my-project.mp4',
  //   posterUrl: null,
  //   liveUrl: null,
  //   githubUrl: null,
  //   accentColor: '#b3202a', // optional; otherwise red / green alternate
  // },
];

/** 2D accents alternate Moroccan red and green unless a project sets its own. */
const ACCENTS_2D = ['#b3202a', '#0a6b3b'];
const isOwnAccent = (p) => EXTRA_PROJECTS.includes(p) && p.accentColor;

export const WORK = [...PROJECTS, ...UNMOUNTED_PROJECTS, ...EXTRA_PROJECTS].map((p, i) => (isOwnAccent(p) ? p : { ...p, accentColor: ACCENTS_2D[i % 2] }));

export const WORK_CATEGORIES = ['All', ...new Set(WORK.map((p) => p.category).filter(Boolean))];

export const getWorkById = (id) => WORK.find((p) => p.id === id) ?? null;
