'use client';

import { useEffect, useMemo } from 'react';
import { ROBOT } from '@/config/robot.config';
import { buildBodyParts, buildHandParts, buildHeadParts } from './robotGeometry';

const { head, fez } = ROBOT.body;

function Hand({ innerRef, geometry, mats }) {
  return (
    <group ref={innerRef}>
      <mesh geometry={geometry.ceramic} material={mats.ceramic} />
      <mesh geometry={geometry.brass} material={mats.brass} />
    </group>
  );
}

/**
 * Zelli's body: ceramic egg with a zellige belt, visor face, fez and two floating
 * hands. Purely visual: `parts` collects the groups robotPoses.js animates.
 */
export function RobotBody({ parts, mats, children }) {
  const geo = useMemo(() => ({ body: buildBodyParts(), head: buildHeadParts(), right: buildHandParts(1), left: buildHandParts(-1) }), []);
  useEffect(() => () => Object.values(geo).forEach((set) => Object.values(set).forEach((g) => g.dispose())), [geo]);
  const attach = (name) => (node) => { parts.current[name] = node; };

  return (
    <group ref={attach('lean')}>
      <mesh geometry={geo.body.ceramic} material={mats.ceramic} />
      <mesh geometry={geo.body.band} material={mats.band} />
      <mesh geometry={geo.body.brass} material={mats.brass} />
      <mesh geometry={geo.body.glow} material={mats.glow} />
      <mesh geometry={geo.body.star} material={mats.glow} />
      <group ref={attach('head')} position={[0, head.y, 0]}>
        <mesh geometry={geo.head.ceramic} material={mats.ceramic} />
        <mesh geometry={geo.head.visor} material={mats.visor} />
        <mesh geometry={geo.head.brass} material={mats.brass} />
        <group rotation={[-fez.tilt, 0, 0]}>
          <group position={[0, fez.y, 0]} rotation={[0, fez.tasselTurn, 0]}>
            <mesh geometry={geo.head.felt} material={mats.felt} />
            <mesh geometry={geo.head.cord} material={mats.tassel} />
            <group ref={attach('tassel')} position={[fez.top + 0.004, fez.height / 2 + 0.004, 0]}>
              <mesh geometry={geo.head.tassel} material={mats.tassel} rotation={[0, 0, fez.tasselLean]} />
            </group>
          </group>
        </group>
      </group>
      <Hand innerRef={attach('right')} geometry={geo.right} mats={mats} />
      <Hand innerRef={attach('left')} geometry={geo.left} mats={mats} />
      {children}
    </group>
  );
}
