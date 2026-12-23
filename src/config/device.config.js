/**
 * How the museum reads the machine it runs on, before downloading anything 3D.
 * The result only picks the starting preset: the Esc menu always wins.
 */
export const DEVICE_CONFIG = {
  /** GPU names drawn by the CPU: 3D works, but every pixel counts. */
  softwareGpu: /swiftshader|llvmpipe|softpipe|software|microsoft basic/i,
  /** Older integrated and mobile graphics → Lite. */
  weakGpu: /intel.*(\bhd graphics|uhd|gma|iris(?!.*xe))|mali|adreno|powervr|videocore|geforce (gt|g|8|9)\s?\d{2,3}m?\b|geforce mx1|quadro (nvs|k\d{3}\b)|radeon.*\b(hd|r[2-5])\b/i,
  /** Dedicated or recent graphics → High. Anything unknown starts on Performance. */
  strongGpu: /\brtx\b|gtx 1[06]|radeon.*\brx\b|\barc\b|apple/i,
  /** At or below these the machine starts on Lite whatever its GPU says. */
  weakMemoryGb: 4,
  weakCores: 2,
  /** Connections on which nothing is prefetched and full-size textures are never streamed. */
  slowConnections: ['slow-2g', '2g', '3g'],
};

/** Recovery of a 3D scene that does not start (src/lib/recovery.js). */
export const BOOT_CONFIG = {
  attemptsKey: 'museum-boot-attempts',
  /** The loading page offers a lighter version / the 2D site after this long without progress… */
  stallSeconds: 14,
  /** …or this long in total. */
  slowSeconds: 50,
  /** Main-thread time per frame spent on uploads and shader set-up, so the loading page keeps moving. */
  sliceMs: 10,
  /** Longest wait for the graphics driver to finish compiling. */
  compileTimeoutMs: 45000,
  /** Longest wait for the graphics card to catch up between two steps. */
  gpuTimeoutMs: 6000,
};
