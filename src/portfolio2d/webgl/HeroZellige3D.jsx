'use client';

import { Suspense, useEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { useMoodStore } from '@/store/useMoodStore';
import { LazyCanvas } from './LazyCanvas';
import { Medallion } from './Medallion';
import { MiniEnvironment } from './MiniEnvironment';

const H = PORTFOLIO2D_CONFIG.webgl.hero;

/** Hero centerpiece: interactive glazed zellige medallion (pointer tilt, drag to spin). */
export default function HeroZellige3D({ className }) {
  const wrap = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const drag = useRef(0);
  const mood = useMoodStore((s) => s.mood);

  useEffect(() => {
    const el = wrap.current;
    let down = null;
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
      if (down !== null) {
        drag.current += (e.clientX - down) * 0.01;
        down = e.clientX;
      }
    };
    const onDown = (e) => {
      down = e.clientX;
      el.setPointerCapture?.(e.pointerId);
    };
    const onUp = () => {
      down = null;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <div ref={wrap} className={className} data-cursor="DRAG 3D">
      <LazyCanvas camera={{ fov: H.fov, position: [0, 0, H.cameraZ] }} label="Interactive glazed Moroccan zellige medallion">
        <ambientLight intensity={0.15} />
        <directionalLight position={[3, 4, 5]} intensity={1.4} />
        <Suspense fallback={null}>
          <MiniEnvironment intensity={H.envIntensity[mood]} />
        </Suspense>
        <Medallion pointer={pointer} drag={drag} />
      </LazyCanvas>
    </div>
  );
}
