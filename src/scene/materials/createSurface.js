import * as THREE from 'three';
import { bootPreset } from '@/lib/bootPreset';

const PHYSICAL_ONLY = ['clearcoat', 'clearcoatRoughness', 'clearcoatNormalMap', 'sheen', 'sheenColor', 'sheenRoughness', 'transmission', 'ior'];

/** Drops the clearcoat / sheen props a MeshStandardMaterial does not know. */
export function standardProps(props) {
  return Object.fromEntries(Object.entries(props).filter(([key]) => !PHYSICAL_ONLY.includes(key)));
}

/** MeshPhysicalMaterial, or its cheaper standard twin on the Lite preset (one lobe instead of two). */
export function createSurface(props) {
  return bootPreset().physical ? new THREE.MeshPhysicalMaterial(props) : new THREE.MeshStandardMaterial(standardProps(props));
}
