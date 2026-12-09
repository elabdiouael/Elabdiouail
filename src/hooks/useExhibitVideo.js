'use client';

import { useEffect, useState } from 'react';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';

let activeGlobalVideo = null;

function releaseVideoResources(entry) {
  if (!entry || entry.disposed) return;
  entry.disposed = true;

  if (entry.releaseTimer) {
    clearTimeout(entry.releaseTimer);
    entry.releaseTimer = null;
  }

  const { video, texture, onCanPlay, onError } = entry;
  if (video) {
    video.removeEventListener('canplay', onCanPlay);
    video.removeEventListener('error', onError);
    try {
      video.pause();
      video.removeAttribute('src');
      video.src = '';
      video.load();
    } catch {
      // Ignore browser media teardown exceptions
    }
  }

  if (texture) {
    texture.dispose();
  }

  if (activeGlobalVideo === entry) {
    activeGlobalVideo = null;
  }
}

export function useExhibitVideo(videoUrl, isFocused) {
  const [videoTexture, setVideoTexture] = useState(null);

  useEffect(() => {
    if (!videoUrl || !isFocused || typeof document === 'undefined') {
      return undefined;
    }

    if (activeGlobalVideo) {
      activeGlobalVideo.forceStop();
    }

    const video = document.createElement('video');
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;
    video.crossOrigin = 'anonymous';
    video.preload = 'auto';

    const entry = {
      video,
      texture: null,
      releaseTimer: null,
      disposed: false,
      onCanPlay: null,
      onError: null,
      forceStop: null,
    };

    entry.forceStop = () => {
      setVideoTexture(null);
      releaseVideoResources(entry);
    };

    entry.onCanPlay = () => {
      if (entry.disposed || entry.texture) return;

      const tex = new THREE.VideoTexture(video);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;

      entry.texture = tex;
      activeGlobalVideo = entry;

      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }

      setVideoTexture(tex);
    };

    entry.onError = () => {
      setVideoTexture(null);
      releaseVideoResources(entry);
    };

    video.addEventListener('canplay', entry.onCanPlay);
    video.addEventListener('error', entry.onError);
    activeGlobalVideo = entry;
    video.src = videoUrl;
    video.load();

    return () => {
      try {
        video.pause();
      } catch {
        // Ignore pause errors
      }

      if (activeGlobalVideo === entry) {
        activeGlobalVideo = null;
      }

      entry.releaseTimer = setTimeout(() => {
        setVideoTexture(null);
        releaseVideoResources(entry);
      }, INTERACTION_CONFIG.videoReleaseDelayMs);
    };
  }, [videoUrl, isFocused]);

  return isFocused && videoUrl ? videoTexture : null;
}
