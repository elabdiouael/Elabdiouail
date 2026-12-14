'use client';

import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { useInView } from '../hooks/useInView';
import styles from './webgl.module.css';

/**
 * A small WebGL accent that only renders while on screen and the tab is
 * visible (frameloop "never" otherwise). R3F disposes the renderer and
 * forces a context loss when it unmounts (2D → 3D switch).
 */
export function LazyCanvas({ children, className = '', camera, orthographic = false, label, style }) {
  const ref = useRef(null);
  const active = useInView(ref);
  return (
    <div ref={ref} className={`${styles.stage} ${className}`} style={style} role={label ? 'img' : undefined} aria-label={label}>
      <Canvas
        frameloop={active ? 'always' : 'never'}
        dpr={[1, PORTFOLIO2D_CONFIG.webgl.maxDpr]}
        orthographic={orthographic}
        camera={camera}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power', toneMapping: THREE.AgXToneMapping, outputColorSpace: THREE.SRGBColorSpace }}
      >
        {children}
      </Canvas>
    </div>
  );
}
