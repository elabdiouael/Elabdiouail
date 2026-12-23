import * as THREE from 'three';
import { createSurface } from '@/scene/materials/createSurface';
import { ROBOT } from '@/config/robot.config';
import { attachKeyLight } from '@/scene/materials/keyLightChunk';
import { attachRobotFace } from './robotFaceChunk';
import { drawZellige } from './zelligeTexture';

/** Creates every material of the robot. `key` = its travelling light { position, color }, `face` = eye uniforms. */
export function createRobotMaterials() {
  const { colors, light, body } = ROBOT;
  const key = { position: new THREE.Vector3(), color: new THREE.Color(light.color) };
  const face = {
    uTime: { value: 0 }, uBlink: { value: 0 }, uTalk: { value: 0 }, uHappy: { value: 0 }, uThink: { value: 0 },
    uEyes: { value: new THREE.Color(colors.eyes).multiplyScalar(light.eyes) },
  };
  const band = drawZellige(...body.band.canvas, body.band.tiles, colors.zellige);
  const mats = {
    ceramic: createSurface({ color: colors.ceramic, roughness: 0.34, clearcoat: 0.55, clearcoatRoughness: 0.18 }),
    band: new THREE.MeshStandardMaterial({ map: band, roughness: 0.3 }),
    brass: new THREE.MeshStandardMaterial({ color: colors.brass, roughness: 0.27, metalness: 1 }),
    felt: new THREE.MeshStandardMaterial({ color: colors.felt, roughness: 0.96 }),
    tassel: new THREE.MeshStandardMaterial({ color: colors.tassel, roughness: 0.85 }),
    visor: createSurface({ color: colors.visor, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 }),
    glow: new THREE.MeshBasicMaterial({ color: new THREE.Color(colors.glow).multiplyScalar(light.glow) }),
  };
  ['ceramic', 'band', 'brass', 'felt', 'tassel', 'visor'].forEach((name) => attachKeyLight(mats[name], key));
  attachRobotFace(mats.visor, face);
  return {
    mats,
    key,
    face,
    dispose() {
      Object.values(mats).forEach((m) => m.dispose());
      band.dispose();
    },
  };
}
