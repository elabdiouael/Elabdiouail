import { CAREER, IDENTITY, PROJECTS_CONTENT, SKILLS } from '@/data/museumContent';
import { ROBOT_NAME } from '@/data/robot/persona';
import { SERVICES } from '@/data/robot/services';
import { list } from './text';

const current = CAREER[CAREER.length - 1];

/** Values of the {placeholders} in the knowledge files, read from the museum's content. */
export const FACTS = {
  robot: ROBOT_NAME,
  owner: IDENTITY.name,
  title: IDENTITY.title,
  location: IDENTITY.location,
  projects: list(PROJECTS_CONTENT.map((p) => p.title)),
  best: PROJECTS_CONTENT[0].title,
  skills: SKILLS.map((s) => `${s.label} (${list(s.items.slice(0, 4))})`).join(' · '),
  current: `${current.role}, ${current.org}`,
  past: list(CAREER.slice(-4, -1).reverse().map((c) => c.org)),
  services: list(SERVICES.map((s) => s.title)),
};

/** 'visit:diagblood' → { type, target }, the button that comes with an answer. */
export function toAction(code) {
  if (!code) return null;
  const [type, target = ''] = code.split(':');
  return { type, target };
}
