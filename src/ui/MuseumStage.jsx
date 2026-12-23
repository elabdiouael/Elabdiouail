'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { lockBootPreset } from '@/lib/bootPreset';
import { loadExperience, loadHud } from '@/lib/prefetchMuseum';
import { leaveLandscape } from '@/lib/landscape';
import { beginBoot, endBoot } from '@/lib/recovery';
import { useBootStore } from '@/store/useBootStore';
import { useLightingStore } from '@/store/useLightingStore';
import { SceneErrorBoundary } from '@/ui/Fallback/SceneErrorBoundary';
import { StartScreen } from '@/ui/StartScreen/StartScreen';
import styles from './MuseumStage.module.css';

const Experience = dynamic(loadExperience, { ssr: false });
const HUD = dynamic(() => loadHud().then((m) => m.HUD), { ssr: false });

/**
 * The 3D mode: canvas, HUD and the loading / start page in front of them. Everything
 * heavy is a separate download, so the loading page is on screen first.
 */
export function MuseumStage({ isTouch }) {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    beginBoot(); // may switch to Lite, so before anything reads the preset
    lockBootPreset();
    useBootStore.getState().reset();
    useLightingStore.getState().resetLighting();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the scene mounts once the preset is final
    setStarted(true);
    return () => {
      endBoot(); // left on purpose: not a crash
      leaveLandscape();
    };
  }, []);

  return (
    <>
      {started && (
        <SceneErrorBoundary>
          <div className={styles.canvasStage} aria-hidden="true">
            <Experience />
          </div>
          <HUD isTouch={isTouch} />
        </SceneErrorBoundary>
      )}
      <StartScreen isTouch={isTouch} />
    </>
  );
}
