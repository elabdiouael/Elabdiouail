'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { usePhotoStore } from '@/store/usePhotoStore';

/**
 * Exports the finished frame as a PNG when Photo Mode's shutter is pressed.
 * Runs after the composer (priority 1001) in the same frame, while the drawing
 * buffer still holds the image (no preserveDrawingBuffer needed).
 */
export function PhotoCapture() {
  const handled = useRef(0);
  useFrame(({ gl }) => {
    const { shotRequest } = usePhotoStore.getState();
    if (shotRequest === handled.current) return;
    handled.current = shotRequest;
    gl.domElement.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `gallery-photo-${new Date().toISOString().replace(/[:.]/g, '-')}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
  }, 1001);
  return null;
}
