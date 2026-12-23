import { CINEMA } from '@/config/cinema.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { PROJECTS_CONTENT } from '@/data/museumContent';
import { wallMount } from '@/data/placements';
import { publicUrl } from '@/config/site.config';

const { station, colors } = SCENE_CONFIG;
// Origin = point on the finished wall face at screen-center height; local +Z points into the room.
const { foyer, screen: hero } = CINEMA;
const screenMount = (wall, along, side) => ({ screen: foyer.screen, viewDistance: foyer.viewDistance, ...wallMount(wall, along, side, station.centerY) });

/**
 * Where each cinema exhibit hangs, in PROJECTS_CONTENT order. The first one opens
 * the programme on the auditorium's hero screen (`hero`), which can then show any
 * of the others; the rest play in the foyer.
 */
const MOUNTS = [
  { accentColor: colors.accentBlue, slats: false, hero: true, screen: { w: hero.w, h: hero.h }, viewDistance: hero.viewDistance, ...wallMount('northB', hero.x, 1, hero.y) },
  { accentColor: colors.accentEmerald, slats: false, ...screenMount('cinemaDivide', 7.1, 1) },
  { accentColor: colors.accentEmerald, slats: false, ...screenMount('cinemaDivide', 10.1, 1) },
  { accentColor: colors.accentBlue, slats: true, ...screenMount('east', 5.1, -1) },
  { accentColor: colors.accentBlue, slats: false, ...screenMount('southB', 9.6, -1) },
  { accentColor: colors.accentEmerald, slats: false, ...screenMount('southB', 6.2, -1) },
];

/**
 * Project video exhibits in the Project Cinema — the words live in
 * museumContent.js; adding a project = one object there + one mount here
 * (without a mount it still appears in the 2D portfolio).
 * `videoUrl` is probed once; until the file exists, the screen shows an animated
 * canvas preview. `slats: true` mounts the screen on an oak acoustic slat panel.
 */
const toExhibit = (p, i) => ({
  ...p,
  videoUrl: publicUrl(`/assets/videos/project-${i + 1}.mp4`),
  posterUrl: null,
  liveUrl: p.liveUrl ?? null,
  githubUrl: p.githubUrl ?? 'https://github.com/elabdiouael',
});

/** One screen per mount: projects beyond the mounts never stack on an occupied wall. */
export const PROJECT_EXHIBITS = PROJECTS_CONTENT.slice(0, MOUNTS.length).map((p, i) => ({ ...toExhibit(p, i), ...MOUNTS[i] }));

/** Projects with no free wall yet: listed in the 2D portfolio only (add a mount to hang them). */
export const UNMOUNTED_PROJECTS = PROJECTS_CONTENT.slice(MOUNTS.length).map((p, i) => ({
  ...toExhibit(p, MOUNTS.length + i),
  kind: 'project',
  accentColor: colors.accentBlue,
}));

if (UNMOUNTED_PROJECTS.length && process.env.NODE_ENV !== 'production') {
  console.warn(`[exhibits] ${UNMOUNTED_PROJECTS.length} project(s) have no wall mount in exhibits.js — shown in 2D only.`);
}
