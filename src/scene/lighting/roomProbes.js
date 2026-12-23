import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { bootPreset } from '@/lib/bootPreset';
import { MUSEUM } from '@/config/museum.config';
import { forEachZoneObject } from '@/scene/visibility/zoneRegistry';

const HALF_WALL = MUSEUM.wallThickness / 2;

/**
 * One reflection probe per room, captured at eye height in its center:
 * { target (PMREM), position, min, max }. min / max are the finished room faces used
 * to box-project floor reflections. `texture` keeps its identity when re-captured.
 */
export const ROOM_PROBES = Object.fromEntries(
  Object.entries(MUSEUM.zones).map(([key, z]) => [key, {
    target: null,
    position: new THREE.Vector3((z.x[0] + z.x[1]) / 2, LIGHTING_CONFIG.probes.height, (z.z[0] + z.z[1]) / 2),
    min: new THREE.Vector3(z.x[0] + HALF_WALL, 0, z.z[0] + HALF_WALL),
    max: new THREE.Vector3(z.x[1] - HALF_WALL, z.h, z.z[1] - HALF_WALL),
  }]),
);
export const PROBE_ZONES = Object.keys(ROOM_PROBES);

/** Reusable capture rig: { cube, capture(zone), dispose() }. */
export function createProbeRig(gl, scene) {
  const cfg = LIGHTING_CONFIG.probes;
  const pmrem = new THREE.PMREMGenerator(gl);
  const cube = new THREE.WebGLCubeRenderTarget(bootPreset().probeResolution, { type: THREE.HalfFloatType });
  const camera = new THREE.CubeCamera(cfg.near, cfg.far, cube);
  return {
    cube,
    capture(zone) {
      const probe = ROOM_PROBES[zone];
      const hidden = [];
      forEachZoneObject((_, o) => {
        if (!o.visible) hidden.push(o);
        o.visible = true;
      });
      camera.position.copy(probe.position);
      camera.update(gl, scene);
      probe.target = pmrem.fromCubemap(cube.texture, probe.target);
      hidden.forEach((o) => (o.visible = false));
    },
    dispose() {
      cube.dispose();
      pmrem.dispose();
    },
  };
}

/** Points every lightmapped floor at the probe of the room it lies in. */
export function bindFloorProbes(scene) {
  scene.traverse((o) => {
    const target = ROOM_PROBES[o.userData?.probeZone]?.target;
    if (target && o.material.userData.roomProbe) o.material.envMap = target.texture;
  });
}

export function disposeRoomProbes() {
  Object.values(ROOM_PROBES).forEach((p) => {
    p.target?.dispose();
    p.target = null;
  });
}
