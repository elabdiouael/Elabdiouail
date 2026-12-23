'use client';

import { CINEMA } from '@/config/cinema.config';
import { ZoneGroup } from '@/scene/visibility/ZoneGroup';
import { CinemaCurtains } from './CinemaCurtains';
import { CinemaLeds } from './CinemaLeds';
import { CinemaProgramme } from './CinemaProgramme';
import { CinemaSeats } from './CinemaSeats';
import { CinemaShell } from './CinemaShell';
import { FoyerLaylight } from './FoyerLaylight';
import { HeroScreen } from './HeroScreen';
import { ProgrammeBoard } from './ProgrammeBoard';
import { ProjectionBooth } from './ProjectionBooth';
import { StarCeiling } from './StarCeiling';

const HALL_AT = [CINEMA.screen.x, CINEMA.seats.rows[0].z];
const FOYER_AT = [CINEMA.foyer.laylight.x[0], CINEMA.foyer.laylight.z[0]];

/** The Project Cinema: low foyer, velvet light trap, and the stepped auditorium behind it. */
export function Cinema() {
  return (
    <>
      <ZoneGroup at={HALL_AT}>
        <CinemaShell />
        <CinemaSeats />
        <CinemaCurtains />
        <CinemaLeds />
        <StarCeiling />
        <ProjectionBooth />
        <HeroScreen />
      </ZoneGroup>
      <ZoneGroup at={FOYER_AT}>
        <FoyerLaylight />
        <ProgrammeBoard />
      </ZoneGroup>
      <CinemaProgramme />
    </>
  );
}
