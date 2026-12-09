'use client';

import { useEffect, useRef, useState } from 'react';
import { useThree } from '@react-three/fiber';
import { applyBakedLighting, disposeBakedAssets, fetchBakeManifest, loadBakedAssets } from '@/baking/lightmapRuntime';
import { setArchitecturalGIEnabled } from '@/scene/materials/architecturalGI';
import { selectBakedActive, useLightingStore } from '@/store/useLightingStore';

/**
 * Mounts the baked Cycles GI when /assets/baked/bake-manifest.json reports a bake,
 * else leaves the procedural Architectural GI running (no 404: a placeholder
 * manifest always ships). Re-applies when the Esc-menu lighting toggle flips.
 */
export function BakedLighting() {
  const scene = useThree((s) => s.scene);
  const gl = useThree((s) => s.gl);
  const invalidate = useThree((s) => s.invalidate);
  const active = useLightingStore(selectBakedActive);
  const setBakeStatus = useLightingStore((s) => s.setBakeStatus);
  const [bake, setBake] = useState(null);
  const assetsRef = useRef(null);

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') {
      import('@/baking/devExportHook').then((m) => m.installDevExportHook());
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchBakeManifest().then(async (manifest) => {
      if (cancelled) return;
      if (!manifest) { setBakeStatus('missing'); return; }
      setBakeStatus('loading');
      try {
        const assets = await loadBakedAssets(manifest, gl.capabilities.getMaxAnisotropy());
        if (cancelled) { disposeBakedAssets(assets); return; }
        assetsRef.current = assets;
        setBake({ manifest, assets });
        setBakeStatus('ready');
      } catch (err) {
        console.warn('[gi] baked lightmaps failed to load, using real-time GI', err);
        if (!cancelled) setBakeStatus('error');
      }
    });
    return () => {
      cancelled = true;
      if (assetsRef.current) disposeBakedAssets(assetsRef.current);
      assetsRef.current = null;
    };
  }, [gl, setBakeStatus]);

  useEffect(() => {
    if (!active || !bake) {
      setArchitecturalGIEnabled(true);
      return undefined;
    }
    const undo = applyBakedLighting(scene, bake.manifest, bake.assets);
    setArchitecturalGIEnabled(false);
    invalidate();
    return () => {
      undo();
      setArchitecturalGIEnabled(true);
    };
  }, [active, bake, scene, invalidate]);

  return null;
}
