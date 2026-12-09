'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './VideoPlayer.module.css';

const fmt = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');

/** Theater player: play/pause, scrubber, time, mute + volume, fullscreen (pure CSS skin). */
export function VideoPlayer({ src, poster, title }) {
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return undefined;
    v.volume = 0.8;
    v.play().catch(() => {
      // Autoplay with sound refused: start muted instead of showing a dead frame.
      v.muted = true;
      setMuted(true);
      v.play().catch(() => {});
    });
    return () => v.pause();
  }, [src]);

  const toggle = () => {
    const v = videoRef.current;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const seek = (e) => {
    videoRef.current.currentTime = Number(e.target.value);
  };
  const setVol = (e) => {
    const v = videoRef.current;
    v.volume = Number(e.target.value);
    v.muted = v.volume === 0;
    setVolume(v.volume);
    setMuted(v.muted);
  };
  const toggleMute = () => {
    const v = videoRef.current;
    v.muted = !v.muted;
    setMuted(v.muted);
  };
  const fullscreen = () => {
    const el = frameRef.current;
    if (document.fullscreenElement) document.exitFullscreen();
    else el?.requestFullscreen?.();
  };

  return (
    <div ref={frameRef} className={styles.frame}>
      <video
        ref={videoRef}
        className={styles.video}
        src={src}
        poster={poster || undefined}
        playsInline
        loop
        preload="metadata"
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        aria-label={`${title} demo video`}
      />
      <div className={styles.controls}>
        <button type="button" className={styles.btn} onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'}>
          {playing ? '❚❚' : '▶'}
        </button>
        <span className={styles.time}>{fmt(time)}</span>
        <input className={styles.range} type="range" min={0} max={duration || 0} step={0.05} value={time} onChange={seek} aria-label="Seek" />
        <span className={styles.time}>{fmt(duration)}</span>
        <button type="button" className={styles.btn} onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
          {muted ? '🔇' : '🔊'}
        </button>
        <input className={`${styles.range} ${styles.volume}`} type="range" min={0} max={1} step={0.05} value={muted ? 0 : volume} onChange={setVol} aria-label="Volume" />
        <button type="button" className={styles.btn} onClick={fullscreen} aria-label="Toggle fullscreen">⛶</button>
      </div>
    </div>
  );
}
