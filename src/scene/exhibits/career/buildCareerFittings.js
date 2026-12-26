import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CAREER_WALL } from '@/config/career.config';
import { CAREER_FACE, CAREER_NICHES, CAREER_TURN } from '@/data/careerNiches';
import { atlasHeight, atlasRects } from './careerAtlas';

const { atlas, glass, led, niche, rail, year } = CAREER_WALL;
const LIFT = 0.003;

/** Shows only a part of the picture ([x, y, w, h] in pixels, from its top) on a plane. */
function crop(plane, [x, y, w, h], height) {
  const uv = plane.attributes.uv;
  for (let i = 0; i < uv.count; i += 1) uv.setXY(i, (x + uv.getX(i) * w) / atlas.width, 1 - (y + (1 - uv.getY(i)) * h) / height);
  return plane;
}

/** Hung on the wall: local x along it, y up, z out into the room. */
const hang = (geometry, z, y, out = 0) => geometry.rotateY(CAREER_TURN).translate(CAREER_FACE + out, y, z);

/**
 * What the seven niches carry besides their object, merged into one geometry per material:
 * { rails, prints, years, glass, leds }.
 */
export function buildCareerFittings() {
  const count = CAREER_NICHES.length;
  const height = atlasHeight(count);
  const midY = (niche.y[0] + niche.y[1]) / 2;
  const tallY = niche.y[1] - niche.y[0];
  const each = (build) => mergeGeometries(CAREER_NICHES.map((n, i) => build(n, atlasRects(i, count))));
  return {
    rails: each(({ z }) => mergeGeometries([
      hang(new THREE.BoxGeometry(rail.width, rail.height, rail.thickness).translate(0, 0, -rail.thickness / 2).rotateX(-rail.tilt), z, rail.y, rail.out),
      // Arms from the wall to the back of the tilted plate, low enough to stay under it.
      ...[-1, 1].map((s) => hang(new THREE.BoxGeometry(rail.thickness, rail.arm.height, rail.arm.reach).translate(s * rail.width * 0.36, -rail.arm.height / 2, rail.arm.reach / 2), z, rail.y)),
    ])),
    prints: each(({ z }, rects) => hang(crop(new THREE.PlaneGeometry(rail.print.width, rail.print.height), rects.rail, height).translate(0, 0, LIFT).rotateX(-rail.tilt), z, rail.y, rail.out)),
    years: each(({ z }, rects) => hang(crop(new THREE.PlaneGeometry(year.width, year.height), rects.year, height), z, year.y, LIFT)),
    glass: each(({ z }) => hang(new THREE.PlaneGeometry(niche.width, tallY), z, midY, -glass.inset)),
    leds: each(({ z }) => hang(new THREE.BoxGeometry(niche.width - led.margin * 2, led.size[1], led.size[0]), z, niche.y[1] - led.size[1] / 2, -led.inset)),
  };
}
