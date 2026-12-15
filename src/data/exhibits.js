import { SCENE_CONFIG } from '@/config/scene.config';
import { PROJECTS_CONTENT } from '@/data/museumContent';
import { wallMount } from '@/data/placements';
import { publicUrl } from '@/config/site.config';

const { station, colors } = SCENE_CONFIG;
// Origin = point on the finished wall face at screen-center height; local +Z points into the room.
const screenMount = (wall, along, side) => wallMount(wall, along, side, station.centerY);

/** Where each cinema exhibit hangs, in PROJECTS_CONTENT order. */
const MOUNTS = [
  { accentColor: colors.accentBlue, slats: true, ...screenMount('east', 4.6, -1) },
  { accentColor: colors.accentEmerald, slats: false, ...screenMount('east', -1.4, -1) },
  { accentColor: colors.accentEmerald, slats: true, ...screenMount('northB', 8, 1) },
  { accentColor: colors.accentBlue, slats: false, ...screenMount('southB', 8.6, -1) },
  { accentColor: colors.accentBlue, slats: true, ...screenMount('loungeEast', -3.6, 1) },
  { accentColor: colors.accentEmerald, slats: false, ...screenMount('atriumEast', 2.0, 1) },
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
