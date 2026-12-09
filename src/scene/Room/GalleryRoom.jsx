'use client';

import { Ceiling } from '@/scene/Room/Ceiling';
import { CenterDesk } from '@/scene/Room/CenterDesk';
import { MicroDetails } from '@/scene/Room/MicroDetails';
import { Floor } from '@/scene/Room/Floor';
import { MoroccanSalon } from '@/scene/Room/MoroccanSalon';
import { RoomDecor } from '@/scene/Room/RoomDecor';
import { StaircaseAndMezzanine } from '@/scene/Room/StaircaseAndMezzanine';
import { Walls } from '@/scene/Room/Walls';
import { Windows } from '@/scene/Room/Windows';

export function GalleryRoom() {
  return (
    <group>
      <Floor />
      <Walls />
      <Ceiling />
      <Windows />
      <MoroccanSalon />
      <StaircaseAndMezzanine />
      <RoomDecor />
      <CenterDesk />
      <MicroDetails />
    </group>
  );
}
