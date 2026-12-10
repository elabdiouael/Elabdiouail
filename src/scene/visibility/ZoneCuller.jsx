'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MUSEUM } from '@/config/museum.config';
import { QUALITY_CONFIG } from '@/config/quality.config';
import { useGameStore } from '@/store/useGameStore';
import { forEachZoneObject } from './zoneRegistry';
import { buildPortals, visibleZones, zoneAt } from './zoneGraph';

const FRUSTUM = new THREE.Frustum();
const VIEW_PROJ = new THREE.Matrix4();

/**
 * Room-level portal culling: furniture and decor of rooms that the camera cannot
 * see through any doorway in view are hidden (no draw calls, no triangles).
 * Everything stays visible until the scene is ready and while the static sun
 * shadow map is being baked, so shaders compile and every prop casts its shadow.
 */
export function ZoneCuller() {
  const portals = useMemo(() => buildPortals(), []);
  const sceneReady = useGameStore((s) => s.sceneReady);
  const quality = useGameStore((s) => s.quality);
  const hold = useRef(0);
  const last = useRef('');

  useEffect(() => {
    hold.current = QUALITY_CONFIG.shadowBakeFrames + MUSEUM.culling.holdFrames;
    last.current = '';
  }, [sceneReady, quality]);

  useFrame(({ camera }) => {
    if (!useGameStore.getState().sceneReady || hold.current > 0) {
      hold.current = Math.max(0, hold.current - (useGameStore.getState().sceneReady ? 1 : 0));
      if (last.current !== 'all') forEachZoneObject((_, o) => (o.visible = true));
      last.current = 'all';
      return;
    }
    const camZone = zoneAt(camera.position.x, camera.position.z);
    if (!camZone) return;
    VIEW_PROJ.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    FRUSTUM.setFromProjectionMatrix(VIEW_PROJ);
    const seen = visibleZones(camZone, camera.position, FRUSTUM, portals);
    const key = [...seen].sort().join(',');
    if (key === last.current) return;
    last.current = key;
    forEachZoneObject((zone, o) => (o.visible = seen.has(zone)));
  });

  return null;
}
