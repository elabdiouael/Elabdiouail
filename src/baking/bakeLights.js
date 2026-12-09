import { FURNITURE } from '@/config/furniture.config';
import { GI_CONFIG } from '@/config/gi.config';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { buildTrackLayout } from '@/scene/lighting/trackLayout';

/**
 * The light rig the Cycles baker rebuilds (bake-lights.json), derived from the
 * same config as the real-time scene. Positions/directions are three.js world
 * space (Y-up, meters); strengths are already converted to Cycles units.
 */
const norm = (v) => {
  const l = Math.hypot(...v) || 1;
  return v.map((c) => c / l);
};

function toeKickLeds() {
  const { grounding: g, reception: r, skills: k } = SCENE_CONFIG;
  const v = FURNITURE.vignette.console;
  const bodies = [
    { pos: r.position, size: [r.w, r.d] },
    { pos: k.position, size: [k.w, k.d] },
    { pos: v.pos, size: [v.size[0], v.size[2]] },
    ...FURNITURE.plinths.map((p) => ({ pos: p.pos, size: [p.size[0], p.size[2]] })),
  ];
  const { led, units } = GI_CONFIG.bake;
  return bodies.map((b) => ({
    type: 'area',
    shape: 'RECTANGLE',
    position: [b.pos[0], led.height, b.pos[2]],
    direction: [0, -1, 0],
    size: [b.size[0] - g.toeInset * 2 + 0.06, b.size[1] - g.toeInset * 2 + 0.06],
    color: led.color,
    strength: g.ledIntensity * units.led,
  }));
}

export function buildBakeLights() {
  const { sun, portals, practicals } = LIGHTING_CONFIG;
  const { units, spot, sky } = GI_CONFIG.bake;
  const lamp = FURNITURE.vignette.lamp;
  const lights = [
    // Direction points FROM the scene TOWARD the sun.
    { type: 'sun', direction: norm(sun.direction), color: sun.color, strength: sun.intensity * units.sun, angleDeg: 0.6 },
    ...portals.panels.map((p) => ({
      type: 'area', shape: 'RECTANGLE', key: p.key, position: p.pos, direction: norm(p.normal),
      size: p.size, color: portals.color, strength: p.intensity * units.area * p.size[0] * p.size[1],
    })),
    ...buildTrackLayout().heads.map((h) => ({
      type: 'spot', key: h.key, position: h.position,
      direction: norm(h.target.map((c, i) => c - h.position[i])),
      color: spot.color, strength: units.spot, angleDeg: spot.angleDeg, blend: spot.blend,
    })),
    { type: 'point', key: 'nookLamp', position: FURNITURE.nook.bulb, color: practicals.nookLamp.color, strength: practicals.nookLamp.intensity * units.point, radius: 0.04 },
    { type: 'point', key: 'reception', position: practicals.reception.pos, color: practicals.reception.color, strength: practicals.reception.intensity * units.point, radius: 0.1 },
    { type: 'point', key: 'vignetteLamp', position: [lamp.pos[0], lamp.height, lamp.pos[2]], color: lamp.glow, strength: lamp.glowIntensity * units.point, radius: 0.08 },
    ...toeKickLeds(),
  ];
  return { version: 1, coordinateSystem: 'three-y-up-meters', sky: { ...sky, sunDirection: norm(sun.direction) }, lights };
}
