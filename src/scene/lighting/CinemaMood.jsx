'use client';

import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { VISITOR_CONFIG } from '@/config/visitor.config';
import { seatContextNow } from '@/scene/interactions/seatContext';
import { cinemaMood } from './cinemaMood';

/** Eases the cinema mood toward "dimmed" while the visitor sits in the cinema. */
export function CinemaMood() {
  useFrame((_, delta) => {
    const { dim, lambda } = VISITOR_CONFIG.cinemaMood;
    const target = seatContextNow()?.context === 'cinema' ? dim : 0;
    cinemaMood.level = THREE.MathUtils.damp(cinemaMood.level, target, lambda, delta);
  });
  return null;
}
