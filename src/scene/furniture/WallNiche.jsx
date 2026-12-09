'use client';

import { wallMount } from '@/data/placements';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';

const BOARD = 0.03;

/**
 * Oak shadow-box display niche mounted on a wall, lit by a concealed LED strip
 * under its top board (see coveLayout), holding one ceramic piece.
 */
export function WallNiche({ niche }) {
  const { position, rotation } = wallMount(niche.wall, niche.along, niche.side, niche.y, 0);
  const { w, h, d } = niche;
  const boards = [
    { key: 'top', pos: [0, h / 2 - BOARD / 2, d / 2], size: [w, BOARD, d] },
    { key: 'bottom', pos: [0, -h / 2 + BOARD / 2, d / 2], size: [w, BOARD, d] },
    { key: 'left', pos: [-w / 2 + BOARD / 2, 0, d / 2], size: [BOARD, h, d] },
    { key: 'right', pos: [w / 2 - BOARD / 2, 0, d / 2], size: [BOARD, h, d] },
  ];

  return (
    <group position={position} rotation={rotation}>
      {boards.map((b) => (
        <mesh key={b.key} position={b.pos} castShadow receiveShadow>
          <boxGeometry args={b.size} />
          <SurfaceMaterial finish="oak" />
        </mesh>
      ))}
      <mesh position={[0, 0, 0.006]}>
        <planeGeometry args={[w - BOARD * 2, h - BOARD * 2]} />
        <meshStandardMaterial color="#efe3cf" emissive="#ffcf9a" emissiveIntensity={0.35} roughness={0.9} />
      </mesh>
      {niche.object && (
        <ArchvizModel slot={niche.object.slot} height={niche.object.height} position={[0, -h / 2 + BOARD, d * 0.5]} />
      )}
    </group>
  );
}
