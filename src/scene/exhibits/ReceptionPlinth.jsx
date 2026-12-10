'use client';

import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import { PROFILE } from '@/data/cv';
import { ABOUT_EXHIBIT } from '@/data/exhibitRegistry';
import { GroundedMonolith } from '@/scene/architecture/GroundedMonolith';
import { drawReception } from '@/scene/exhibits/drawCvPanels';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { useFocusRegistration } from '@/scene/exhibits/useFocusRegistration';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';
import { VisitorTerminal } from './VisitorTerminal';

const DATA = { profile: PROFILE };

/** Concrete reception desk: chamfered oak top, engraved name, Visitor Terminal + desk dressing, toe-kick LED. */
export function ReceptionPlinth() {
  const { reception: r } = SCENE_CONFIG;
  const texture = useCanvasTexture(drawReception, r.canvasWidth, Math.round(r.canvasWidth * 0.3), DATA);
  const ref = useFocusRegistration(ABOUT_EXHIBIT.id);

  return (
    <group position={r.position}>
      <GroundedMonolith name="shell_desk_reception" w={r.w} h={r.h} d={r.d} capFinish="oak">
        <SurfaceMaterial finish="concrete" />
      </GroundedMonolith>
      <mesh ref={ref} position={[0, r.h * 0.52, r.d / 2 + 0.002]}>
        <planeGeometry args={[r.w * 0.9, r.w * 0.9 * 0.3]} />
        <meshStandardMaterial map={texture} transparent roughness={0.8} depthWrite={false} />
      </mesh>
      <VisitorTerminal />
      {r.props.map(([slot, x, z, height, rotY]) => (
        <ArchvizModel key={slot} slot={slot} height={height} position={[x, r.h, z]} rotation={[0, rotY, 0]} />
      ))}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[r.w / 2, r.h / 2, r.d / 2]} position={[0, r.h / 2, 0]} />
      </RigidBody>
    </group>
  );
}
