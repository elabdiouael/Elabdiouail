'use client';

import { CINEMA } from '@/config/cinema.config';
import { wallMount } from '@/data/placements';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { CINEMA_PROJECTS } from '@/scene/interactions/seatRegistry';
import { drawProgramme } from './drawProgramme';

/** Lightbox beside the foyer door with tonight's programme. */
export function ProgrammeBoard() {
  const { board: b } = CINEMA.foyer;
  const texture = useCanvasTexture(drawProgramme, b.canvas[0], b.canvas[1], CINEMA_PROJECTS);
  const mount = wallMount(b.wall, b.along, b.side, b.y);
  return (
    <group position={mount.position} rotation={mount.rotation}>
      <mesh position={[0, 0, b.depth / 2]}>
        <boxGeometry args={[b.w + b.frame * 2, b.h + b.frame * 2, b.depth]} />
        <meshStandardMaterial color={CINEMA.colors.brass} metalness={0.8} roughness={0.36} />
      </mesh>
      <mesh position={[0, 0, b.depth + 0.002]}>
        <planeGeometry args={[b.w, b.h]} />
        <meshBasicMaterial map={texture} color={[b.emissive, b.emissive, b.emissive]} />
      </mesh>
    </group>
  );
}
