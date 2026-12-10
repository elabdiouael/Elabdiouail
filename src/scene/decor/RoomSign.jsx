'use client';

import { useMemo } from 'react';
import { DECOR } from '@/config/decor.config';
import { wallMount } from '@/data/placements';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { getFrameMaterial } from '@/scene/materials/sharedMaterials';
import { drawRoomSign } from './drawRoomSign';

/** Dimensional bronze room sign floating above a doorway (softly self-lit so it reads in the dark cinema). */
export function RoomSign({ sign }) {
  const c = DECOR.sign;
  const mount = useMemo(() => wallMount(sign.wall, sign.along, sign.side, c.y, c.standoff), [sign, c]);
  const data = useMemo(
    () => ({ tag: sign.tag, title: sign.title, meta: sign.meta, colors: { plate: c.plate, text: c.text, accent: c.accent, meta: c.meta } }),
    [sign, c]
  );
  const texture = useCanvasTexture(drawRoomSign, c.canvasWidth, Math.round((c.canvasWidth * c.h) / c.w), data);
  return (
    <group position={mount.position} rotation={mount.rotation}>
      <mesh position={[0, 0, c.depth / 2]} material={getFrameMaterial()} castShadow>
        <boxGeometry args={[c.w + 0.02, c.h + 0.02, c.depth]} />
      </mesh>
      <mesh position={[0, 0, c.depth + 0.001]}>
        <planeGeometry args={[c.w, c.h]} />
        <meshStandardMaterial map={texture} emissiveMap={texture} emissive="#ffffff" emissiveIntensity={c.emissive} metalness={c.metalness} roughness={c.roughness} />
      </mesh>
    </group>
  );
}
