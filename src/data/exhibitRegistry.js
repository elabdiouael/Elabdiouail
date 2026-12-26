import { CAREER_WALL } from '@/config/career.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { CAREER_NICHES } from '@/data/careerNiches';
import { PROFILE, SKILL_PILLARS, TIMELINE } from '@/data/cv';
import { PROJECT_EXHIBITS } from '@/data/exhibits';
import { wallMount } from '@/data/placements';

const { cvHeader, skills, reception } = SCENE_CONFIG;

/**
 * Every inspectable exhibit (focus raycast targets, tour stops, modals).
 * kind: 'about' | 'cvHeader' | 'timeline' | 'skills' | 'project'
 */
export const ABOUT_EXHIBIT = {
  id: 'reception',
  kind: 'about',
  title: PROFILE.name,
  subtitle: PROFILE.title,
  position: [reception.position[0], reception.h * 0.75, reception.position[2]],
  rotation: [0, 0, 0],
};

/** Visitor Terminal on the reception desk: teleport menu, CV overview, contact. */
export const TERMINAL_EXHIBIT = {
  id: 'terminal',
  kind: 'terminal',
  title: 'Visitor Terminal',
  subtitle: 'Rooms · CV · Contact',
  position: [reception.position[0] + reception.terminal.offset[0], reception.h + reception.terminal.size[1] / 2, reception.position[2] + reception.terminal.offset[1]],
  rotation: [0, 0, 0],
};

export const CV_HEADER_EXHIBIT = {
  id: 'cv-header',
  kind: 'cvHeader',
  title: 'About & Career',
  subtitle: PROFILE.title,
  ...wallMount('northA', -8, 1, cvHeader.centerY, cvHeader.standoff),
};

export const TIMELINE_EXHIBITS = TIMELINE.map((entry, i) => ({
  ...entry,
  kind: 'timeline',
  title: entry.role,
  subtitle: `${entry.org} · ${entry.period}`,
  ...wallMount(CAREER_WALL.wall, CAREER_NICHES[i].z, CAREER_WALL.side, CAREER_WALL.lookY, CAREER_WALL.depth),
}));

export const SKILLS_EXHIBIT = {
  id: 'skills',
  kind: 'skills',
  title: 'Skills & Architecture',
  subtitle: SKILL_PILLARS.map((p) => p.label).join(' · '),
  position: [skills.position[0], skills.h, skills.position[2]],
  rotation: [0, 0, 0],
};

export const PROJECTS = PROJECT_EXHIBITS.map((p) => ({ ...p, kind: 'project' }));

/** Guided tour order: welcome → biography → career → skills → projects. */
export const TOUR_STOPS = [ABOUT_EXHIBIT, CV_HEADER_EXHIBIT, TIMELINE_EXHIBITS[0], TIMELINE_EXHIBITS[TIMELINE_EXHIBITS.length - 1], SKILLS_EXHIBIT, ...PROJECTS];

export const ALL_EXHIBITS = [ABOUT_EXHIBIT, TERMINAL_EXHIBIT, CV_HEADER_EXHIBIT, ...TIMELINE_EXHIBITS, SKILLS_EXHIBIT, ...PROJECTS];
const BY_ID = new Map(ALL_EXHIBITS.map((e) => [e.id, e]));

export function getExhibitById(id) {
  return (id && BY_ID.get(id)) || null;
}
