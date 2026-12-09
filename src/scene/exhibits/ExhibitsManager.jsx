'use client';

import { PROJECTS, TIMELINE_EXHIBITS } from '@/data/exhibitRegistry';
import { CvHeaderWall } from '@/scene/exhibits/CvHeaderWall';
import { ProjectStation } from '@/scene/exhibits/ProjectStation';
import { ReceptionPlinth } from '@/scene/exhibits/ReceptionPlinth';
import { SkillsPedestal } from '@/scene/exhibits/SkillsPedestal';
import { TimelineHardware } from '@/scene/exhibits/TimelineHardware';
import { TimelinePlaque } from '@/scene/exhibits/TimelinePlaque';
import { VideoExhibitDriver } from '@/scene/exhibits/VideoExhibitDriver';

/** Every exhibit in the museum, driven entirely by src/data. */
export function ExhibitsManager() {
  return (
    <group>
      <ReceptionPlinth />
      <CvHeaderWall />
      {TIMELINE_EXHIBITS.map((e, i) => (
        <TimelinePlaque key={e.id} exhibit={e} index={i} total={TIMELINE_EXHIBITS.length} />
      ))}
      <TimelineHardware />
      <SkillsPedestal />
      {PROJECTS.map((p) => (
        <ProjectStation key={p.id} exhibit={p} />
      ))}
      <VideoExhibitDriver />
    </group>
  );
}
