'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { FURNITURE } from '@/config/furniture.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { GroundedMonolith } from '@/scene/architecture/GroundedMonolith';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { KeyLit } from '@/scene/lighting/KeyLit';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';
import { MuseumLabel } from './MuseumLabel';

/** Half-round vertical flutes on all four faces of the plinth body (one instanced draw). */
function Flutes({ w, d, y0, h }) {
  const f = FURNITURE.plinthFlutes;
  const ref = useRef(null);
  const items = useMemo(() => {
    const y = y0 + h / 2;
    const row = (len) => {
      const n = Math.floor((len - f.inset * 2) / f.pitch);
      return Array.from({ length: n + 1 }, (_, i) => -((n * f.pitch) / 2) + i * f.pitch);
    };
    return [
      ...[-1, 1].flatMap((s) => row(w).map((a) => new THREE.Vector3(a, y, (s * d) / 2))),
      ...[-1, 1].flatMap((s) => row(d).map((a) => new THREE.Vector3((s * w) / 2, y, a))),
    ];
  }, [w, d, y0, h, f]);
  const geo = useMemo(() => new THREE.CylinderGeometry(f.radius, f.radius, h - 0.04, 8, 1, false), [f.radius, h]);
  useEffect(() => () => geo.dispose(), [geo]);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    items.forEach((p, i) => ref.current.setMatrixAt(i, m.makeTranslation(p.x, p.y, p.z)));
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [items]);
  return (
    <instancedMesh ref={ref} args={[geo, undefined, items.length]} castShadow receiveShadow>
      <SurfaceMaterial finish="stone" color={FURNITURE.plinthColor} />
    </instancedMesh>
  );
}

/** Fluted travertine museum plinth: toe-kick + LED, chamfered cap, label stand, sculpture on top. */
export function SculpturePlinth({ plinth }) {
  const { pos, size, object, label } = plinth;
  const [w, h, d] = size;
  const g = SCENE_CONFIG.grounding;
  const lbl = FURNITURE.plinthLabel;
  const bodyH = h - g.toeHeight - g.capHeight;
  return (
    <group position={pos}>
      <GroundedMonolith name={`shell_plinth_${plinth.key}`} w={w} h={h} d={d} capFinish="stone" capColor="#cbb795">
        <SurfaceMaterial finish="stone" color={FURNITURE.plinthColor} />
      </GroundedMonolith>
      <Flutes w={w} d={d} y0={g.toeHeight} h={bodyH} />
      {object && (
        <KeyLit head={plinth.key}>
          <ArchvizModel slot={object.slot} height={object.height} position={[0, h, 0]} rotation={[0, object.rotY, 0]} />
        </KeyLit>
      )}
      {label && <MuseumLabel label={label} position={plinth.labelAt ? [plinth.labelAt[0], 0, plinth.labelAt[1]] : [Math.sign(pos[0] || 1) * lbl.offset[0], 0, lbl.offset[1] + d / 2]} />}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[w / 2, h / 2, d / 2]} position={[0, h / 2, 0]} />
      </RigidBody>
    </group>
  );
}
