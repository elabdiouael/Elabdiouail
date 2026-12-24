'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { CROSSING } from '@/config/crossing.config';
import { FEEL } from '@/config/feel.config';
import { playFootstep } from '@/lib/audio/footsteps';
import { crossing } from '@/portfolio2d/components/voyage/crossing/crossingState';
import { frameAt } from '@/portfolio2d/components/voyage/crossing/lane';
import { stageState } from '@/portfolio2d/components/voyage/stageState';
import { buzz } from '@/portfolio2d/feel/haptics';
import { pluck, strum } from '@/portfolio2d/feel/pluck';

const { frames, first, portal, walk } = CROSSING;
const { tunes, stepGain } = FEEL.music;
const FRAMES = Array.from({ length: frames }, (_, i) => frameAt(i));

/** What the walk sounds and feels like: a step now and then, a string at every frame, a chord at the last one. */
export function WalkFeel() {
  const was = useRef({ from: 0, passed: 0, step: 0 });
  useFrame(() => {
    const { from, done } = crossing;
    const w = was.current;
    const passed = FRAMES.filter((d) => d <= done).length;
    const step = Math.floor(done / walk.stride);
    const flying = stageState.warp > 0.9; // a jump across several worlds: no hail of notes
    if (from === w.from && !flying) {
      if (passed !== w.passed) {
        const last = passed === frames && passed > w.passed;
        if (last) strum();
        else pluck(tunes[from][Math.min(passed, w.passed)]);
        buzz(last ? 'through' : 'frame');
      } else if (step !== w.step && done > first / 2 && done < portal) playFootstep('limestone_tile', stepGain);
    }
    Object.assign(w, { from, passed, step });
  });
  return null;
}
