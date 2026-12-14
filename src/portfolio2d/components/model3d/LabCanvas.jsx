'use client';

import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { EngineeringCore } from '@/portfolio2d/components/model3d/models/EngineeringCore';
import { GlbModel } from '@/portfolio2d/components/model3d/models/GlbModel';
import { ZelligeMedallion } from '@/portfolio2d/components/model3d/models/ZelligeMedallion';
import styles from '@/portfolio2d/components/model3d/LabCanvas.module.css';

const { lab } = PORTFOLIO2D_CONFIG;

/** Studio reflections + a key light the visitor can swing around the model. */
function LabLights({ lightDeg }) {
  const get = useThree((s) => s.get);
  const key = useRef(null);
  useEffect(() => {
    const { gl, scene } = get();
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.75;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [get]);
  useFrame(() => {
    const a = THREE.MathUtils.degToRad(lightDeg);
    key.current?.position.set(Math.cos(a) * 6, 5.5, Math.sin(a) * 6);
  });
  return <directionalLight ref={key} intensity={2.6} color="#fff1dc" castShadow shadow-mapSize={[1024, 1024]} />;
}

/** Hands the renderer to the parent (snapshots) once it exists. */
function Bridge({ onReady }) {
  const get = useThree((s) => s.get);
  useEffect(() => onReady(get), [get, onReady]);
  return null;
}

function Model({ model, ...rest }) {
  if (model.kind === 'core') return <EngineeringCore {...rest} />;
  if (model.kind === 'medallion') return <ZelligeMedallion {...rest} />;
  return <GlbModel path={model.path} height={model.height} {...rest} />;
}

/**
 * The lab's WebGL viewport: orbit / zoom (OrbitControls with damping), a
 * draggable key light, soft contact shadow, and the chosen model. Renders
 * only while visible (`active`).
 */
export function LabCanvas({ model, settings, active, controlsRef, onReady }) {
  return (
    <Canvas
      className={styles.canvas}
      shadows
      dpr={[1, lab.maxDpr]}
      frameloop={active ? 'always' : 'never'}
      camera={{ fov: lab.camera.fov, position: lab.camera.position }}
      gl={{ antialias: true, toneMapping: THREE.AgXToneMapping }}
    >
      <LabLights lightDeg={settings.light} />
      <Suspense fallback={<Html center className={styles.loading}>Loading model…</Html>}>
        <Model key={model.id} model={model} color={settings.color} finish={settings.finish} wireframe={settings.wireframe} explode={settings.explode} />
      </Suspense>
      <ContactShadows position={[0, 0, 0]} opacity={0.45} scale={9} blur={2.6} far={4} />
      <OrbitControls ref={controlsRef} makeDefault enableZoom={settings.zoom} enableDamping dampingFactor={lab.orbit.damping} minDistance={lab.orbit.minDistance} maxDistance={lab.orbit.maxDistance} maxPolarAngle={Math.PI * 0.49} target={[0, 1.1, 0]} autoRotate={settings.autoRotate} autoRotateSpeed={lab.orbit.autoRotateSpeed} />
      <Bridge onReady={onReady} />
    </Canvas>
  );
}
