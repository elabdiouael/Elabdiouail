'use client';

import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { visitorPose } from '@/lib/visitorPose';

/** Mirrors the camera's floor position and heading into `visitorPose` for the HUD. */
export function PoseTracker() {
  const dir = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera }) => {
    camera.getWorldDirection(dir);
    visitorPose.x = camera.position.x;
    visitorPose.z = camera.position.z;
    visitorPose.yaw = Math.atan2(-dir.x, -dir.z);
    visitorPose.ready = true;
  });
  return null;
}
