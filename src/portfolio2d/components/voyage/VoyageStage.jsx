'use client';

import { useMemo, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { VOYAGE } from '@/config/voyage.config';
import { WalkFeel } from '@/portfolio2d/feel/WalkFeel';
import { useMotionPrefs } from '@/portfolio2d/hooks/useMotionPrefs';
import { LAST, STOPS } from '@/portfolio2d/components/voyage/path';
import { Gate } from '@/portfolio2d/components/voyage/crossing/Gate';
import { Guide } from '@/portfolio2d/components/voyage/guide/Guide';
import { Pilot } from '@/portfolio2d/components/voyage/Pilot';
import { Sky } from '@/portfolio2d/components/voyage/Sky';
import { StillCut } from '@/portfolio2d/components/voyage/StillCut';
import { Stars } from '@/portfolio2d/components/voyage/Stars';
import { startDpr, useFrameBudget } from '@/portfolio2d/components/voyage/useFrameBudget';
import { Weather } from '@/portfolio2d/components/voyage/weather/Weather';
import { World } from '@/portfolio2d/components/voyage/World';
import styles from '@/portfolio2d/components/voyage/VoyageStage.module.css';

const { camera, stars, shards } = VOYAGE;

function Budget() {
  useFrameBudget();
  return null;
}

function Worlds({ isTouch, still }) {
  const square = useMemo(() => new THREE.PlaneGeometry(2, 2), []);
  return STOPS.flatMap((s, stop) => s.bodies.map((body, i) => (
    <World key={`${stop}-${i}`} body={body} stop={stop} sun={s.sun} geometry={square} shardCount={isTouch ? shards.countTouch : shards.count} still={still} />
  )));
}

/** What stands between the worlds. */
function Crossings({ isTouch }) {
  const upright = useThree((s) => s.size.width < s.size.height);
  return (
    <>
      {Array.from({ length: LAST }, (_, from) => <Gate key={from} from={from} isTouch={isTouch} upright={upright} />)}
      <Guide />
      <Weather isTouch={isTouch} />
      <WalkFeel />
    </>
  );
}

/** Compiles the worlds still ahead while the visitor reads the first one, so that no flight stutters. */
const compileAhead = ({ gl, scene, camera: eye }) => gl.compileAsync(scene, eye).catch(() => {});

/** The fixed full-screen voyage behind the 2D site. Default export so that next/dynamic can split it. */
export default function VoyageStage({ isTouch }) {
  const { reduced } = useMotionPrefs();
  const [dpr] = useState(() => startDpr(isTouch));
  return (
    <div className={styles.stage} aria-hidden="true">
      <Canvas
        flat
        dpr={dpr}
        camera={{ fov: camera.fov, near: camera.near, far: camera.far, position: [0, 0, 0] }}
        gl={{ antialias: false, depth: true, stencil: true, alpha: false, powerPreference: 'high-performance' }}
        onCreated={compileAhead}
      >
        <Pilot still={reduced} />
        <Sky />
        <Stars count={isTouch ? stars.countTouch : stars.count} still={reduced} />
        <Worlds isTouch={isTouch} still={reduced} />
        {reduced ? <StillCut /> : <Crossings isTouch={isTouch} />}
        <Budget />
      </Canvas>
    </div>
  );
}
