'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { selectBakedActive, useLightingStore } from '@/store/useLightingStore';
import { useQualityPreset } from '@/hooks/useQualityPreset';
import { getActiveScreens, getScreenSource } from '@/scene/exhibits/videoExhibitManager';
import { seatContextNow } from '@/scene/interactions/seatContext';
import { sampleScreenColor } from './screenColor';

RectAreaLightUniformsLib.init();
const tmpColor = new THREE.Color();

/**
 * Soft, live-colored light spilling from the playing cinema screens onto the
 * dark walls, seats and carpet: a fixed pool of RectAreaLights (count per preset,
 * so shaders never recompile) parked on the nearest playing screens, each tinted
 * with its screen's average color. Real-time lighting only: baked mode has the
 * path-traced film layer instead (LightLayers).
 */
export function ScreenBounceLights() {
  const quality = useQualityPreset();
  const baked = useLightingStore(selectBakedActive);
  const count = baked ? 0 : quality.screenBounceLights;
  const refs = useRef([]);
  const clock = useRef(0);
  const colors = useMemo(() => Array.from({ length: count }, () => new THREE.Color(0, 0, 0)), [count]);
  const { station } = SCENE_CONFIG;

  useFrame((_, delta) => {
    const cfg = LIGHTING_CONFIG.screenBounce;
    clock.current += delta * 1000;
    const resample = clock.current >= cfg.sampleMs;
    if (resample) clock.current = 0;
    const screens = getActiveScreens();
    const boost = seatContextNow()?.context === 'cinema' ? cfg.cinemaBoost : 1;
    refs.current.forEach((light, i) => {
      if (!light) return;
      const s = screens[i];
      if (!s) {
        light.intensity = 0;
        return;
      }
      light.width = s.size.w;
      light.height = s.size.h;
      light.position.copy(s.position).addScaledVector(s.normal, cfg.offset);
      light.lookAt(light.position.x + s.normal.x, light.position.y + s.normal.y, light.position.z + s.normal.z);
      if (resample && sampleScreenColor(getScreenSource(s.id), tmpColor)) {
        const level = Math.max(cfg.minLevel, Math.max(tmpColor.r, tmpColor.g, tmpColor.b));
        colors[i].copy(tmpColor).multiplyScalar(1 / level);
        light.userData.level = level;
      }
      light.color.copy(colors[i]);
      light.intensity = cfg.intensity * boost * (light.userData.level ?? cfg.minLevel) * station.screenEmissive;
    });
  });

  return (
    <group>
      {colors.map((_, i) => (
        <rectAreaLight
          key={i}
          ref={(el) => (refs.current[i] = el)}
          intensity={0}
        />
      ))}
    </group>
  );
}
