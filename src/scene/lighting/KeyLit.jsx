'use client';

import { useLayoutEffect, useRef } from 'react';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { attachKeyLight } from '@/scene/materials/keyLightChunk';
import { buildTrackLayout } from '@/scene/lighting/trackLayout';
import { selectBakedActive, useLightingStore } from '@/store/useLightingStore';

const HEADS = new Map(buildTrackLayout().heads.map((h) => [h.key, h.position]));

/**
 * Lights its children with the track head aimed at them (`head` = key in trackLayout),
 * evaluated in their own shaders only. Lightmapped plinths already show that light;
 * this gives the sculpture on top the same modelling and highlights.
 */
export function KeyLit({ head, children }) {
  const ref = useRef(null);
  const baked = useLightingStore(selectBakedActive);
  useLayoutEffect(() => {
    const position = HEADS.get(head);
    if (!baked || !position) return undefined;
    const swapped = [];
    ref.current.traverse((o) => {
      if (!o.isMesh || !o.material.isMeshStandardMaterial) return;
      const shared = o.material;
      o.material = shared.clone();
      o.material.onBeforeCompile = shared.onBeforeCompile;
      o.material.customProgramCacheKey = shared.customProgramCacheKey;
      o.userData.noMerge = true;
      attachKeyLight(o.material, { position, ...LIGHTING_CONFIG.track.key });
      swapped.push([o, shared]);
    });
    return () => swapped.forEach(([o, shared]) => {
      o.material.dispose();
      o.material = shared;
    });
  }, [baked, head]);
  return <group ref={ref}>{children}</group>;
}
