import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { paintObject } from '@/scene/materials/objectMaterial';

const LIGHT = new THREE.Color();
const tone = ([low, high], t) => new THREE.Color(low).lerp(LIGHT.set(high), t);

/**
 * Core samples as a geologist draws them, one per pillar and standing side by side over `width`:
 * every skill is a layer of coloured glass, the first one learned at the bottom. Layers differ in
 * thickness (a longer name makes a thicker one) and share the same total height.
 */
export function buildCoreSamples(pillars, width, { core: c, tones }) {
  const step = width / pillars.length;
  const parts = pillars.flatMap((pillar, p) => {
    const x = (p - (pillars.length - 1) / 2) * step;
    const foot = new THREE.CylinderGeometry(c.radius * 1.25, c.radius * 1.35, c.foot, c.segments).translate(x, c.foot / 2, 0);
    const weights = pillar.items.map((name) => 8 + name.length);
    const total = weights.reduce((a, b) => a + b, 0);
    const room = c.height - c.gap * pillar.items.length;
    let y = c.foot;
    const layers = pillar.items.map((_, i) => {
      const h = (room * weights[i]) / total;
      const disc = new THREE.CylinderGeometry(c.radius, c.radius, h, c.segments).translate(x, y + c.gap + h / 2, 0);
      y += h + c.gap;
      return paintObject(disc, { color: tone(tones[p % tones.length], i / Math.max(1, pillar.items.length - 1)), roughness: c.roughness, glow: c.glow });
    });
    // The thread that holds the layers: seen as a dark line between them.
    const thread = new THREE.CylinderGeometry(c.radius * 0.93, c.radius * 0.93, c.height - c.gap, c.segments, 1, true).translate(x, c.foot + c.height / 2, 0);
    return [paintObject(foot, { color: c.footColor, roughness: 0.3, metalness: 1 }), paintObject(thread, { color: '#1b1c1f', roughness: 0.6 }), ...layers];
  });
  const geometry = mergeGeometries(parts);
  parts.forEach((g) => g.dispose());
  return geometry;
}
