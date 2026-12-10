'use client';

import { FURNITURE } from '@/config/furniture.config';
import { PROJECTS } from '@/data/exhibitRegistry';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { drawCinemaTablet } from './drawCinemaTablet';

/** Glowing cinema control tablet lying on the screening-lounge coffee table. */
export function CinemaTablet() {
  const t = FURNITURE.cinemaTablet;
  const texture = useCanvasTexture(drawCinemaTablet, t.canvas[0], t.canvas[1], PROJECTS);
  return (
    <group position={t.pos} rotation={[0, t.rotY, 0]}>
      <mesh position={[0, t.thickness / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[t.size[0], t.thickness, t.size[1]]} />
        <meshStandardMaterial color="#15171b" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, t.thickness + 0.0008, 0]} rotation={[-Math.PI / 2, 0, 0]} userData={{ noMerge: true }}>
        <planeGeometry args={[t.size[0] - t.bezel * 2, t.size[1] - t.bezel * 2]} />
        <meshStandardMaterial color="#000000" emissive="#ffffff" emissiveMap={texture} emissiveIntensity={t.emissive} roughness={0.15} />
      </mesh>
    </group>
  );
}
