'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { useExhibitVideo } from '@/hooks/useExhibitVideo';
import {
  registerExhibitMesh,
  unregisterExhibitMesh,
} from '@/hooks/useFocusRaycast';
import { createPlaceholderTexture } from '@/lib/createPlaceholderTexture';

const SHARED_CANVAS_GEO = new THREE.PlaneGeometry(
  SCENE_CONFIG.frame.canvasWidth,
  SCENE_CONFIG.frame.canvasHeight
);

export function FrameCanvas({ project, isFocused }) {
  const meshRef = useRef(null);
  const [loadedThumbnail, setLoadedThumbnail] = useState(null);

  const placeholderTexture = useMemo(
    () => createPlaceholderTexture(project),
    [project]
  );

  useEffect(() => {
    return () => {
      if (placeholderTexture) placeholderTexture.dispose();
    };
  }, [placeholderTexture]);

  useEffect(() => {
    if (!project.thumbnailUrl) return undefined;

    let cancelled = false;
    let activeTex = null;
    const loader = new THREE.TextureLoader();

    loader.load(
      project.thumbnailUrl,
      (tex) => {
        if (cancelled) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        activeTex = tex;
        setLoadedThumbnail(tex);
      },
      undefined,
      () => {
        if (!cancelled) setLoadedThumbnail(null);
      }
    );

    return () => {
      cancelled = true;
      setLoadedThumbnail(null);
      if (activeTex) activeTex.dispose();
    };
  }, [project.thumbnailUrl]);

  useEffect(() => {
    const mesh = meshRef.current;
    registerExhibitMesh(project.id, mesh);
    return () => {
      unregisterExhibitMesh(project.id, mesh);
    };
  }, [project.id]);

  const videoTexture = useExhibitVideo(project.videoUrl, isFocused);
  const staticTexture = project.thumbnailUrl
    ? loadedThumbnail || placeholderTexture
    : placeholderTexture;
  const activeMap = videoTexture || staticTexture;

  return (
    <mesh
      ref={meshRef}
      position={[0, 0, SCENE_CONFIG.frame.canvasOffset]}
      geometry={SHARED_CANVAS_GEO}
    >
      <meshBasicMaterial
        key={activeMap ? activeMap.uuid : 'empty'}
        map={activeMap || null}
        toneMapped={false}
      />
    </mesh>
  );
}
