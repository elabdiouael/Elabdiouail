'use client';

import { useMemo } from 'react';
import { DECOR } from '@/config/decor.config';
import { wallMount } from '@/data/placements';
import { FrameDropShadow } from '@/scene/exhibits/FrameDropShadow';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { drawAbstractArt } from './drawAbstractArt';

/** Framed print: frame body, mat + generated artwork on one face, soft wall shadow (3 draws). */
export function ArtFrame({ art }) {
  const f = DECOR.frame;
  const fin = DECOR.frameFinishes[art.finish];
  const mount = useMemo(() => wallMount(art.wall, art.along, art.side, art.y, f.standoff), [art, f]);
  const fw = art.w - 2 * f.border;
  const fh = art.h - 2 * f.border;
  const data = useMemo(() => ({ style: art.style, palette: art.palette, mat: f.mat / fw, matColor: f.matColor }), [art, f, fw]);
  const texture = useCanvasTexture(drawAbstractArt, f.canvasWidth, Math.round((f.canvasWidth * fh) / fw), data);
  return (
    <group position={mount.position} rotation={mount.rotation}>
      <FrameDropShadow w={art.w} h={art.h} standoff={f.standoff} />
      <mesh position={[0, 0, f.depth / 2]} castShadow>
        <boxGeometry args={[art.w, art.h, f.depth]} />
        <meshStandardMaterial color={fin.color} metalness={fin.metalness} roughness={fin.roughness} />
      </mesh>
      <mesh position={[0, 0, f.depth + 0.0008]}>
        <planeGeometry args={[fw, fh]} />
        <meshStandardMaterial map={texture} roughness={0.8} />
      </mesh>
    </group>
  );
}
