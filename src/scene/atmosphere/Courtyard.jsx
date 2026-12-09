'use client';

import { useMemo } from 'react';
import { MUSEUM } from '@/config/museum.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { WorldBox } from '@/scene/architecture/WorldBox';
import { OliveTree } from '@/scene/atmosphere/OliveTree';
import { SwayingModel } from '@/scene/atmosphere/SwayingModel';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';

const fract = (v) => v - Math.floor(v);
const rand = (i, s) => fract(Math.sin(i * 127.1 + s * 311.7) * 43758.5453);

/** Deterministic row of scanned shrubs planted along the courtyard's back wall. */
function backWallShrubs(c) {
  const [hMin, hMax] = c.shrubHeights;
  const count = Math.floor((c.x[1] - c.x[0]) / c.shrubSpacing);
  return Array.from({ length: count }, (_, i) => ({
    key: `s${i}`,
    slot: rand(i, 7) > 0.5 ? 'shrubA' : 'shrubB',
    height: hMin + rand(i, 11) * (hMax - hMin),
    position: [c.x[0] + (i + 0.5) * c.shrubSpacing + (rand(i, 3) - 0.5), c.groundY, c.wallZ + 1.1 + rand(i, 5) * 0.5],
    rotation: [0, rand(i, 13) * Math.PI * 2, 0],
  }));
}

/** Sunlit courtyard beyond the lounge glazing (warm concrete walls, olives) + paved entrance forecourt. */
export function Courtyard() {
  const c = MUSEUM.courtyard;
  const f = MUSEUM.forecourt;
  const { colors, materials: m } = SCENE_CONFIG;
  const shrubs = useMemo(() => backWallShrubs(c), [c]);
  const w = c.x[1] - c.x[0];
  const d = c.z[1] - c.z[0];
  const cz = (c.z[0] + c.z[1]) / 2;

  return (
    <group>
      <WorldBox args={[w + 8, 0.1, d + 6]} position={[0, c.groundY - 0.05, cz - 3]} tile={1} receiveShadow>
        <PBRMaterial slot="grass" tile={3.2} color={colors.grassTint} roughness={1} />
      </WorldBox>
      <WorldBox args={[14, 0.04, 2.4]} position={[0, c.groundY + 0.02, c.z[1] - 1.2]} tile={1} receiveShadow>
        <SurfaceMaterial finish="stone" color={colors.courtyardPaving} roughness={m.floor.roughness + 0.25} />
      </WorldBox>
      <WorldBox args={[w + 0.6, c.wallHeight, 0.3]} position={[0, c.groundY + c.wallHeight / 2, c.wallZ]} tile={1} receiveShadow castShadow>
        <SurfaceMaterial finish="concrete" color={colors.courtyardWall} />
      </WorldBox>
      {[-1, 1].map((side) => (
        <WorldBox key={side} args={[0.3, c.wallHeight, d]} position={[side * (w / 2 + 0.15), c.groundY + c.wallHeight / 2, cz]} tile={1} receiveShadow>
          <SurfaceMaterial finish="concrete" color={colors.courtyardWall} />
        </WorldBox>
      ))}
      <WorldBox args={[f.x[1] - f.x[0], 0.1, f.z[1] - f.z[0]]} position={[0, f.groundY - 0.05, (f.z[0] + f.z[1]) / 2]} tile={1} receiveShadow>
        <SurfaceMaterial finish="stone" color={colors.courtyardPaving} />
      </WorldBox>
      {c.oliveTrees.map((t) => (
        <OliveTree key={t.pos.join()} position={t.pos} scale={t.scale} groundY={c.groundY} />
      ))}
      {shrubs.map(({ key, ...s }) => (
        <SwayingModel key={key} baseY={c.groundY} {...s} />
      ))}
    </group>
  );
}
