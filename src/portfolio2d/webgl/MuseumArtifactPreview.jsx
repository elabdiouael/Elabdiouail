'use client';

import { Suspense, useRef } from 'react';
import { ContactShadows } from '@react-three/drei';
import { LazyCanvas } from './LazyCanvas';
import { ArtifactModel } from './ArtifactModel';
import { MiniEnvironment } from './MiniEnvironment';

/** Frosted showcase holding the museum's marble bust — the same object that stands in the 3D atrium. */
export default function MuseumArtifactPreview({ className }) {
  const host = useRef(null);
  return (
    <div ref={host} className={className} data-cursor="ARTIFACT">
      <LazyCanvas camera={{ fov: 30, position: [0, 1.1, 4.6] }} label="Marble bust from the 3D museum atrium, turning with scroll">
        <ambientLight intensity={0.2} />
        <spotLight position={[2, 5, 3]} angle={0.5} penumbra={0.8} intensity={30} />
        <Suspense fallback={null}>
          <MiniEnvironment intensity={0.8} />
          <group position={[0, -0.9, 0]}>
            <ArtifactModel host={host} />
            <ContactShadows position={[0, 0.001, 0]} opacity={0.45} scale={3} blur={2.4} far={1.6} resolution={256} frames={1} />
          </group>
        </Suspense>
      </LazyCanvas>
    </div>
  );
}
