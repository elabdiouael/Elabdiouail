import { DefaultLoadingManager } from 'three';
import { useBootStore } from '@/store/useBootStore';

/** Feeds three's own download counter (textures, models, HDRI, lightmaps) to the loading page. */
export function reportAssetProgress() {
  DefaultLoadingManager.onProgress = (_, loaded, total) => {
    const { stage, report } = useBootStore.getState();
    if (stage === 'engine' || stage === 'assets') report('assets', loaded / total);
  };
}
