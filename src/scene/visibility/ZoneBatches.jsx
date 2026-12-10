'use client';

import { StaticMerge } from '@/scene/core/StaticMerge';
import { ZoneGroup } from './ZoneGroup';
import { zoneAt } from './zoneGraph';

/**
 * Renders a list of static items grouped by the room they stand in: one
 * ZoneGroup (room culling) per room, with a StaticMerge inside so identical
 * plinths, planters and frames of that room cost one draw call per material.
 * `at(item)` → [x, z] floor position; `render(item)` → the item's JSX.
 */
export function ZoneBatches({ items, at, render }) {
  const rooms = new Map();
  items.forEach((item) => {
    const p = at(item);
    const zone = zoneAt(p[0], p[1]) || 'outside';
    if (!rooms.has(zone)) rooms.set(zone, { at: p, items: [] });
    rooms.get(zone).items.push(item);
  });
  return (
    <>
      {[...rooms.entries()].map(([zone, room]) =>
        zone === 'outside' ? (
          <StaticMerge key={zone}>{room.items.map(render)}</StaticMerge>
        ) : (
          <ZoneGroup key={zone} at={room.at}>
            <StaticMerge>{room.items.map(render)}</StaticMerge>
          </ZoneGroup>
        ),
      )}
    </>
  );
}
