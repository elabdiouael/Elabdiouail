'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { VOYAGE } from '@/config/voyage.config';
import { WEATHER } from '@/config/weather.config';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { crossing } from '@/portfolio2d/components/voyage/crossing/crossingState';
import { LAST } from '@/portfolio2d/components/voyage/path';
import { stageState } from '@/portfolio2d/components/voyage/stageState';
import { KINDS, weatherFragment, weatherVertex } from '@/portfolio2d/components/voyage/weather/weatherShader';

const { box, count, countTouch, leave, arrive, lean, readLift, opacity, hush } = WEATHER;
const { smoothstep } = THREE.MathUtils;
/** How much longer than high a thing is. */
const STRETCH = { row: 6, sand: 16 };
const AIRS = PORTFOLIO2D_CONFIG.sections.map(({ id }) => {
  const air = WEATHER.worlds[id];
  return { ...air, colors: air.colors.map((c) => new THREE.Color(c)), flow: new THREE.Vector3(...air.flow), number: KINDS.indexOf(air.kind) };
});
const seeded = (i, k) => { const v = Math.sin(i * 53.7 + k * 171.9 + 1.7) * 43758.5453; return v - Math.floor(v); };

/**
 * The air of the world on screen: splinters, rows of data, blood cells, embers, sand, paper lamps… One draw
 * call. It has its own wind, rises as the page is read, and rolls to the side a phone leans to.
 */
export function Weather({ isTouch }) {
  const mesh = useRef(null);
  const own = useRef({ world: -1, read: 0 });
  const geometry = useMemo(() => {
    const geo = new THREE.InstancedBufferGeometry();
    const plane = new THREE.PlaneGeometry(2, 2);
    const many = isTouch ? countTouch : count;
    geo.index = plane.index;
    geo.setAttribute('position', plane.getAttribute('position'));
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(Float32Array.from({ length: many * 4 }, (_, i) => seeded(Math.floor(i / 4), i % 4)), 4));
    geo.instanceCount = many;
    return geo;
  }, [isTouch]);
  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: weatherVertex, fragmentShader: weatherFragment, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, side: THREE.DoubleSide,
    uniforms: {
      uBox: { value: new THREE.Vector3() }, uCarried: { value: new THREE.Vector3() }, uColors: { value: AIRS[0].colors }, uKind: { value: 0 }, uSize: { value: 0 },
      uStretch: { value: 1 }, uTumble: { value: 0 }, uSway: { value: 0 }, uTime: { value: 0 }, uFade: { value: 0 }, uHush: { value: hush }, uUpright: { value: false },
    },
  }), []);
  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const { from, done, through, upright } = crossing;
    const world = Math.min(LAST, from + (through ? 1 : 0));
    const fade = through ? smoothstep(done, VOYAGE.leg - arrive, VOYAGE.leg) : 1 - smoothstep(done, ...leave);
    mesh.current.visible = fade > 0.01;
    const o = own.current;
    const u = mesh.current.material.uniforms;
    const air = AIRS[world];
    const read = stageState.read[world] ?? 0;
    if (o.world !== world) {
      Object.assign(o, { world, read });
      u.uColors.value = air.colors;
      u.uKind.value = air.number;
      u.uSize.value = air.size;
      u.uStretch.value = STRETCH[air.kind] ?? 1;
      u.uTumble.value = air.tumble;
      u.uSway.value = air.sway;
    }
    u.uBox.value.set(...(upright ? box.upright : box.wide));
    u.uUpright.value = upright;
    const { tilt } = stageState;
    const carried = u.uCarried.value.addScaledVector(air.flow, dt);
    carried.x += tilt.x * lean[0] * dt;
    carried.y += tilt.y * lean[1] * dt + (read - o.read) * readLift;
    o.read = read;
    u.uTime.value = clock.elapsedTime;
    u.uFade.value = fade * opacity;
  });
  return <mesh ref={mesh} geometry={geometry} material={material} frustumCulled={false} renderOrder={5} visible={false} />;
}
