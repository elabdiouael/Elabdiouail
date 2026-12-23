'use client';

import { useEffect, useLayoutEffect, useState } from 'react';
import { useThree } from '@react-three/fiber';
import { applyBakedLighting, disposeBakedAssets, fetchBakeManifest, loadBakedAssets, matchShell } from '@/baking/lightmapRuntime';
import { findLightmapGuests } from '@/baking/lightmapGuests';
import { GI_CONFIG } from '@/config/gi.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { environmentMap } from '@/scene/lighting/environmentMap';
import { ROOM_PROBES } from '@/scene/lighting/roomProbes';
import { setArchitecturalGIEnabled } from '@/scene/materials/architecturalGI';
import { selectBakedActive, useLightingStore } from '@/store/useLightingStore';

/** Reflections of a polished floor: its room's probe (the HDRI stands in until it is captured). */
function floorProbe(mesh) {
  const room = ROOM_PROBES[mesh.userData.probeZone];
  if (!room) return null;
  const texture = room.target?.texture ?? environmentMap.texture;
  return { texture, min: room.min, max: room.max, position: room.position, intensity: GI_CONFIG.baked.floorProbe.intensity * mesh.material.envMapIntensity };
}

/**
 * Mounts the baked Cycles GI when /assets/baked/bake-manifest.json reports a bake
 * made for this shell, else leaves the procedural Architectural GI running (no 404: a
 * manifest always ships). Re-applies when the Esc-menu lighting toggle flips.
 */
export function BakedLighting() {
  const get = useThree((s) => s.get);
  const active = useLightingStore(selectBakedActive);
  const [bake, setBake] = useState(null);

  useEffect(() => {
    let cancelled = false;
    let assets = null;
    const { setBakeStatus, setLightingReady } = useLightingStore.getState();
    const load = async () => {
      const manifest = await fetchBakeManifest();
      const { gl, scene } = get();
      const meshes = manifest && !cancelled ? matchShell(scene, manifest) : [];
      if (!meshes.length) return 'missing';
      setBakeStatus('loading');
      assets = await loadBakedAssets(manifest, Math.min(SCENE_CONFIG.anisotropy.lightmap, gl.capabilities.getMaxAnisotropy()));
      if (cancelled) disposeBakedAssets(assets);
      else setBake({ manifest, assets, meshes });
      return 'ready';
    };
    load()
      .catch((err) => {
        console.warn('[gi] baked lightmaps failed to load, using real-time GI', err);
        return 'error';
      })
      .then((status) => {
        if (cancelled) return;
        setBakeStatus(status);
        if (status !== 'ready' || !useLightingStore.getState().preferBaked) setLightingReady();
      });
    return () => {
      cancelled = true;
      if (assets) disposeBakedAssets(assets);
    };
  }, [get]);

  useLayoutEffect(() => {
    if (!active || !bake) return undefined;
    const guests = findLightmapGuests(get().scene, bake.meshes);
    const undo = applyBakedLighting(bake.meshes, bake.manifest, bake.assets, floorProbe, guests);
    setArchitecturalGIEnabled(false);
    useLightingStore.getState().setLightingReady();
    get().invalidate();
    return () => {
      undo();
      setArchitecturalGIEnabled(true);
    };
  }, [active, bake, get]);

  return null;
}
