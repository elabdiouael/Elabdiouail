'use client';

import { CV_HEADER_EXHIBIT, PROJECTS, SKILLS_EXHIBIT, TIMELINE_EXHIBITS } from '@/data/exhibitRegistry';
import { CvHeaderWall } from '@/scene/exhibits/CvHeaderWall';
import { ProjectStation } from '@/scene/exhibits/ProjectStation';
import { ReceptionPlinth } from '@/scene/exhibits/ReceptionPlinth';
import { SkillsPedestal } from '@/scene/exhibits/SkillsPedestal';
import { TimelineHardware } from '@/scene/exhibits/TimelineHardware';
import { TimelinePlaque } from '@/scene/exhibits/TimelinePlaque';
import { VideoExhibitDriver } from '@/scene/exhibits/VideoExhibitDriver';
import { StaticMerge } from '@/scene/core/StaticMerge';
import { ZoneBatches } from '@/scene/visibility/ZoneBatches';
import { ZoneGroup } from '@/scene/visibility/ZoneGroup';

/** The hero project plays on the cinema's big screen (scene/cinema/HeroScreen). */
const WALL_PROJECTS = PROJECTS.filter((p) => !p.hero);
const at = (e) => [e.position[0], e.position[2]];

/** Every exhibit in the museum, driven entirely by src/data. */
export function ExhibitsManager() {
  return (
    <group>
      <StaticMerge>
        <ReceptionPlinth />
      </StaticMerge>
      <ZoneGroup at={at(CV_HEADER_EXHIBIT)}>
        <StaticMerge>
          <CvHeaderWall />
          {TIMELINE_EXHIBITS.map((e, i) => (
            <TimelinePlaque key={e.id} exhibit={e} index={i} total={TIMELINE_EXHIBITS.length} />
          ))}
          <TimelineHardware />
        </StaticMerge>
      </ZoneGroup>
      <ZoneGroup at={at(SKILLS_EXHIBIT)}>
        <StaticMerge>
          <SkillsPedestal />
        </StaticMerge>
      </ZoneGroup>
      <ZoneBatches items={WALL_PROJECTS} at={at} render={(p) => <ProjectStation key={p.id} exhibit={p} />} />
      <VideoExhibitDriver />
    </group>
  );
}
