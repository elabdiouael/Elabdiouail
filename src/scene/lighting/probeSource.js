import * as THREE from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { gpuDone } from '@/scene/core/warmScene';
import { equirectToPmrem } from '@/scene/lighting/environmentMap';
import { createProbeRig, PROBE_ZONES, ROOM_PROBES } from '@/scene/lighting/roomProbes';

/** Photographs every room from its center, one room per frame. */
export async function captureProbes(gl, scene, onProgress) {
  const rig = createProbeRig(gl, scene);
  for (const [i, zone] of PROBE_ZONES.entries()) {
    rig.capture(zone);
    await gpuDone(gl);
    onProgress((i + 1) / PROBE_ZONES.length);
  }
  rig.dispose();
}

/**
 * Loads the same photographs from disk: 30 full renders of the museum a weak machine
 * does not have to make. A missing file leaves that room on the sky HDRI.
 */
export async function loadBakedProbes(gl, zones, onProgress = () => {}) {
  const loader = new HDRLoader().setDataType(THREE.HalfFloatType);
  const files = await Promise.all(zones.map((zone) => loader.loadAsync(ASSETS_CONFIG.probe(zone)).catch(() => null)));
  for (const [i, equirect] of files.entries()) {
    if (equirect) {
      equirect.mapping = THREE.EquirectangularReflectionMapping;
      ROOM_PROBES[zones[i]].target = equirectToPmrem(gl, equirect);
      equirect.dispose();
    }
    await gpuDone(gl);
    onProgress((i + 1) / files.length);
  }
}
