'use client';

import { useGameStore } from '@/store/useGameStore';
import { ExhibitSpotlight } from '@/scene/Exhibits/ExhibitSpotlight';
import { FrameBorder } from '@/scene/Exhibits/FrameBorder';
import { FrameCanvas } from '@/scene/Exhibits/FrameCanvas';

export function ProjectFrame({ project }) {
  const isFocused = useGameStore((s) => s.focusedId === project.id);

  return (
    <group position={project.position} rotation={project.rotation}>
      <FrameBorder
        projectId={project.id}
        accentColor={project.accentColor}
      />
      <FrameCanvas project={project} isFocused={isFocused} />
      <ExhibitSpotlight projectId={project.id} />
    </group>
  );
}
