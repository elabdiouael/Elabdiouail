'use client';

import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { FURNITURE } from '@/config/furniture.config';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { ContactShadows } from '@/scene/furniture/ContactShadows';
import { CinemaTablet } from '@/scene/furniture/CinemaTablet';
import { ModularSofa } from '@/scene/furniture/ModularSofa';
import { LoungeVignette } from '@/scene/furniture/LoungeVignette';
import { NookSideTable } from '@/scene/furniture/NookSideTable';
import { Planter } from '@/scene/furniture/Planter';
import { Rug } from '@/scene/furniture/Rug';
import { SculpturePlinth } from '@/scene/furniture/SculpturePlinth';
import { WallNiche } from '@/scene/furniture/WallNiche';
import { StaticMerge } from '@/scene/core/StaticMerge';
import { ZoneBatches } from '@/scene/visibility/ZoneBatches';
import { ZoneGroup } from '@/scene/visibility/ZoneGroup';
import { wallMount } from '@/data/placements';

/** A scanned model, seated in a sculpted planter when the scan has no pot of its own. */
function PlacedModel({ m }) {
  const rotation = [0, m.rotY, 0];
  return (
    <group>
      {m.planter ? (
        <Planter type={m.planter} position={m.pos}>
          <ArchvizModel slot={m.slot} height={m.height} rotation={rotation} />
        </Planter>
      ) : (
        <ArchvizModel slot={m.slot} height={m.height} position={m.pos} rotation={rotation} />
      )}
      {m.shadow && (
        <RigidBody type="fixed" colliders={false} position={m.pos} rotation={rotation}>
          <CuboidCollider args={[m.shadow[0] * 0.4, 0.5, m.shadow[1] * 0.4]} position={[0, 0.5, 0]} />
        </RigidBody>
      )}
    </group>
  );
}

/** Floor point [x, z] just in front of a wall niche (decides its room). */
const nicheFloor = (n) => {
  const p = wallMount(n.wall, n.along, n.side, 0, 0.05).position;
  return [p[0], p[2]];
};

/** Rugs, sofas, lounge & nook seating, planting, plinths and niches from furniture.config.js. */
export function FurnitureLayout() {
  return (
    <group>
      {FURNITURE.rugs.map((r) => (
        <ZoneGroup key={r.key} at={r.center}>
          <Rug rug={r} />
        </ZoneGroup>
      ))}
      <ZoneBatches items={FURNITURE.models} at={(m) => [m.pos[0], m.pos[2]]} render={(m) => <PlacedModel key={m.key} m={m} />} />
      <ZoneGroup at={FURNITURE.cinemaLounge.sections[0].center}>
        <StaticMerge>
          <ModularSofa />
          <CinemaTablet />
        </StaticMerge>
      </ZoneGroup>
      <ZoneGroup at={[FURNITURE.nook.table.pos[0], FURNITURE.nook.table.pos[2]]}>
        <StaticMerge>
          <NookSideTable />
        </StaticMerge>
      </ZoneGroup>
      <ZoneGroup at={[FURNITURE.vignette.console.pos[0], FURNITURE.vignette.console.pos[2]]}>
        <StaticMerge>
          <LoungeVignette />
        </StaticMerge>
      </ZoneGroup>
      <ZoneBatches items={FURNITURE.plinths} at={(p) => [p.pos[0], p.pos[2]]} render={(p) => <SculpturePlinth key={p.key} plinth={p} />} />
      <ZoneBatches items={FURNITURE.niches} at={nicheFloor} render={(n) => <WallNiche key={n.key} niche={n} />} />
      <ContactShadows />
    </group>
  );
}
