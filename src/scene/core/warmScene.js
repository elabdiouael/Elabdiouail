import * as THREE from 'three';
import { BOOT_CONFIG } from '@/config/device.config';

const nextFrame = () => new Promise((resolve) => { setTimeout(resolve, 0); });
const materialsOf = (o) => (Array.isArray(o.material) ? o.material : [o.material]);

/** Resolves once the graphics card has caught up, without blocking the page meanwhile. */
export async function gpuDone(gl) {
  const context = gl.getContext();
  const fence = context.fenceSync(context.SYNC_GPU_COMMANDS_COMPLETE, 0);
  context.flush();
  const deadline = performance.now() + BOOT_CONFIG.gpuTimeoutMs;
  while (fence && context.clientWaitSync(fence, 0, 0) === context.TIMEOUT_EXPIRED && performance.now() < deadline) await nextFrame();
  context.deleteSync(fence);
}

/** Runs `work` on every item in slices of a few ms, so the loading page never freezes. `after` runs between slices. */
async function sliced(items, work, onProgress, after = nextFrame) {
  let start = performance.now();
  for (let i = 0; i < items.length; i += 1) {
    work(items[i]);
    if (performance.now() - start < BOOT_CONFIG.sliceMs) continue;
    onProgress(i / items.length);
    await after();
    start = performance.now();
  }
}

/** Sends every image to the GPU before the first frame needs all of them at once. */
export function uploadTextures(gl, scene, onProgress) {
  const textures = new Set();
  scene.traverse((o) => {
    if (!o.material) return;
    materialsOf(o).forEach((m) => Object.values(m).forEach((v) => {
      if (v?.isTexture && !v.isRenderTargetTexture && !v.isVideoTexture && v.image) textures.add(v);
    }));
  });
  return sliced([...textures], (t) => gl.initTexture(t), onProgress, () => gpuDone(gl));
}

/**
 * Compiles every shader ahead of the first frame, one material at a time. A program
 * depends on where it draws: with post-processing the museum renders into an HDR
 * target, otherwise straight to the canvas, so the matching target is bound first
 * (else three compiles a full second set during the first frame).
 */
export async function compileShaders(gl, scene, camera, { offscreen, onProgress }) {
  const target = offscreen ? new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType }) : null;
  const seen = new Set();
  const objects = [];
  scene.traverse((o) => {
    if (!o.material || !(o.isMesh || o.isPoints || o.isLine)) return;
    const key = `${materialsOf(o).map((m) => m.uuid)}|${o.isInstancedMesh}|${Boolean(o.instanceColor)}|${o.receiveShadow}|${Boolean(o.geometry.attributes.color)}`;
    if (seen.has(key)) return;
    seen.add(key);
    objects.push(o);
  });

  await sliced(objects, (object) => {
    const previous = gl.getRenderTarget();
    gl.setRenderTarget(target);
    // Only this object: its children are compiled on their own turn.
    const { children } = object;
    object.children = [];
    gl.compile(object, camera, scene);
    object.children = children;
    gl.setRenderTarget(previous);
  }, (k) => onProgress(k * 0.4));

  const deadline = performance.now() + BOOT_CONFIG.compileTimeoutMs;
  for (;;) {
    const { programs } = gl.info;
    const ready = programs.filter((p) => p.isReady()).length;
    onProgress(0.4 + (0.6 * ready) / Math.max(1, programs.length));
    if (ready === programs.length || performance.now() > deadline) break;
    await nextFrame();
  }
  target?.dispose();
}

/**
 * A tiny hidden target that gets exactly the shaders of the real one. Without
 * post-processing those are the canvas's own (tone mapping + sRGB), which three also
 * gives to a target flagged as a headset's. Drawing to the canvas itself would make the
 * browser clear and show all of it again after every slice.
 */
function warmTarget(offscreen) {
  if (offscreen) return new THREE.WebGLRenderTarget(WARM_VIEW, WARM_VIEW, { type: THREE.HalfFloatType });
  const target = new THREE.WebGLRenderTarget(WARM_VIEW, WARM_VIEW, { colorSpace: THREE.SRGBColorSpace });
  target.isXRRenderTarget = true;
  return target;
}

/** A layer nothing else uses: only the objects being warmed are on it. */
const WARM_LAYER = 31;
const WARM_VIEW = 64;
const WARM_VERTICES = 3;

/**
 * Draws every object once, a few at a time, where nobody sees it. Graphics drivers
 * finish their work at the first draw, so without this the first real frame would freeze.
 * `inViewOnly`: just what the arriving visitor sees (without a graphics card each first
 * draw is slow, and most of the museum is around a corner).
 */
export async function drawInSlices(gl, scene, camera, { offscreen, inViewOnly, onProgress }) {
  const target = warmTarget(offscreen);
  const eye = camera.clone();
  eye.layers.set(WARM_LAYER);
  const objects = [];
  const lights = [];
  const view = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  const wanted = (o) => !inViewOnly || !o.frustumCulled || view.intersectsObject(o);
  scene.traverse((o) => {
    if (o.isLight) lights.push(o);
    else if (o.material && (o.isMesh || o.isPoints || o.isLine) && wanted(o)) objects.push(o);
  });
  lights.forEach((l) => l.layers.enable(WARM_LAYER));
  scene.updateMatrixWorld();
  scene.matrixWorldAutoUpdate = false;

  await sliced(objects, (object) => {
    const { frustumCulled, geometry } = object;
    const { start, count } = geometry.drawRange;
    geometry.setDrawRange(start, Math.min(count, WARM_VERTICES)); // one triangle is enough
    object.frustumCulled = false;
    object.layers.enable(WARM_LAYER);
    gl.setRenderTarget(target);
    gl.render(scene, eye);
    gl.setRenderTarget(null);
    object.layers.disable(WARM_LAYER);
    object.frustumCulled = frustumCulled;
    geometry.setDrawRange(start, count);
  }, onProgress, () => gpuDone(gl));

  lights.forEach((l) => l.layers.disable(WARM_LAYER));
  scene.matrixWorldAutoUpdate = true;
  target.dispose();
}

/** Without post-processing the tone curve lives in the materials: lamps and screens need it too. */
export function toneMapEverything(scene) {
  scene.traverse((o) => o.material && materialsOf(o).forEach((m) => { m.toneMapped = true; }));
}
