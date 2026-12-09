'use client';

import dynamic from 'next/dynamic';
import { SceneErrorBoundary } from '@/components/Fallback/SceneErrorBoundary';
import { ProjectsList } from '@/components/Fallback/ProjectsList';
import { HUD } from '@/components/HUD/HUD';
import { StartScreen } from '@/components/StartScreen/StartScreen';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { useGameStore } from '@/store/useGameStore';
import styles from './page.module.css';

const Experience = dynamic(() => import('@/scene/Experience'), {
  ssr: false,
});

export default function GalleryPage() {
  const { isReady, hasWebGL, isTouch } = useDeviceCapabilities();
  const isClassicView = useGameStore((s) => s.isClassicView);

  const showClassic = isClassicView || (isReady && !hasWebGL);

  return (
    <main className={styles.viewport}>
      {hasWebGL && (
        <>
          <div className={styles.canvasStage} aria-hidden="true">
            <SceneErrorBoundary>
              <Experience />
            </SceneErrorBoundary>
          </div>
          <StartScreen isTouch={isTouch} />
          <HUD isTouch={isTouch} />
        </>
      )}

      <ProjectsList isVisible={showClassic} hasWebGL={hasWebGL} />
    </main>
  );
}
