'use client';

import { useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { SCENE_CONFIG } from '@/config/scene.config';
import { createZelligeTextures } from '@/scene/materials/zelligeTexture';

/** Glazed hand-cut zellige: clearcoated MeshPhysicalMaterial with per-tile normal tilt. */
export function ZelligeMaterial({ repeat = [1, 1] }) {
  const cfg = SCENE_CONFIG.zellige;
  const anisotropy = useThree((s) => s.gl.capabilities.getMaxAnisotropy());
  const tex = useMemo(
    () => createZelligeTextures(repeat[0], repeat[1], anisotropy),
    [repeat[0], repeat[1], anisotropy] // eslint-disable-line react-hooks/exhaustive-deps
  );

  useEffect(
    () => () => {
      if (!tex) return;
      tex.map.dispose();
      tex.normalMap.dispose();
      tex.roughnessMap.dispose();
    },
    [tex]
  );

  return (
    <meshPhysicalMaterial
      map={tex?.map || null}
      normalMap={tex?.normalMap || null}
      normalScale={[cfg.normalScale, cfg.normalScale]}
      roughnessMap={tex?.roughnessMap || null}
      roughness={1}
      metalness={0}
      clearcoat={cfg.clearcoat}
      clearcoatRoughness={cfg.clearcoatRoughness}
      envMapIntensity={cfg.envMapIntensity}
    />
  );
}
