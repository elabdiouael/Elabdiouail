import * as THREE from 'three';
import { ROBOT } from '@/config/robot.config';
import { attachRobotFace } from '@/scene/robot/robotFaceChunk';
import { drawZellige } from '@/scene/robot/zelligeTexture';

/** Drawn after everything the voyage draws; within itself Zelli hides what is behind. */
const LAST = { transparent: true, depthTest: true, depthWrite: true };

/** Zelli's materials outside the museum: no room to mirror, two lamps instead. `face` = its eyes. */
export function createGuideMaterials() {
  const { colors, light, body } = ROBOT;
  const face = {
    uTime: { value: 0 }, uBlink: { value: 0 }, uTalk: { value: 0 }, uHappy: { value: 0 }, uThink: { value: 0 },
    uEyes: { value: new THREE.Color(colors.eyes).multiplyScalar(light.eyes) },
  };
  const band = drawZellige(...body.band.canvas, body.band.tiles, colors.zellige);
  const mats = {
    ceramic: new THREE.MeshStandardMaterial({ ...LAST, color: colors.ceramic, roughness: 0.38 }),
    band: new THREE.MeshStandardMaterial({ ...LAST, map: band, roughness: 0.35 }),
    brass: new THREE.MeshStandardMaterial({ ...LAST, color: colors.brass, roughness: 0.4, metalness: 0.35 }),
    felt: new THREE.MeshStandardMaterial({ ...LAST, color: colors.felt, roughness: 0.95 }),
    tassel: new THREE.MeshStandardMaterial({ ...LAST, color: colors.tassel, roughness: 0.85 }),
    visor: new THREE.MeshStandardMaterial({ ...LAST, color: colors.visor, roughness: 0.16 }),
    glow: new THREE.MeshBasicMaterial({ ...LAST, color: colors.glow }),
  };
  attachRobotFace(mats.visor, face);
  return {
    mats,
    face,
    dispose() {
      Object.values(mats).forEach((m) => m.dispose());
      band.dispose();
    },
  };
}
