'use client';

import { ControlsBar } from '@/components/HUD/ControlsBar';
import { Crosshair } from '@/components/HUD/Crosshair';
import { PauseMenu } from '@/components/HUD/PauseMenu';
import { ProjectOverlay } from '@/components/HUD/ProjectOverlay';
import { TourNavigator } from '@/components/HUD/TourNavigator';

export function HUD({ isTouch }) {
  return (
    <>
      <Crosshair />
      <ProjectOverlay />
      <ControlsBar isTouch={isTouch} />
      <TourNavigator isTouch={isTouch} />
      <PauseMenu />
    </>
  );
}
