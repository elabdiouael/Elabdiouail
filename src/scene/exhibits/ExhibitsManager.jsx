'use client';

import { CV_HEADER_EXHIBIT, PROJECTS, SKILLS_EXHIBIT, TIMELINE_EXHIBITS } from '@/data/exhibitRegistry';
import { CvHeaderWall } from '@/scene/exhibits/CvHeaderWall';
import { ProjectStation } from '@/scene/exhibits/ProjectStation';
import { ReceptionPlinth } from '@/scene/exhibits/ReceptionPlinth';
import { SkillsPedestal } from '@/scene/exhibits/SkillsPedestal';
import { TimelineHardware } from '@/scene/exhibits/TimelineHardware';
import { TimelinePlaque } from '@/scene/exhibits/TimelinePlaque';
import { VideoExhibitDriver } from '@/scene/exhibits/VideoExhibitDriver';
import { ZoneGroup } from '@/scene/visibility/ZoneGroup';

const at = (e) => [e.position[0], e.position[2]];

/** Every exhibit in the museum, driven entirely by src/data. */
export function ExhibitsManager() {
  return (
    <group>
      <ReceptionPlinth />
      <ZoneGroup at={at(CV_HEADER_EXHIBIT)}>
        <CvHeaderWall />
        {TIMELINE_EXHIBITS.map((e, i) => (
          <TimelinePlaque key={e.id} exhibit={e} index={i} total={TIMELINE_EXHIBITS.length} />
        ))}
        <TimelineHardware />
      </ZoneGroup>
      <ZoneGroup at={at(SKILLS_EXHIBIT)}>
        <SkillsPedestal />
      </ZoneGroup>
      {PROJECTS.map((p) => (
        <ZoneGroup key={p.id} at={at(p)}>
          <ProjectStation exhibit={p} />
        </ZoneGroup>
      ))}
      <VideoExhibitDriver />
    </group>
  );
}
