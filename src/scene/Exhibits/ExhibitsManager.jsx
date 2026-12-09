'use client';

import { PROJECTS } from '@/data/projects';
import { ProjectFrame } from '@/scene/Exhibits/ProjectFrame';

export function ExhibitsManager() {
  return (
    <group>
      {PROJECTS.map((project) => (
        <ProjectFrame key={project.id} project={project} />
      ))}
    </group>
  );
}
