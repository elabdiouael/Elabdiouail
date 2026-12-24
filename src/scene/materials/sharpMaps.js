import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';

/**
 * Reads every color texture one notch sharper than the graphics card would, which keeps
 * plaques and signs readable when the museum is drawn smaller than the screen.
 */
THREE.ShaderChunk.map_fragment = THREE.ShaderChunk.map_fragment.replace(
  'texture2D( map, vMapUv )',
  `texture2D( map, vMapUv, ${SCENE_CONFIG.textureSharpness.toFixed(2)} )`
);
