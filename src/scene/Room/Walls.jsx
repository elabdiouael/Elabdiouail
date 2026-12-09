'use client';

import { useEffect, useMemo } from 'react';
import { RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import {
  getFabricPBR,
  getStuccoFriezePBR,
  getTadelaktPBR,
  getWoodPBR,
  getZelligePBR,
} from '@/lib/createPBRMaterials';
import { createDrapedCurtainGeometry } from '@/lib/createSculptedGeometries';

function DrapedPortalCurtains({ center, top, width, thickness, fabricPBR, stuccoPBR }) {
  const { colors, materials } = SCENE_CONFIG;
  const curtainW = Math.min(0.86, width * 0.24);
  const curtainH = top - 0.14;

  const leftGeo = useMemo(
    () => createDrapedCurtainGeometry(curtainW, curtainH, 6, -1),
    [curtainW, curtainH]
  );
  const rightGeo = useMemo(
    () => createDrapedCurtainGeometry(curtainW, curtainH, 6, 1),
    [curtainW, curtainH]
  );

  useEffect(() => {
    return () => {
      leftGeo.dispose();
      rightGeo.dispose();
    };
  }, [leftGeo, rightGeo]);

  return (
    <group>
      {/* Carved Moroccan Gebs Stucco Architrave & Cedar Crown Molding */}
      <mesh position={[center, top - 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.18, 0.3, thickness + 0.08]} />
        <meshStandardMaterial
          map={stuccoPBR.map || null}
          normalMap={stuccoPBR.normalMap || null}
          normalScale={[0.9, 0.9]}
          roughness={0.76}
        />
      </mesh>

      {/* Wrought-Iron Portière Curtain Rod with Turned Finials */}
      <mesh
        position={[center, top - 0.08, thickness / 2 + 0.07]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <cylinderGeometry args={[0.014, 0.014, width + 0.36, 12]} />
        <meshStandardMaterial
          color={colors.wroughtIron}
          metalness={materials.ironMetalness}
          roughness={materials.ironRoughness}
        />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh
          key={`finial-${side}`}
          position={[center + side * (width / 2 + 0.2), top - 0.08, thickness / 2 + 0.07]}
        >
          <sphereGeometry args={[0.028, 12, 12]} />
          <meshStandardMaterial color={colors.brass} metalness={0.86} roughness={0.24} />
        </mesh>
      ))}

      {/* Draped Sinusoidal Pleated Linen Portières (replaces PVC pipes!) */}
      <mesh
        geometry={leftGeo}
        position={[center - width / 2 + curtainW * 0.48, curtainH / 2 + 0.02, thickness / 2 + 0.055]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          map={fabricPBR.map || null}
          normalMap={fabricPBR.normalMap || null}
          normalScale={[0.45, 0.45]}
          color="#f3ece0"
          roughness={0.86}
          sheen={0.75}
          sheenRoughness={0.62}
          sheenColor="#fffdf7"
          side={2}
        />
      </mesh>
      <mesh
        geometry={rightGeo}
        position={[center + width / 2 - curtainW * 0.48, curtainH / 2 + 0.02, thickness / 2 + 0.055]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          map={fabricPBR.map || null}
          normalMap={fabricPBR.normalMap || null}
          normalScale={[0.45, 0.45]}
          color="#f3ece0"
          roughness={0.86}
          sheen={0.75}
          sheenRoughness={0.62}
          sheenColor="#fffdf7"
          side={2}
        />
      </mesh>

      {/* Delicate Brass Tie-Back Holdbacks */}
      {[-1, 1].map((side) => (
        <mesh
          key={`tie-${side}`}
          position={[center + side * (width / 2 - 0.1), curtainH * 0.38, thickness / 2 + 0.07]}
          rotation={[Math.PI / 2, 0, side * 0.22]}
        >
          <torusGeometry args={[0.14, 0.012, 10, 22, Math.PI * 1.15]} />
          <meshStandardMaterial color={colors.brass} metalness={0.85} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

function WallWithOpenings({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  span,
  height,
  thickness,
  color,
  tadelaktPBR,
  zelligePBR,
  stuccoPBR,
  fabricPBR,
  cedarPBR,
  withZelligeDado = false,
  openings = [],
}) {
  const { room, colors } = SCENE_CONFIG;
  const sorted = [...openings].sort((a, b) => a.center - b.center);
  const segments = [];
  const pierSpans = [];
  let cursor = -span / 2;

  sorted.forEach((op, idx) => {
    const leftEdge = op.center - op.width / 2;
    const rightEdge = op.center + op.width / 2;

    if (leftEdge > cursor + 0.01) {
      const w = leftEdge - cursor;
      const cx = cursor + w / 2;
      segments.push({ key: `p-${idx}`, x: cx, y: height / 2, w, h: height });
      pierSpans.push({ key: `z-${idx}`, x: cx, w });
    }
    if (op.bottom > 0.01) {
      segments.push({
        key: `s-${idx}`,
        x: op.center,
        y: op.bottom / 2,
        w: op.width,
        h: op.bottom,
      });
    }
    if (height > op.top + 0.01) {
      const lh = height - op.top;
      segments.push({
        key: `l-${idx}`,
        x: op.center,
        y: op.top + lh / 2,
        w: op.width,
        h: lh,
      });
    }
    cursor = rightEdge;
  });

  if (span / 2 > cursor + 0.01) {
    const w = span / 2 - cursor;
    const cx = cursor + w / 2;
    segments.push({ key: 'p-end', x: cx, y: height / 2, w, h: height });
    pierSpans.push({ key: 'z-end', x: cx, w });
  }

  return (
    <group position={position} rotation={rotation}>
      {/* Hand-Troweled Tadelakt Plaster Wall Segments */}
      {segments.map((seg) => (
        <mesh key={seg.key} position={[seg.x, seg.y, 0]} castShadow receiveShadow>
          <boxGeometry args={[seg.w, seg.h, thickness]} />
          <meshStandardMaterial
            map={tadelaktPBR.map || null}
            normalMap={tadelaktPBR.normalMap || null}
            normalScale={[0.45, 0.45]}
            roughnessMap={tadelaktPBR.roughnessMap || null}
            color={color}
            roughness={1.0}
          />
        </mesh>
      ))}

      {/* Real Architectural Baseboards (Plinthes) + Optional Glazed Moroccan Zellige Dado */}
      {pierSpans.map((p) => (
        <group key={p.key}>
          {/* Molded Limestone / Cedar Plinthe Along Wall-Floor Junction */}
          <mesh position={[p.x, room.baseboardHeight / 2 + 0.016, 0]} receiveShadow>
            <boxGeometry
              args={[p.w - 0.01, room.baseboardHeight, thickness + room.baseboardDepth * 2]}
            />
            <meshStandardMaterial color={colors.baseboard} roughness={0.55} />
          </mesh>

          {withZelligeDado && (
            <>
              {/* Hand-Cut Glazed Clearcoated Moroccan Zellige Dado */}
              <mesh position={[p.x, 0.62, 0]} receiveShadow>
                <boxGeometry args={[p.w - 0.02, 0.94, thickness + 0.024]} />
                <meshPhysicalMaterial
                  map={zelligePBR.map || null}
                  normalMap={zelligePBR.normalMap || null}
                  normalScale={[0.85, 0.85]}
                  roughnessMap={zelligePBR.roughnessMap || null}
                  roughness={0.22}
                  clearcoat={0.9}
                  clearcoatRoughness={0.12}
                />
              </mesh>
              {/* Sculpted Oiled Cedar Chair-Rail Molding */}
              <mesh position={[p.x, 1.11, 0]} castShadow>
                <boxGeometry args={[p.w, 0.052, thickness + 0.052]} />
                <meshStandardMaterial
                  map={cedarPBR.map || null}
                  color="#643e23"
                  roughness={0.38}
                />
              </mesh>
            </>
          )}
        </group>
      ))}

      {/* Draped Pleated Linen 7joub Portals */}
      {sorted
        .filter((op) => op.hijab)
        .map((op) => (
          <DrapedPortalCurtains
            key={`hijab-${op.center}`}
            center={op.center}
            top={op.top}
            width={op.width}
            thickness={thickness}
            fabricPBR={fabricPBR}
            stuccoPBR={stuccoPBR}
          />
        ))}
    </group>
  );
}

export function Walls() {
  const { room, colors } = SCENE_CONFIG;
  const tadelaktPBR = useMemo(() => getTadelaktPBR(3, 2), []);
  const zelligePBR = useMemo(() => getZelligePBR(3.5, 1.25), []);
  const stuccoPBR = useMemo(() => getStuccoFriezePBR(5, 1), []);
  const fabricPBR = useMemo(() => getFabricPBR(8, 12), []);
  const cedarPBR = useMemo(() => getWoodPBR(2, 1, true), []);

  const {
    halfWidth,
    halfDepth,
    patioHalfWidth,
    patioHalfDepth,
    height,
    wingHeight,
    wallThickness: t,
  } = room;

  const wingSpanX = halfWidth - patioHalfWidth;
  const wingCenterX = patioHalfWidth + wingSpanX / 2;
  const patioSpanZ = patioHalfDepth * 2;
  const patioSpanX = patioHalfWidth * 2;
  const endHallDepth = halfDepth - patioHalfDepth;
  const endHallCenterZ = patioHalfDepth + endHallDepth / 2;

  const shared = {
    tadelaktPBR,
    zelligePBR,
    stuccoPBR,
    fabricPBR,
    cedarPBR,
    thickness: t,
  };

  return (
    <RigidBody type="fixed" friction={0} restitution={0}>
      {/* Floor-to-Ceiling Curtain-Wall Window Cutouts in West & East Gallery Wings */}
      <WallWithOpenings
        {...shared}
        position={[-halfWidth - t / 2, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={wingHeight}
        color={colors.wall}
        openings={[{ center: 0, width: 2.2, bottom: 0.14, top: 3.85 }]}
      />
      <WallWithOpenings
        {...shared}
        position={[halfWidth + t / 2, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={wingHeight}
        color={colors.wall}
        openings={[{ center: 0, width: 2.2, bottom: 0.14, top: 3.85 }]}
      />

      {/* Wing End Walls */}
      {[-wingCenterX, wingCenterX].map((wx) =>
        [-patioHalfDepth - t / 2, patioHalfDepth + t / 2].map((wz) => (
          <WallWithOpenings
            {...shared}
            key={`${wx}-${wz}`}
            position={[wx, 0, wz]}
            span={wingSpanX + t}
            height={wingHeight}
            color={colors.wallWarmAccent}
            openings={[{ center: 0, width: 2.2, bottom: 0.14, top: 3.85 }]}
          />
        ))
      )}

      {/* South Moroccan Salon Walls with Glossy Zellige Dado & Wide Courtyard Serjems */}
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[0, 0, halfDepth + t / 2]}
        span={patioSpanX + t * 2}
        height={wingHeight}
        color={colors.wallWarmAccent}
        openings={[{ center: 0, width: 4.6, bottom: 1.22, top: 3.75 }]}
      />
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[-patioHalfWidth - t / 2, 0, endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={wingHeight}
        color={colors.wall}
        openings={[{ center: 0, width: 2.5, bottom: 1.22, top: 3.75 }]}
      />
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[patioHalfWidth + t / 2, 0, endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={wingHeight}
        color={colors.wall}
        openings={[{ center: 0, width: 2.5, bottom: 1.22, top: 3.75 }]}
      />

      {/* North Stair & Mezzanine Double-Height Curtain Walls */}
      <WallWithOpenings
        {...shared}
        position={[0, 0, -halfDepth - t / 2]}
        span={patioSpanX + t * 2}
        height={height}
        color={colors.wallWarmAccent}
        openings={[{ center: 1.2, width: 4.8, bottom: 3.2, top: 5.65 }]}
      />
      <WallWithOpenings
        {...shared}
        position={[-patioHalfWidth - t / 2, 0, -endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={height}
        color={colors.wall}
        openings={[{ center: 0, width: 2.4, bottom: 0.35, top: 5.5 }]}
      />
      <WallWithOpenings
        {...shared}
        position={[patioHalfWidth + t / 2, 0, -endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={height}
        color={colors.wall}
        openings={[{ center: 0, width: 2.2, bottom: 0.95, top: 2.3 }]}
      />

      {/* Interior Byout Partition Walls with Zellige Dado & Draped Pleated 7joub Portals */}
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[-patioHalfWidth, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={height}
        color={colors.wall}
        openings={[
          { center: -3.2, width: 2.5, bottom: 0, top: 3.65, hijab: true },
          { center: 3.2, width: 2.5, bottom: 0, top: 3.65, hijab: true },
        ]}
      />
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[patioHalfWidth, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={height}
        color={colors.wall}
        openings={[
          { center: -3.2, width: 2.5, bottom: 0, top: 3.65, hijab: true },
          { center: 3.2, width: 2.5, bottom: 0, top: 3.65, hijab: true },
        ]}
      />
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[0, 0, patioHalfDepth]}
        span={patioSpanX}
        height={height}
        color={colors.wall}
        openings={[
          { center: 0, width: 6.8, bottom: 0, top: 3.9, hijab: true },
        ]}
      />
    </RigidBody>
  );
}
