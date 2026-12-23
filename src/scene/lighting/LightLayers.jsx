'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CINEMA } from '@/config/cinema.config';
import { GI_CONFIG } from '@/config/gi.config';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { moodState } from '@/lib/moodState';
import { getScreenSource } from '@/scene/exhibits/videoExhibitManager';
import { seatContextNow } from '@/scene/interactions/seatContext';
import { CINEMA_PROJECTS } from '@/scene/interactions/seatRegistry';
import { LIGHT_LAYERS } from '@/scene/materials/bakedLightChunk';
import { useVisitorStore } from '@/store/useVisitorStore';
import { sampleScreenColor } from './screenColor';

const { damp, clamp, lerp } = THREE.MathUtils;
/** Color of the picture on the hero screen (linear, after the artistic gain). */
const film = new THREE.Color();
const LUMA = [0.2126, 0.7152, 0.0722];

/** Pushes `color` away from its own grey, keeping its luminance. */
function saturate(color, k) {
  const l = color.r * LUMA[0] + color.g * LUMA[1] + color.b * LUMA[2];
  return color.setRGB(Math.max(0, l + (color.r - l) * k), Math.max(0, l + (color.g - l) * k), Math.max(0, l + (color.b - l) * k));
}

/**
 * Live switchboard of the light layers: daylight follows the time of day, the house
 * lights dim when the visitor takes a cinema seat, and the film layer takes the color
 * of whatever plays on the hero screen. Three uniform writes relight every room.
 */
export function LightLayers() {
  const reduced = useReducedMotionRef();
  const clock = useRef(Infinity);
  const level = useRef(CINEMA.house.standing);
  const day = useMemo(() => ({ color: new THREE.Color(), night: new THREE.Color(GI_CONFIG.baked.night.daylight), white: new THREE.Color('#ffffff'), sun: new THREE.Color(), fixtures: new THREE.Color(GI_CONFIG.baked.fixturesTint) }), []);

  useFrame((state, delta) => {
    const { house, filmLight: f, screen } = CINEMA;
    const { night, sunTint } = GI_CONFIG.baked;
    const daytime = clamp(moodState.sunK, 0, 1);
    day.color.copy(day.night).multiplyScalar(night.daylightLevel).lerp(day.sun.copy(day.white).lerp(moodState.sunColor, sunTint), daytime).multiplyScalar(lerp(1, moodState.hemiK, daytime));
    LIGHT_LAYERS.daylight.value.copy(day.color);
    LIGHT_LAYERS.fixtures.value.copy(day.fixtures).multiplyScalar(lerp(night.fixtures, 1, daytime));

    const seated = seatContextNow()?.context === 'cinema';
    level.current = damp(level.current, seated ? house.seated : house.standing, house.lambda, delta);
    LIGHT_LAYERS.house.value.setScalar(level.current);

    clock.current += delta * 1000;
    if (clock.current >= LIGHTING_CONFIG.screenBounce.sampleMs) {
      clock.current = 0;
      const project = CINEMA_PROJECTS[useVisitorStore.getState().cinemaIndex];
      if (sampleScreenColor(getScreenSource(project?.id), film)) {
        saturate(film, f.saturation).multiplyScalar(screen.gain * f.gain);
        film.r = Math.max(film.r, f.minLevel); film.g = Math.max(film.g, f.minLevel); film.b = Math.max(film.b, f.minLevel);
      }
    }
    const t = state.clock.elapsedTime;
    const flicker = reduced.current ? 1 : 1 + f.flicker * 0.5 * (Math.sin(t * 2.3) + Math.sin(t * 5.1 + 1.7) * 0.5);
    const { value } = LIGHT_LAYERS.film;
    ['r', 'g', 'b'].forEach((c) => { value[c] = damp(value[c], film[c] * flicker, f.lambda, delta); });
  });
  return null;
}
