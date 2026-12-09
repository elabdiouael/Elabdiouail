import { buildBakeLights } from '@/baking/bakeLights';
import { exportShellGLB } from '@/baking/exportShellGLB';

function download(data, filename, type) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Manual backup for the Node exporter: in dev, `window.__exportMuseumToGLB()`
 * downloads museum-shell-raw.glb + bake-lights.json (move them to /tmp, then run
 * the Blender step of `npm run bake:lightmaps`).
 */
export function installDevExportHook() {
  if (typeof window === 'undefined' || window.__exportMuseumToGLB) return;
  window.__exportMuseumToGLB = async () => {
    const glb = await exportShellGLB();
    download(glb, 'museum-shell-raw.glb', 'model/gltf-binary');
    download(JSON.stringify(buildBakeLights(), null, 2), 'bake-lights.json', 'application/json');
    return { glbBytes: glb.byteLength };
  };
}
