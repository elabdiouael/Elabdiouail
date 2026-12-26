'use client';

import { MUSEUM } from '@/config/museum.config';
import { BrassInlays } from '@/scene/architecture/BrassInlays';
import { CeilingDetails } from '@/scene/architecture/CeilingDetails';
import { FloorSlab } from '@/scene/architecture/FloorSlab';
import { GlazingWall } from '@/scene/architecture/GlazingWall';
import { AutoDoors } from '@/scene/architecture/doors/AutoDoors';
import { MuseumShell } from '@/scene/architecture/MuseumShell';
import { OakSlats } from '@/scene/architecture/OakSlats';
import { ShellDepth } from '@/scene/architecture/ShellDepth';
import { Skylight } from '@/scene/architecture/Skylight';
import { FlyingCarpet } from '@/scene/carpet/FlyingCarpet';
import { Cinema } from '@/scene/cinema/Cinema';
import { ZelligeFloor } from '@/scene/decor/zellige/ZelligeFloor';
import { StarLanterns } from '@/scene/decor/lantern/StarLanterns';
import { TeaService } from '@/scene/decor/tea/TeaService';
import { WallDecor } from '@/scene/decor/WallDecor';
import { ExhibitsManager } from '@/scene/exhibits/ExhibitsManager';
import { FurnitureLayout } from '@/scene/furniture/FurnitureLayout';
import { StaticMerge } from '@/scene/core/StaticMerge';
import { LostStars } from '@/scene/stars/LostStars';
import { ZoneCuller } from '@/scene/visibility/ZoneCuller';

/** Static architecture, exhibits and furniture (everything that owns colliders). */
export function MuseumScene() {
  const { glazing: g } = MUSEUM;
  return (
    <>
      <ShellDepth />
      <FloorSlab />
      <StaticMerge>
        <BrassInlays />
      </StaticMerge>
      <MuseumShell />
      <GlazingWall z={g.z} from={g.from} to={g.to} height={g.h} mullionSpacing={g.mullionSpacing} mullion={g.mullion} frameDepth={g.frameDepth} facing={1} />
      <AutoDoors />
      <StaticMerge>
        {MUSEUM.skylights.map((s) => <Skylight key={s.zone} skylight={s} />)}
        <CeilingDetails />
      </StaticMerge>
      <OakSlats />
      <Cinema />
      <ExhibitsManager />
      <FurnitureLayout />
      <WallDecor />
      <ZelligeFloor />
      <TeaService />
      <StarLanterns />
      <FlyingCarpet />
      <LostStars />
      <ZoneCuller />
    </>
  );
}
