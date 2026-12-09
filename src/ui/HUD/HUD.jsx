'use client';

import { ControlsBar } from '@/ui/HUD/ControlsBar';
import { Crosshair } from '@/ui/HUD/Crosshair';
import { PauseMenu } from '@/ui/HUD/PauseMenu';
import { PerfCounter } from '@/ui/HUD/PerfCounter';
import { ProjectOverlay } from '@/ui/HUD/ProjectOverlay';
import { SoundToggle } from '@/ui/HUD/SoundToggle';
import { TourNavigator } from '@/ui/HUD/TourNavigator';
import { InspectLayer } from '@/ui/Inspect/InspectLayer';

export function HUD({ isTouch }) {
  return (
    <>
      <Crosshair />
      <ProjectOverlay />
      <ControlsBar isTouch={isTouch} />
      <TourNavigator isTouch={isTouch} />
      <SoundToggle />
      <PerfCounter />
      <PauseMenu />
      <InspectLayer />
    </>
  );
}
