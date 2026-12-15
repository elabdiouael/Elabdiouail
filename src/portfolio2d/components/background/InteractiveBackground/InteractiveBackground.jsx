'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { BackgroundField } from '@/portfolio2d/components/background/InteractiveBackground/BackgroundField';
import { stageState } from '@/portfolio2d/components/background/InteractiveBackground/stageState';
import { ShardField } from '@/portfolio2d/components/background/ShardField/ShardField';
import styles from '@/portfolio2d/components/background/InteractiveBackground/InteractiveBackground.module.css';

const { stage } = PORTFOLIO2D_CONFIG;

/** Gentle camera parallax toward the cursor. */
function CameraRig() {
  useFrame(({ camera }, delta) => {
    const k = 1 - Math.exp(-Math.min(delta, 0.05) * 2);
    const p = stageState.pointer;
    const pos = camera.position;
    pos.x += (p.x * stage.camera.parallax - pos.x) * k;
    pos.y += (p.y * stage.camera.parallax - pos.y) * k;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/**
 * The fixed full-screen 3D stage behind the whole 2D site: background shader + GPU shard field. Default export so
 * it can be code-split with next/dynamic.
 */
export default function InteractiveBackground({ isTouch }) {
  const { shards } = PORTFOLIO2D_CONFIG;
  const count = isTouch ? shards.count.mobile : shards.count.desktop;
  return (
    <div className={styles.stage} aria-hidden="true">
      <Canvas
        dpr={[1, stage.maxDpr]}
        camera={{ fov: stage.camera.fov, position: [0, 0, stage.camera.z], near: 0.1, far: 60 }}
        gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: THREE.NoToneMapping }}
      >
        <BackgroundField />
        <ShardField count={count} compact={isTouch} />
        <CameraRig />
      </Canvas>
    </div>
  );
}
