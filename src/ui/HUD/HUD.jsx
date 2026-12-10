'use client';

import { ControlsBar } from '@/ui/HUD/ControlsBar';
import { Crosshair } from '@/ui/HUD/Crosshair';
import { PauseMenu } from '@/ui/HUD/PauseMenu';
import { PerfCounter } from '@/ui/HUD/PerfCounter';
import { ProjectOverlay } from '@/ui/HUD/ProjectOverlay';
import { SoundToggle } from '@/ui/HUD/SoundToggle';
import { TourNavigator } from '@/ui/HUD/TourNavigator';
import { InspectLayer } from '@/ui/Inspect/InspectLayer';
import { MoodPill } from '@/ui/HUD/MoodPill';
import { PhotoMode } from '@/ui/HUD/PhotoMode';
import { usePhotoStore } from '@/store/usePhotoStore';

export function HUD({ isTouch }) {
  const photo = usePhotoStore((s) => s.active);
  if (photo) return <PhotoMode />;
  return (
    <>
      <MoodPill />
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
