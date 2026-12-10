'use client';

import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { FURNITURE } from '@/config/furniture.config';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { ContactShadows } from '@/scene/furniture/ContactShadows';
import { LoungeVignette } from '@/scene/furniture/LoungeVignette';
import { NookSideTable } from '@/scene/furniture/NookSideTable';
import { Planter } from '@/scene/furniture/Planter';
import { Rug } from '@/scene/furniture/Rug';
import { SculpturePlinth } from '@/scene/furniture/SculpturePlinth';
import { WallNiche } from '@/scene/furniture/WallNiche';
import { ZoneGroup } from '@/scene/visibility/ZoneGroup';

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

/** Rugs, sofas, lounge & nook seating, planting, plinths and niches from furniture.config.js. */
export function FurnitureLayout() {
  return (
    <group>
      {FURNITURE.rugs.map((r) => (
        <ZoneGroup key={r.key} at={r.center}>
          <Rug rug={r} />
        </ZoneGroup>
      ))}
      {FURNITURE.models.map((m) => (
        <ZoneGroup key={m.key} at={[m.pos[0], m.pos[2]]}>
          <PlacedModel m={m} />
        </ZoneGroup>
      ))}
      <ZoneGroup at={[FURNITURE.nook.table.pos[0], FURNITURE.nook.table.pos[2]]}>
        <NookSideTable />
      </ZoneGroup>
      <ZoneGroup at={[FURNITURE.vignette.console.pos[0], FURNITURE.vignette.console.pos[2]]}>
        <LoungeVignette />
      </ZoneGroup>
      {FURNITURE.plinths.map((p) => (
        <SculpturePlinth key={p.key} plinth={p} />
      ))}
      {FURNITURE.niches.map((n) => (
        <WallNiche key={n.key} niche={n} />
      ))}
      <ContactShadows />
    </group>
  );
}
