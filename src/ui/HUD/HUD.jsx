'use client';

import { ControlsBar } from '@/ui/HUD/ControlsBar';
import { Crosshair } from '@/ui/HUD/Crosshair';
import { CursorPill } from '@/ui/HUD/CursorPill';
import { PauseMenu } from '@/ui/HUD/PauseMenu';
import { PerfCounter } from '@/ui/HUD/PerfCounter';
import { ProjectOverlay } from '@/ui/HUD/ProjectOverlay';
import { SoundToggle } from '@/ui/HUD/SoundToggle';
import { TourNavigator } from '@/ui/HUD/TourNavigator';
import { InspectLayer } from '@/ui/Inspect/InspectLayer';
import { MoodPill } from '@/ui/HUD/MoodPill';
import { PhotoMode } from '@/ui/HUD/PhotoMode';
import { usePhotoStore } from '@/store/usePhotoStore';
import { RobotLayer } from '@/ui/Robot/RobotLayer';
import { MapOverlay } from '@/ui/HUD/MiniMap/MapOverlay';
import { MiniMap } from '@/ui/HUD/MiniMap/MiniMap';
import { StarBadge } from '@/ui/Stars/StarBadge';
import { StarOverlay } from '@/ui/Stars/StarOverlay';
import { FocusGate } from '@/ui/Touch/FocusGate';
import { RotateGate } from '@/ui/Touch/RotateGate';
import { TouchControls } from '@/ui/Touch/TouchControls';

export function HUD({ isTouch }) {
  const photo = usePhotoStore((s) => s.active);
  if (photo) return <PhotoMode />;
  return (
    <>
      {isTouch && <TouchControls />}
      <MoodPill />
      <StarBadge />
      <Crosshair isTouch={isTouch} />
      <ProjectOverlay isTouch={isTouch} />
      {!isTouch && <CursorPill />}
      {!isTouch && <ControlsBar />}
      <TourNavigator isTouch={isTouch} />
      <SoundToggle />
      <PerfCounter />
      {!isTouch && <MiniMap />}
      <PauseMenu isTouch={isTouch} />
      <MapOverlay />
      <StarOverlay />
      <InspectLayer />
      <RobotLayer isTouch={isTouch} />
      {isTouch && <FocusGate />}
      {isTouch && <RotateGate />}
    </>
  );
}
