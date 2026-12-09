'use client';

import { SCENE_CONFIG } from '@/config/scene.config';
import { TakaNiche } from '@/scene/architecture/TakaNiche';
import { FramedPrint } from '@/scene/props/FramedPrint';
import { WallPlate } from '@/scene/props/WallPlate';

/** Small real-world cues the eye expects: switches, outlets, niches, prints. */
export function MicroDetails() {
  const { microDetails: m } = SCENE_CONFIG;
  return (
    <group>
      {m.plates.map((p) => (
        <WallPlate key={p.pos.join()} type={p.type} position={p.pos} rotation={[0, p.yaw, 0]} />
      ))}
      {m.niches.map((n) => (
        <TakaNiche key={n.pos.join()} position={n.pos} rotation={[0, n.yaw, 0]} />
      ))}
      {m.prints.map((p) => (
        <FramedPrint key={p.pos.join()} position={p.pos} rotation={[0, p.yaw, 0]} variant={p.variant} />
      ))}
    </group>
  );
}
