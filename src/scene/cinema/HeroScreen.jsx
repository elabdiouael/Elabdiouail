'use client';

import { useEffect, useRef } from 'react';
import { CINEMA } from '@/config/cinema.config';
import { useFocusRegistration } from '@/scene/exhibits/useFocusRegistration';
import { useScreenMaterial } from '@/scene/exhibits/useScreenMaterial';
import { setStageScreen } from '@/scene/exhibits/videoExhibitManager';
import { CINEMA_PROJECTS } from '@/scene/interactions/seatRegistry';
import { useVisitorStore } from '@/store/useVisitorStore';
import { HALL } from './geometry/buildHallShell';
import { ProjectorBeam } from './ProjectorBeam';

/** The 6.4 m screen: shows the programme's current project inside black velvet masking. */
export function HeroScreen() {
  const { screen: s } = CINEMA;
  const project = useVisitorStore((v) => CINEMA_PROJECTS[v.cinemaIndex]) ?? CINEMA_PROJECTS[0];
  const { material, texture } = useScreenMaterial(project, s.gain);
  const ref = useFocusRegistration(project.id, 'hero-screen', s.focusDistance);
  const stage = useRef({ position: [s.x, s.y, HALL.z[0] + s.standoff], normal: [0, 0, 1], size: { w: s.w, h: s.h } });

  useEffect(() => {
    setStageScreen({ id: project.id, playDistance: s.playDistance, ...stage.current });
    return () => setStageScreen(null);
  }, [project.id, s.playDistance]);

  return (
    <>
      <group position={[s.x, s.y, HALL.z[0]]}>
        <mesh position={[0, 0, s.standoff - s.depth / 2 - 0.004]} userData={{ noMerge: true }}>
          <boxGeometry args={[s.w + s.border * 2, s.h + s.border * 2, s.depth]} />
          <meshStandardMaterial color="#040405" roughness={1} envMapIntensity={0} />
        </mesh>
        <mesh ref={ref} position={[0, 0, s.standoff]} material={material}>
          <planeGeometry args={[s.w, s.h]} />
        </mesh>
      </group>
      <ProjectorBeam texture={texture} />
    </>
  );
}
