'use client';

import { MUSEUM } from '@/config/museum.config';
import { FloorSlab } from '@/scene/architecture/FloorSlab';
import { GlazingWall } from '@/scene/architecture/GlazingWall';
import { MuseumShell } from '@/scene/architecture/MuseumShell';
import { OakSlats } from '@/scene/architecture/OakSlats';
import { Skylight } from '@/scene/architecture/Skylight';
import { ExhibitsManager } from '@/scene/exhibits/ExhibitsManager';
import { FurnitureLayout } from '@/scene/furniture/FurnitureLayout';

/** Static architecture, exhibits and furniture (everything that owns colliders). */
export function MuseumScene() {
  const { glazing: g, entranceGlazing: e } = MUSEUM;
  return (
    <>
      <FloorSlab />
      <MuseumShell />
      <GlazingWall z={g.z} from={g.from} to={g.to} height={g.h} mullionSpacing={g.mullionSpacing} mullion={g.mullion} frameDepth={g.frameDepth} facing={1} />
      <GlazingWall z={e.z} from={e.from} to={e.to} height={e.h} mullionSpacing={e.mullionSpacing} mullion={e.mullion} frameDepth={e.frameDepth} facing={-1} />
      <Skylight />
      <OakSlats />
      <ExhibitsManager />
      <FurnitureLayout />
    </>
  );
}
