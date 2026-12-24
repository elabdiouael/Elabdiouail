import { DEVICE_CONFIG as CFG } from '@/config/device.config';

const SERVER = { webgl2: true, isTouch: false, tier: 'high', power: 'strong', gpu: '', software: false, slowNetwork: false };
let cached = null;

/** three.js needs WebGL 2: a WebGL 1-only browser must get the 2D site, not a blank page. */
function readGpu() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return { webgl2: false, gpu: '' };
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const gpu = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext(); // weak GPUs only allow a few contexts
    return { webgl2: true, gpu };
  } catch {
    return { webgl2: false, gpu: '' };
  }
}

const isUltraPhone = (gpu) => {
  const { gpu: name, shortSide, pixelRatio } = CFG.ultraPhone;
  return name.test(gpu) && window.devicePixelRatio >= pixelRatio && Math.min(window.screen.width, window.screen.height) >= shortSide;
};

/** { tier, power }: the preset to start on, and how strong the graphics are for it. */
function rate({ gpu, isTouch }) {
  const { deviceMemory = 8, hardwareConcurrency: cores = 4 } = navigator;
  if (CFG.softwareGpu.test(gpu)) return { tier: 'lite', power: 'weak' };
  if (isTouch) {
    if (isUltraPhone(gpu)) return { tier: 'ultra', power: 'normal' };
    return CFG.strongTouchGpu.test(gpu) ? { tier: 'high', power: 'normal' } : { tier: 'lite', power: 'weak' };
  }
  if (CFG.ancientGpu.test(gpu) || deviceMemory < CFG.minMemoryGb || cores < CFG.minCores) return { tier: 'lite', power: 'weak' };
  if (CFG.strongGpu.test(gpu)) return { tier: 'high', power: 'strong' };
  return { tier: 'high', power: CFG.weakGpu.test(gpu) ? 'weak' : 'normal' };
}

/**
 * { webgl2, gpu, software, isTouch, slowNetwork, tier, power } of this machine, read once.
 * `software` = no graphics card is used: the processor draws every pixel.
 * `isTouch` = the main pointer is a finger: a laptop with a touch screen still has a mouse.
 */
export function getDeviceProfile() {
  if (typeof window === 'undefined') return SERVER;
  if (cached) return cached;
  const isTouch = Boolean(window.matchMedia?.('(pointer: coarse)').matches);
  const { saveData = false, effectiveType = '4g' } = navigator.connection || {};
  const gpu = readGpu();
  cached = {
    ...gpu,
    ...rate({ ...gpu, isTouch }),
    software: CFG.softwareGpu.test(gpu.gpu),
    isTouch,
    slowNetwork: saveData || CFG.slowConnections.includes(effectiveType),
  };
  return cached;
}
