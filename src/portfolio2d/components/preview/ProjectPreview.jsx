'use client';

import { useEffect, useRef } from 'react';
import { drawFallbackScreen } from '@/scene/exhibits/fallbackScreenCanvas';
import { useVideoAvailability } from '@/ui/Inspect/useVideoAvailability';
import { useInView } from '@/portfolio2d/hooks/useInView';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import styles from '@/portfolio2d/components/preview/ProjectPreview.module.css';

const W = 960;
const H = 540;

/**
 * Card preview inside the arch mask: the muted MP4 plays only while the card
 * is hovered and on screen; without an MP4, the museum's animated exhibit
 * canvas is drawn instead (one still frame when idle).
 */
export function ProjectPreview({ project, active }) {
  const host = useRef(null);
  const video = useRef(null);
  const canvas = useRef(null);
  const visible = useInView(host);
  const status = useVideoAvailability(project.videoUrl);
  const playing = active && visible;

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing, status]);

  useEffect(() => {
    const c = canvas.current;
    if (!c || status === 'ready') return undefined;
    const ctx = c.getContext('2d');
    const start = performance.now();
    drawFallbackScreen(ctx, W, H, project, 0);
    if (!playing || !motionAllowed()) return undefined;
    let raf = 0;
    const loop = (now) => {
      drawFallbackScreen(ctx, W, H, project, (now - start) / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, status, project]);

  return (
    <div ref={host} className={styles.preview} aria-hidden="true">
      {status === 'ready' ? (
        <video ref={video} className={styles.media} src={project.videoUrl} muted loop playsInline preload="metadata" />
      ) : (
        <canvas ref={canvas} className={styles.media} width={W} height={H} />
      )}
    </div>
  );
}
