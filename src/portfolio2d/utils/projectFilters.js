import { PROJECTS } from '@/data/exhibitRegistry';

/** Ordered list of categories present in the data ("All" first). */
export const PROJECT_CATEGORIES = ['All', ...new Set(PROJECTS.map((p) => p.category).filter(Boolean))];

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** Whole-word containment ("Spring Boot" ⊂ "Spring Boot 3", "Java" ⊄ "JavaScript"). */
const containsWord = (hay, needle) => new RegExp(`(^|[\\s/,·])${escape(needle)}($|[\\s/,·])`, 'i').test(hay);

/** True when a project's stack uses the given skill (either label may be the longer one). */
export function projectUsesSkill(project, skill) {
  if (!skill) return true;
  return project.techStack.some((t) => containsWord(t, skill) || containsWord(skill, t));
}

/** Projects visible under a category; the skill filter only dims, never hides. */
export function filterProjects(category) {
  return category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category);
}
