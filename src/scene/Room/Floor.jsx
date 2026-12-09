'use client';

import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import { BerberRug } from '@/scene/architecture/BerberRug';
import { FloorTransitionTrims } from '@/scene/architecture/FloorTransitionTrims';
import { WorldBox } from '@/scene/architecture/WorldBox';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';
import { ZelligeMaterial } from '@/scene/materials/ZelligeMaterial';

/** Hardwood frame around the limestone hall: 4 boards, never overlapping the stone. */
function buildWoodPieces(totalW, totalD, hole) {
  const [hx0, hx1, hz0, hz1] = hole;
  const pieces = [
    { x0: -totalW / 2, x1: totalW / 2, z0: -totalD / 2, z1: hz0 },
    { x0: -totalW / 2, x1: totalW / 2, z0: hz1, z1: totalD / 2 },
    { x0: -totalW / 2, x1: hx0, z0: hz0, z1: hz1 },
    { x0: hx1, x1: totalW / 2, z0: hz0, z1: hz1 },
  ];
  return pieces.map((p, idx) => ({
    key: idx,
    w: p.x1 - p.x0,
    d: p.z1 - p.z0,
    cx: (p.x0 + p.x1) / 2,
    cz: (p.z0 + p.z1) / 2,
  }));
}

export function Floor() {
  const { room, skylight, salon, colors, floorLayers: fl } = SCENE_CONFIG;
  const totalW = room.width + room.wallThickness * 2;
  const totalD = room.depth + room.wallThickness * 2;
  const { width: sw, depth: sd, centerZ: sz } = fl.stoneZone;
  const hole = [-sw / 2 - fl.trimWidth, sw / 2 + fl.trimWidth, sz - sd / 2 - fl.trimWidth, sz + sd / 2 + fl.trimWidth];
  const woodPieces = buildWoodPieces(totalW, totalD, hole);
  const strip = fl.inlayStripWidth;
  const zelligeStrips = [
    { key: 'w', pos: [-skylight.width / 2, 0, 0], args: [strip, skylight.depth] },
    { key: 'e', pos: [skylight.width / 2, 0, 0], args: [strip, skylight.depth] },
    { key: 'n', pos: [0, 0, -skylight.depth / 2], args: [skylight.width - strip, strip] },
    { key: 's', pos: [0, 0, skylight.depth / 2], args: [skylight.width - strip, strip] },
  ];

  return (
    <group>
      {/* Walkable collider: top flush with the hardwood finish */}
      <RigidBody type="fixed" colliders={false} friction={1.0} restitution={0}>
        <CuboidCollider
          args={[totalW / 2, room.floorThickness / 2, totalD / 2]}
          position={[0, fl.woodTopY - room.floorThickness / 2, 0]}
        />
      </RigidBody>

      {/* 1. Structural honed limestone subfloor — top exactly y = 0 */}
      <WorldBox
        args={[totalW - 0.04, fl.subfloorThickness, totalD - 0.04]}
        position={[0, fl.subfloorTopY - fl.subfloorThickness / 2, 0]}
        tile={fl.stoneTileMeters}
        receiveShadow
      >
        <PBRMaterial slot="limestone" color={colors.limestoneAlbedo} normalScale={0.6} roughness={0.9} />
      </WorldBox>

      {/* 2. Wide-plank oak — top y = 0.006, framed around the stone hall (no overlap) */}
      {woodPieces.map((p) => (
        <WorldBox
          key={p.key}
          args={[p.w, fl.woodThickness, p.d]}
          position={[p.cx, fl.woodThickness / 2, p.cz]}
          tile={fl.woodTileMeters}
          uvOffset={[p.cx / fl.woodTileMeters, p.cz / fl.woodTileMeters]}
          receiveShadow
        >
          <PBRMaterial slot="floorOak" color={colors.floorOakAlbedo} normalScale={0.8} roughness={0.85} />
        </WorldBox>
      ))}

      {/* 3. Brushed brass transition trims, 1.5 mm proud of the oak */}
      <FloorTransitionTrims stoneWidth={sw} stoneDepth={sd} centerZ={sz} />

      {/* 4. Glazed zellige ribbon inlaid on the limestone around the skylight patio */}
      <group position={[0, fl.zelligeThickness / 2, 0]}>
        {zelligeStrips.map((z) => (
          <mesh key={z.key} position={z.pos} receiveShadow>
            <boxGeometry args={[z.args[0], fl.zelligeThickness, z.args[1]]} />
            <ZelligeMaterial repeat={[Math.max(1, z.args[0] / 1.2), Math.max(1, z.args[1] / 1.2)]} />
          </mesh>
        ))}
      </group>

      {/* 5. Heirloom Berber rug slab resting on the oak */}
      <BerberRug position={[0, fl.rugBaseY, salon.centerZ + 0.18]} size={salon.rugSize} />
    </group>
  );
}
