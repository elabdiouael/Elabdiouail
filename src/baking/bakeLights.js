import { CAREER_WALL } from '@/config/career.config';
import { CINEMA } from '@/config/cinema.config';
import { FURNITURE } from '@/config/furniture.config';
import { GI_CONFIG } from '@/config/gi.config';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { MUSEUM } from '@/config/museum.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { CAREER_FACE, CAREER_NICHES } from '@/data/careerNiches';
import { PROJECTS } from '@/data/exhibitRegistry';
import { facingNormal, wallMount } from '@/data/placements';
import { HALL } from '@/scene/cinema/geometry/buildHallShell';
import { buildLedLayout } from '@/scene/cinema/geometry/ledLayout';
import { buildTrackLayout } from '@/scene/lighting/trackLayout';

/**
 * The light rig the Cycles baker rebuilds (bake-lights.json), derived from the same
 * config as the real-time scene. three.js world space (Y-up, meters), strengths in
 * Cycles units. `layer`: 'fixtures' | 'daylight' | 'film' (see materials/bakedLightChunk).
 */
const { units, spot, sky, led, daylightMix } = GI_CONFIG.bake;
const norm = (v) => {
  const l = Math.hypot(...v) || 1;
  return v.map((c) => c / l);
};
const area = (key, position, direction, size, color, strength, layer = 'fixtures') => ({
  type: 'area', key, position, direction: norm(direction), size, color, strength, layer,
});

/** A thin strip light: `axis` = the axis its length runs along. */
const strip = (key, center, length, axis, normal, color, watts) => ({ ...area(key, center, normal, [length, 0.03], color, watts * length), lengthAxis: axis });

function toeKickLeds() {
  const { grounding: g, reception: r, skills: k } = SCENE_CONFIG;
  const v = FURNITURE.vignette.console;
  const bodies = [
    { key: 'desk', pos: r.position, size: [r.w, r.d] },
    { key: 'skills', pos: k.position, size: [k.w, k.d] },
    { key: 'console', pos: v.pos, size: [v.size[0], v.size[2]] },
    ...FURNITURE.plinths.map((p) => ({ key: p.key, pos: p.pos, size: [p.size[0], p.size[2]] })),
  ];
  return bodies.flatMap(({ key, pos: [x, , z], size: [w, d] }) => {
    const hw = w / 2 - g.toeInset + 0.02;
    const hd = d / 2 - g.toeInset + 0.02;
    return [-1, 1].flatMap((s) => [
      strip(`toe-${key}-x${s}`, [x + s * hw, led.height, z], hd * 2, 'z', [s, -0.5, 0], led.color, units.toe),
      strip(`toe-${key}-z${s}`, [x, led.height, z + s * hd], hw * 2, 'x', [0, -0.5, s], led.color, units.toe),
    ]);
  });
}

/** The LED line of every career niche, shining down and back onto its object. */
function nicheLeds() {
  const { led: line, niche, side } = CAREER_WALL;
  return CAREER_NICHES.map(({ id, z }) =>
    strip(`niche-${id}`, [CAREER_FACE - side * line.inset, niche.y[1] - line.size[1] - 0.004, z], niche.width - line.margin * 2, 'z', [-0.5 * side, -1, 0], line.color, units.niche));
}

/** Lounge soffit cove, atrium feature wall coves and the cinema's strips. */
function coves() {
  const s = MUSEUM.loungeSoffit;
  const y = MUSEUM.zones.lounge.h - s.drop * 0.5;
  const cx = (s.x[0] + s.x[1]) / 2;
  const cz = (s.z[0] + s.z[1]) / 2;
  const color = LIGHTING_CONFIG.cove.color;
  const f = MUSEUM.featureWall;
  const back = wallMount('southAtrium', 0, -1, 0, f.standoff * 0.5).position;
  return [
    ...[s.z[0] - 0.04, s.z[1] + 0.04].map((z, i) => strip(`soffit-z${i}`, [cx, y, z], s.x[1] - s.x[0], 'x', [0, 1, i ? 0.6 : -0.6], color, units.cove)),
    ...[s.x[0] - 0.04, s.x[1] + 0.04].map((x, i) => strip(`soffit-x${i}`, [x, y, cz], s.z[1] - s.z[0], 'z', [i ? 0.6 : -0.6, 1, 0], color, units.cove)),
    strip('feature-top', [0, MUSEUM.reveal.height + f.h - 0.02, back[2]], f.w - 0.1, 'x', [0, -1, 0.3], color, units.cove),
    strip('feature-bottom', [0, MUSEUM.reveal.height + 0.02, back[2]], f.w - 0.1, 'x', [0, 1, 0.3], color, units.cove),
    ...buildLedLayout().map((l) => strip(l.key, l.center, l.length, l.axis, l.normal, CINEMA.leds.color, l.bake)),
  ];
}

function sconces() {
  const { mounts, y, standoff, height, wash } = LIGHTING_CONFIG.sconces;
  return mounts.flatMap(([wall, along, side], i) => {
    const m = wallMount(wall, along, side, y, standoff);
    return [1, -1].map((dir) => ({
      type: 'spot', key: `sconce${i}${dir}`, layer: 'fixtures', position: [m.position[0], y + dir * (height / 2 + 0.01), m.position[2]],
      direction: [0, dir, 0], color: wash.color, strength: units.sconce, angleDeg: 78, blend: 0.8,
    }));
  });
}

function cinema() {
  const { screen: s, foyer } = CINEMA;
  const l = foyer.laylight;
  const w = l.x[1] - l.x[0];
  const d = l.z[1] - l.z[0];
  return [
    // White film light of unit radiance: tinted at runtime by the picture on screen.
    area('film', [s.x, s.y, HALL.z[0] + s.standoff + 0.05], [0, 0, 1], [s.w, s.h], '#ffffff', Math.PI * s.w * s.h, 'film'),
    area('laylight', [(l.x[0] + l.x[1]) / 2, MUSEUM.zones.wingB.h - l.drop - 0.01, (l.z[0] + l.z[1]) / 2], [0, -1, 0], [w, d], l.color, l.bake),
    ...PROJECTS.filter((p) => !p.hero).map((p) => {
      const n = facingNormal(p.rotation);
      return area(`screen-${p.id}`, p.position.map((c, i) => c + n[i] * 0.12), n, [p.screen.w, p.screen.h], '#a9c0ff', units.foyerScreen);
    }),
  ];
}

export function buildBakeLights() {
  const { sun, practicals } = LIGHTING_CONFIG;
  const lamp = FURNITURE.vignette.lamp;
  const point = (key, position, color, watts, radius) => ({ type: 'point', key, position, color, strength: watts * units.point, radius, layer: 'fixtures' });
  const { glazing: g } = MUSEUM;
  const lights = [
    // Direction points FROM the scene TOWARD the sun. Only its bounce is baked: direct sun stays real-time.
    { type: 'sun', key: 'sun', direction: norm(sun.direction), color: sun.color, strength: sun.intensity, angleDeg: 0.6, layer: 'sun' },
    // Sky portals: no light of their own, they aim the sky samples through every opening.
    ...MUSEUM.skylights.map((s) => ({
      ...area(`portal-${s.zone}`, [(s.x[0] + s.x[1]) / 2, MUSEUM.zones[s.zone].h + s.wellDepth, (s.z[0] + s.z[1]) / 2], [0, -1, 0], [s.x[1] - s.x[0], s.z[1] - s.z[0]], '#ffffff', 1, 'daylight'), portal: true, lengthAxis: 'x',
    })),
    { ...area('portal-glazing', [(g.from + g.to) / 2, g.h / 2, g.z - 0.1], [0, 0, 1], [g.to - g.from, g.h], '#ffffff', 1, 'daylight'), portal: true, lengthAxis: 'x' },
    ...buildTrackLayout().heads.map((h) => ({
      type: 'spot', key: h.key, layer: 'fixtures', position: h.position, direction: norm(h.target.map((c, i) => c - h.position[i])),
      color: spot.color, strength: units.spot, angleDeg: spot.angleDeg, blend: spot.blend,
    })),
    point('nookLamp', FURNITURE.nook.bulb, practicals.nookLamp.color, practicals.nookLamp.intensity, 0.04),
    point('vignetteLamp', [lamp.pos[0], lamp.height, lamp.pos[2]], lamp.glow, lamp.glowIntensity, 0.08),
    ...toeKickLeds(),
    ...coves(),
    ...nicheLeds(),
    ...sconces(),
    ...cinema(),
  ];
  return { version: 2, coordinateSystem: 'three-y-up-meters', sky: { ...sky, sunDirection: norm(sun.direction) }, daylightMix, lights };
}
