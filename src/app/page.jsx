'use client';

import dynamic from 'next/dynamic';
import { SceneErrorBoundary } from '@/ui/Fallback/SceneErrorBoundary';
import { ProjectsList } from '@/ui/Fallback/ProjectsList';
import { HUD } from '@/ui/HUD/HUD';
import { StartScreen } from '@/ui/StartScreen/StartScreen';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { useModeRouting } from '@/portfolio2d/hooks/useModeRouting';
import { useGameStore } from '@/store/useGameStore';
import styles from '@/portfolio2d/../app/page.module.css';

const Experience = dynamic(() => import('@/scene/Experience'), { ssr: false });
const Portfolio2D = dynamic(() => import('@/portfolio2d/Portfolio2D'), { ssr: false });

/**
 * One page, two modes. 3D: the museum (renderer, physics, post) + HUD.
 * 2D: the Architectural Portfolio. Only one is mounted at a time, so the 2D
 * site's small WebGL accents never compete with the museum for the GPU.
 * The semantic ProjectsList stays in the DOM (visually hidden) for SEO.
 */
export default function GalleryPage() {
  const caps = useDeviceCapabilities();
  const routed = useModeRouting(caps);
  const isClassicView = useGameStore((s) => s.isClassicView);
  const show2D = isClassicView || (caps.isReady && !caps.hasWebGL);
  const show3D = routed && caps.hasWebGL && !show2D;

  return (
    <main className={show2D ? styles.page2d : styles.viewport}>
      {show3D && (
        <>
          <div className={styles.canvasStage} aria-hidden="true">
            <SceneErrorBoundary>
              <Experience />
            </SceneErrorBoundary>
          </div>
          <StartScreen isTouch={caps.isTouch} />
          <HUD isTouch={caps.isTouch} />
        </>
      )}

      {show2D ? <Portfolio2D hasWebGL={caps.hasWebGL} isTouch={caps.isTouch} /> : <ProjectsList isVisible={false} hasWebGL={caps.hasWebGL} />}
    </main>
  );
}
