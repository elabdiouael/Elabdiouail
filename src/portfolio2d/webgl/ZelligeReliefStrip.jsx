'use client';

import { Suspense } from 'react';
import { LazyCanvas } from './LazyCanvas';
import { MiniEnvironment } from './MiniEnvironment';
import { RELIEF_ASPECT, ReliefTiles } from './ReliefTiles';

/** Wide tactile band of glazed zellige: glide the cursor to ripple tiles and sweep highlights. */
export default function ZelligeReliefStrip({ className }) {
  return (
    <div className={className} style={{ aspectRatio: RELIEF_ASPECT }} data-cursor="GLIDE">
      <LazyCanvas orthographic camera={{ position: [0, 0, 10], near: 0.1, far: 40 }} label="Interactive glazed zellige relief">
        <ambientLight intensity={0.2} />
        <directionalLight position={[-4, 3, 6]} intensity={1.6} />
        <Suspense fallback={null}>
          <MiniEnvironment intensity={0.9} />
        </Suspense>
        <ReliefTiles />
      </LazyCanvas>
    </div>
  );
}
