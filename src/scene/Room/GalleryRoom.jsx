'use client';

import { Ceiling } from '@/scene/Room/Ceiling';
import { CenterDesk } from '@/scene/Room/CenterDesk';
import { Floor } from '@/scene/Room/Floor';
import { MoroccanSalon } from '@/scene/Room/MoroccanSalon';
import { RoomDecor } from '@/scene/Room/RoomDecor';
import { StaircaseAndMezzanine } from '@/scene/Room/StaircaseAndMezzanine';
import { Walls } from '@/scene/Room/Walls';
import { WindowsAndExterior } from '@/scene/Room/WindowsAndExterior';

export function GalleryRoom() {
  return (
    <group>
      <Floor />
      <Walls />
      <Ceiling />
      <WindowsAndExterior />
      <MoroccanSalon />
      <StaircaseAndMezzanine />
      <RoomDecor />
      <CenterDesk />
    </group>
  );
}
