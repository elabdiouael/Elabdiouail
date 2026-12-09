import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { buildBakeScene } from '@/baking/buildBakeShell';

/** Binary glTF (ArrayBuffer) of the static bakeable shell. */
export function exportShellGLB(scene = buildBakeScene()) {
  return new Promise((resolve, reject) => {
    new GLTFExporter().parse(scene, resolve, reject, { binary: true, onlyVisible: false });
  });
}
