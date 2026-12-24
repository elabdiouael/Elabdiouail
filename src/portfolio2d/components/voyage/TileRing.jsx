'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { VOYAGE } from '@/config/voyage.config';
import { starPoints } from '@/lib/zellige';
import { crossing } from '@/portfolio2d/components/voyage/crossing/crossingState';
import { copyMask } from '@/portfolio2d/components/voyage/crossing/showWorld';
import { tileFragment, tileVertex } from '@/portfolio2d/components/voyage/tileShader';

const { tiles } = VOYAGE;
const NEVER = [2, 3];

function starGeometry(count) {
  const shape = new THREE.ShapeGeometry(new THREE.Shape(starPoints().map(([x, y]) => new THREE.Vector2(x * 2, y * 2))));
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = shape.index;
  geo.setAttribute('position', shape.getAttribute('position'));
  geo.setAttribute('normal', shape.getAttribute('normal'));
  const seeds = Float32Array.from({ length: count * 4 }, (_, i) => THREE.MathUtils.seededRandom(i === 0 ? 7 : undefined));
  geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 4));
  geo.instanceCount = count;
  return geo;
}

/** The ring of tiles around a planet; `world` = the planet's material, whose state it follows. */
export function TileRing({ body, stop, sun, count, world, still }) {
  const mesh = useRef(null);
  const geometry = useMemo(() => starGeometry(count), [count]);
  const material = useMemo(() => {
    const u = world.uniforms;
    return new THREE.ShaderMaterial({
      vertexShader: tileVertex, fragmentShader: tileFragment, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, side: THREE.DoubleSide,
      uniforms: {
        uCenter: u.uCenter, uColors: u.uColors, uChaos: u.uChaos, uFade: u.uFade, uTint: u.uTint, uTintAmount: u.uTintAmount, uSun: { value: new THREE.Vector3(...sun).normalize() },
        uRadius: { value: 1 }, uRing: { value: new THREE.Vector2(...body.ring) }, uTime: { value: 0 }, uSize: { value: tiles.size }, uBurst: { value: tiles.burst },
        uClear: { value: new THREE.Vector2(...tiles.clear) }, uDial: { value: body.dial ? 1 : 0 }, uTilt: { value: new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...body.tilt))) },
      },
    });
  }, [body, sun, world]);
  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  useFrame(({ clock }) => {
    const u = mesh.current.material.uniforms;
    mesh.current.visible = u.uFade.value > 0.01;
    copyMask(world, mesh.current.material);
    const { upright } = crossing;
    u.uRadius.value = (upright ? body.portrait : body.place)[3];
    // On an upright screen the words lie under the planet: no ring, only what flies when it breaks.
    u.uClear.value.set(...(upright ? NEVER : tiles.clear));
    u.uTime.value = still ? 0 : clock.elapsedTime;
  });
  return <mesh ref={mesh} geometry={geometry} material={material} frustumCulled={false} renderOrder={-stop * 4 + 1} visible={false} />;
}
