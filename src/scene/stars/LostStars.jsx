'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { STARS } from '@/config/stars.config';
import { LOST_STARS } from '@/data/stars';
import { radialTexture } from '@/lib/radialTexture';
import { buildStar } from './starGeometry';
import { LostStar } from './LostStar';

const HERE = LOST_STARS.filter((s) => s.mode === '3d');

function build() {
  const { colors, emissive, halo } = STARS;
  const spot = radialTexture(128);
  return {
    star: buildStar(),
    gold: new THREE.MeshStandardMaterial({ color: colors.gold, metalness: 0.85, roughness: 0.28, emissive: colors.glow, emissiveIntensity: emissive }),
    spot,
    halo: new THREE.SpriteMaterial({ map: spot, color: colors.glow, transparent: true, opacity: halo.opacity, depthWrite: false, blending: THREE.AdditiveBlending }),
  };
}

/** The four lost stars that hide in the museum. */
export function LostStars() {
  const kit = useMemo(() => build(), []);
  useEffect(() => () => Object.values(kit).forEach((r) => r.dispose()), [kit]);
  return HERE.map((s) => <LostStar key={s.id} star={s} kit={kit} />);
}
