import { SKILL_PILLARS } from '@/data/cv';
import { WORK } from '@/data/projects2d';
import { projectUsesSkill } from '@/portfolio2d/utils/projectFilters';

/**
 * How far each skill has come — EDIT THESE NUMBERS to match how you rate
 * yourself. `level` is 0–100, `since` the year you started using it.
 * Years of practice and the number of projects using a skill are computed
 * (projects come from the 2D work list, so they update when you add work).
 */
const LEVELS = {
  Java: { level: 86, since: 2022 },
  'Spring Boot': { level: 88, since: 2022 },
  Python: { level: 78, since: 2021 },
  FastAPI: { level: 72, since: 2024 },
  PHP: { level: 70, since: 2021 },
  Laravel: { level: 76, since: 2022 },
  DDD: { level: 68, since: 2024 },
  TypeScript: { level: 80, since: 2022 },
  'Next.js': { level: 86, since: 2023 },
  React: { level: 88, since: 2022 },
  'Three.js': { level: 74, since: 2024 },
  GLSL: { level: 58, since: 2025 },
  'Pure CSS': { level: 84, since: 2021 },
  PostgreSQL: { level: 84, since: 2022 },
  PostGIS: { level: 62, since: 2025 },
  Docker: { level: 76, since: 2023 },
  Jenkins: { level: 66, since: 2025 },
  Git: { level: 86, since: 2021 },
  Linux: { level: 74, since: 2021 },
  YOLOv8: { level: 64, since: 2025 },
  EasyOCR: { level: 60, since: 2025 },
  'FastAPI ML': { level: 64, since: 2025 },
  Pandas: { level: 70, since: 2024 },
};

/** Tiers, lowest first: a skill belongs to the highest tier whose `min` it reaches. */
export const LEVEL_TIERS = [
  { id: 'learning', label: 'Learning', min: 0 },
  { id: 'working', label: 'Working', min: 50 },
  { id: 'advanced', label: 'Advanced', min: 70 },
  { id: 'expert', label: 'Expert', min: 85 },
];

export const tierOf = (level) => [...LEVEL_TIERS].reverse().find((t) => level >= t.min);

const YEAR = new Date().getFullYear();

/** Every skill of every pillar with its level, tier, years and project count. */
export const SKILL_LEVELS = SKILL_PILLARS.flatMap((pillar) => pillar.items.map((skill) => {
  const { level = 50, since = YEAR } = LEVELS[skill] ?? {};
  return {
    skill,
    pillar: pillar.label,
    level,
    tier: tierOf(level),
    years: Math.max(1, YEAR - since),
    projects: WORK.filter((p) => projectUsesSkill(p, skill)).length,
  };
}));

/** Average level per pillar (rounded). */
export const PILLAR_LEVELS = SKILL_PILLARS.map((p) => {
  const items = SKILL_LEVELS.filter((s) => s.pillar === p.label);
  return { pillar: p.label, level: Math.round(items.reduce((a, s) => a + s.level, 0) / items.length), count: items.length };
});

/** Headline numbers for the level section. */
export const LEVEL_SUMMARY = {
  overall: Math.round(SKILL_LEVELS.reduce((a, s) => a + s.level, 0) / SKILL_LEVELS.length),
  skills: SKILL_LEVELS.length,
  expert: SKILL_LEVELS.filter((s) => s.tier.id === 'expert').length,
  years: Math.max(...SKILL_LEVELS.map((s) => s.years)),
};
