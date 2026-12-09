'use client';

import { useEffect, useMemo, useRef } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { getKilimPBR, getTadelaktPBR } from '@/lib/createPBRMaterials';
import { RecessedCanLight } from '@/scene/architecture/RecessedCanLight';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';
import { UpholsteryMaterial } from '@/scene/materials/UpholsteryMaterial';
import { createFloorPoufGeometry } from '@/lib/createSculptedGeometries';

const { railing: RAIL } = SCENE_CONFIG;
const SHARED_POST_GEO = new THREE.BoxGeometry(RAIL.postSize, 1, RAIL.postSize);
const SHARED_ROD_GEO = new THREE.CylinderGeometry(RAIL.rodRadius, RAIL.rodRadius, 1, 14);
const SHARED_PLATE_GEO = new THREE.BoxGeometry(RAIL.plateSize, RAIL.plateThickness, RAIL.plateSize);

function HorizontalIronRailing({ length, height, postCount = 5, ironMat }) {
  const rodLevels = [0.18, 0.34, 0.5, 0.66, 0.82];
  const step = length / (postCount - 1);

  return (
    <group>
      {Array.from({ length: postCount }, (_, idx) => (
        <mesh
          key={idx}
          position={[-length / 2 + idx * step, height / 2, 0]}
          scale={[1, height, 1]}
          geometry={SHARED_POST_GEO}
          material={ironMat}
          castShadow
        />
      ))}

      {/* Baluster base mounting plates bolted to the slab */}
      {Array.from({ length: postCount }, (_, idx) => (
        <mesh
          key={`plate-${idx}`}
          position={[-length / 2 + idx * step, RAIL.plateThickness / 2, 0]}
          geometry={SHARED_PLATE_GEO}
          material={ironMat}
          castShadow
          receiveShadow
        />
      ))}

      {rodLevels.map((ry) => (
        <mesh
          key={ry}
          position={[0, ry, 0]}
          rotation={[0, 0, Math.PI / 2]}
          scale={[1, length, 1]}
          geometry={SHARED_ROD_GEO}
          material={ironMat}
        />
      ))}

      <mesh position={[0, height + 0.02, 0]} material={ironMat} castShadow>
        <boxGeometry args={[length + 0.06, 0.052, 0.078]} />
      </mesh>
    </group>
  );
}

/**
 * Correctly oriented inclined wrought-iron stair railing running strictly along the Z ramp
 * (Fixes the sideways floating rail bug seen in the audit!)
 */
function SlopedStairRailing({ x, startZ, endZ, startY, endY, height, ironMat }) {
  const dz = endZ - startZ; // negative (-4.2)
  const dy = endY - startY; // positive (+2.75)
  const run = Math.abs(dz);
  const slopeLen = Math.hypot(run, dy);
  const pitch = Math.atan2(dy, run); // positive rise as z decreases
  const midZ = (startZ + endZ) / 2;
  const midY = (startY + endY) / 2;

  const postCount = 5;
  const rodOffsets = [0.22, 0.42, 0.62, 0.82];

  return (
    <group>
      {/* Plumb Vertical Stanchion Posts Anchored Along the Stair Stringer */}
      {Array.from({ length: postCount }, (_, idx) => {
        const t = idx / (postCount - 1);
        const pz = startZ + dz * t;
        const py = startY + dy * t;
        return (
          <mesh
            key={idx}
            position={[x, py + height / 2, pz]}
            scale={[1, height, 1]}
            geometry={SHARED_POST_GEO}
            material={ironMat}
            castShadow
          />
        );
      })}

      {/* Inclined Handrail & Parallel Horizontal Cable Bars Aligned Along the Z Ramp */}
      <group position={[x, midY, midZ]} rotation={[pitch, 0, 0]}>
        <mesh position={[0, height + 0.02, 0]} material={ironMat} castShadow>
          <boxGeometry args={[0.072, 0.05, slopeLen + 0.14]} />
        </mesh>
        {rodOffsets.map((ry) => (
          <mesh
            key={ry}
            position={[0, ry, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[1, slopeLen, 1]}
            geometry={SHARED_ROD_GEO}
            material={ironMat}
          />
        ))}
      </group>
    </group>
  );
}

export function StaircaseAndMezzanine() {
  const { mezzanine, room, colors, materials } = SCENE_CONFIG;
  const tadelaktPBR = useMemo(() => getTadelaktPBR(1, 3), []);
  const kilimPBR = useMemo(() => getKilimPBR(), []);

  const ironMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: colors.wroughtIron,
        metalness: materials.ironMetalness,
        roughness: materials.ironRoughness,
      }),
    [colors.wroughtIron, materials.ironMetalness, materials.ironRoughness]
  );

  const poufGeo = useMemo(() => createFloorPoufGeometry(0.72, 0.34, 0.72), []);

  const {
    floorY,
    slabThickness,
    deckMinX,
    deckMaxX,
    deckMinZ,
    deckMaxZ,
    landingMinX,
    landingMaxX,
    landingMinZ,
    landingMaxZ,
    railHeight,
    stairMinX,
    stairMaxX,
    stairStartZ,
    stairEndZ,
    stepCount,
  } = mezzanine;

  const stairWidth = stairMaxX - stairMinX;
  const stairCenterX = (stairMinX + stairMaxX) / 2;
  const runLength = Math.abs(stairEndZ - stairStartZ);
  const stepRise = floorY / stepCount;
  const stepDepth = runLength / stepCount;

  const rampHypotenuse = Math.hypot(runLength, floorY);
  const rampPitch = Math.atan2(floorY, runLength);
  const rampMidZ = (stairStartZ + stairEndZ) / 2;
  const rampMidY = floorY / 2 - 0.05;

  const deckW = deckMaxX - deckMinX;
  const deckD = deckMaxZ - deckMinZ;
  const deckCX = (deckMinX + deckMaxX) / 2;
  const deckCZ = (deckMinZ + deckMaxZ) / 2;

  const landW = landingMaxX - landingMinX;
  const landD = landingMaxZ - landingMinZ;
  const landCX = (landingMinX + landingMaxX) / 2;
  const landCZ = (landingMinZ + landingMaxZ) / 2;

  const slabCenterY = floorY - slabThickness / 2;
  const stairwellEdgeD = deckMaxZ - landingMaxZ;
  const stairwellEdgeCZ = (deckMaxZ + landingMaxZ) / 2;

  const treadInstRef = useRef(null);
  const sharedTreadGeo = useMemo(
    () => new RoundedBoxGeometry(stairWidth, RAIL.treadThickness, stepDepth + 0.045, 3, RAIL.treadBevel),
    [stairWidth, stepDepth]
  );
  const bracketInstRef = useRef(null);
  const sharedBracketGeo = useMemo(
    () => new THREE.BoxGeometry(RAIL.bracketWidth, RAIL.bracketHeight, stepDepth * 0.7),
    [stepDepth]
  );

  useEffect(() => {
    const inst = treadInstRef.current;
    if (!inst) return;
    const dummy = new THREE.Object3D();
    for (let idx = 0; idx < stepCount; idx += 1) {
      const y = (idx + 1) * stepRise - 0.035;
      const z = stairStartZ - (idx + 0.5) * stepDepth;
      dummy.position.set(stairCenterX, y, z);
      dummy.updateMatrix();
      inst.setMatrixAt(idx, dummy.matrix);
    }
    inst.instanceMatrix.needsUpdate = true;

    // Steel carriage brackets: one per tread on each stringer
    const brackets = bracketInstRef.current;
    if (!brackets) return;
    let b = 0;
    for (let idx = 0; idx < stepCount; idx += 1) {
      const y = (idx + 1) * stepRise - 0.035 - RAIL.treadThickness / 2 - RAIL.bracketHeight / 2;
      const z = stairStartZ - (idx + 0.5) * stepDepth;
      [-RAIL.stringerOffset, RAIL.stringerOffset].forEach((ox) => {
        dummy.position.set(stairCenterX + ox, y, z);
        dummy.updateMatrix();
        brackets.setMatrixAt(b, dummy.matrix);
        b += 1;
      });
    }
    brackets.instanceMatrix.needsUpdate = true;
  }, [stepCount, stepRise, stepDepth, stairStartZ, stairCenterX]);

  useEffect(() => {
    return () => {
      ironMat.dispose();
      sharedTreadGeo.dispose();
      sharedBracketGeo.dispose();
      poufGeo.dispose();
    };
  }, [ironMat, sharedTreadGeo, sharedBracketGeo, poufGeo]);

  return (
    <group>
      {/* Walkable Physics Colliders */}
      <RigidBody type="fixed" colliders={false} friction={1.1} restitution={0}>
        <CuboidCollider
          args={[stairWidth / 2, 0.08, rampHypotenuse / 2]}
          position={[stairCenterX, rampMidY, rampMidZ]}
          rotation={[rampPitch, 0, 0]}
          friction={1.2}
        />
        <CuboidCollider
          args={[deckW / 2, slabThickness / 2, deckD / 2]}
          position={[deckCX, slabCenterY, deckCZ]}
          friction={1.0}
        />
        <CuboidCollider
          args={[landW / 2, slabThickness / 2, landD / 2]}
          position={[landCX, slabCenterY, landCZ]}
          friction={1.0}
        />
        <CuboidCollider
          args={[deckW / 2, railHeight / 2, 0.06]}
          position={[deckCX, floorY + railHeight / 2, deckMaxZ]}
          friction={0}
        />
        <CuboidCollider
          args={[0.06, railHeight / 2, stairwellEdgeD / 2]}
          position={[deckMinX, floorY + railHeight / 2, stairwellEdgeCZ]}
          friction={0}
        />
        <CuboidCollider
          args={[0.06, (floorY + railHeight) / 2, runLength / 2]}
          position={[stairMaxX + 0.05, (floorY + railHeight) / 2, rampMidZ]}
          friction={0}
        />
        <CuboidCollider
          args={[0.24, room.height / 2, 0.24]}
          position={[deckMinX, room.height / 2, deckMaxZ]}
          friction={0}
        />
      </RigidBody>

      {/* Twin Charcoal-Bronze Structural Steel Stair Stringer Beams */}
      {[-RAIL.stringerOffset, RAIL.stringerOffset].map((offsetX) => (
        <mesh
          key={offsetX}
          position={[stairCenterX + offsetX, floorY / 2 - 0.11, rampMidZ]}
          rotation={[rampPitch, 0, 0]}
          material={ironMat}
          castShadow
        >
          <boxGeometry args={[0.085, 0.16, rampHypotenuse + 0.22]} />
        </mesh>
      ))}

      {/* 16 Instanced Floating White-Oak Stair Treads (1 Draw Call!) */}
      <instancedMesh ref={treadInstRef} args={[sharedTreadGeo, null, stepCount]} castShadow receiveShadow>
        <PBRMaterial slot="floorOak" color={colors.floorOakAlbedo} repeat={[0.6, 0.15]} roughness={0.8} />
      </instancedMesh>
      <instancedMesh ref={bracketInstRef} args={[sharedBracketGeo, ironMat, stepCount * 2]} castShadow />

      {/* Properly Aligned Z-Axis Inclined Wrought-Iron Staircase Railing */}
      <SlopedStairRailing
        x={stairMaxX + 0.04}
        startZ={stairStartZ}
        endZ={stairEndZ}
        startY={0.04}
        endY={floorY}
        height={0.96}
        ironMat={ironMat}
      />

      {/* Monumental Floor-to-Ceiling Hand-Troweled Tadelakt Column Pier */}
      <mesh position={[deckMinX, room.height / 2, deckMaxZ]} castShadow receiveShadow>
        <boxGeometry args={[0.48, room.height, 0.48]} />
        <meshStandardMaterial
          map={tadelaktPBR.map || null}
          normalMap={tadelaktPBR.normalMap || null}
          normalScale={[0.45, 0.45]}
          roughnessMap={tadelaktPBR.roughnessMap || null}
          color={colors.wall}
          roughness={1.0}
        />
      </mesh>

      {/* Mezzanine Deck & Landing Slabs + Wide-Plank Oak Top */}
      <mesh position={[deckCX, slabCenterY, deckCZ]} castShadow receiveShadow>
        <boxGeometry args={[deckW, slabThickness, deckD]} />
        <meshStandardMaterial color={colors.wall} roughness={0.82} />
      </mesh>
      <mesh position={[deckCX, floorY + 0.008, deckCZ]} receiveShadow>
        <boxGeometry args={[deckW - 0.04, 0.016, deckD - 0.04]} />
        <PBRMaterial slot="floorOak" color={colors.floorOakAlbedo} repeat={[3, 2]} roughness={0.85} />
      </mesh>

      <mesh position={[landCX, slabCenterY, landCZ]} receiveShadow>
        <boxGeometry args={[landW, slabThickness, landD]} />
        <meshStandardMaterial color={colors.wall} roughness={0.82} />
      </mesh>
      <mesh position={[landCX, floorY + 0.008, landCZ]} receiveShadow>
        <boxGeometry args={[landW - 0.04, 0.016, landD - 0.04]} />
        <PBRMaterial slot="floorOak" color={colors.floorOakAlbedo} repeat={[3, 2]} roughness={0.85} />
      </mesh>

      {/* Mezzanine South Overlook Horizontal Wrought-Iron Railing */}
      <group position={[deckCX + 0.24, floorY, deckMaxZ]}>
        <HorizontalIronRailing
          length={deckW - 0.48}
          height={railHeight}
          postCount={7}
          ironMat={ironMat}
        />
      </group>

      {/* Stairwell Side Horizontal Wrought-Iron Railing */}
      <group
        position={[deckMinX, floorY, stairwellEdgeCZ - 0.12]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <HorizontalIronRailing
          length={stairwellEdgeD - 0.24}
          height={railHeight}
          postCount={4}
          ironMat={ironMat}
        />
      </group>

      {/* Recessed Warm LED Soffit Downlights Under Mezzanine */}
      {[-1.2, 1.4, 4.0].map((lx) => (
        <RecessedCanLight key={lx} position={[lx, floorY - slabThickness, -8.6]} />
      ))}

      {/* Upstairs Mezzanine Daybed & Sculpted Kilim Floor Pouf */}
      <mesh position={[2.6, floorY + 0.21, -10.85]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.38, 0.86]} />
        <UpholsteryMaterial color={colors.upholsterySeat} repeat={[4, 1.5]} />
      </mesh>
      <mesh
        geometry={poufGeo}
        position={[0.3, floorY + 0.18, -9.8]}
        rotation={[0, 0.4, 0]}
        castShadow
      >
        <meshPhysicalMaterial
          map={kilimPBR.map || null}
          normalMap={kilimPBR.normalMap || null}
          roughness={0.9}
          sheen={0.65}
          sheenRoughness={0.65}
        />
      </mesh>
    </group>
  );
}
