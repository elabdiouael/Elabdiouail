/**
 * How the museum reads the machine it runs on, before downloading anything 3D.
 * The result only picks the starting preset and how hard it starts out (`power`): the
 * Esc menu always wins, and AutoQuality corrects a wrong guess within seconds.
 */
export const DEVICE_CONFIG = {
  /** GPU names drawn by the CPU: 3D works, but every pixel counts → Lite. */
  softwareGpu: /swiftshader|llvmpipe|softpipe|software|microsoft basic/i,
  /** Graphics from before about 2014 → Lite. */
  ancientGpu: /\bgma\b|intel.*(?<!u)hd graphics(?! p?[56]\d{2}\b)|geforce (8|9)\d{2,3}|geforce g?t?s? ?[1-4]\d{2}m?\b|radeon hd [2-6]\d{3}/i,
  /** Integrated graphics and small cards → High, drawn small at first. */
  weakGpu: /intel.*(\bhd graphics|uhd|iris(?!.*xe))|videocore|geforce (gt|g)\s?\d{2,4}m?\b|geforce mx|quadro (nvs|k\d{3}\b)|radeon.*\b(hd|r[2-5])\b/i,
  /** Dedicated or recent graphics → High at full resolution. */
  strongGpu: /\brtx\b|gtx 1[06]|radeon.*\brx\b|\barc\b|apple/i,
  /** Below these the machine starts on Lite whatever its GPU says. */
  minMemoryGb: 4,
  minCores: 4,
  /** Phones that run Ultra: an Apple GPU behind a screen like the iPhone 12's or larger (points, pixel ratio). */
  ultraPhone: { gpu: /apple/i, shortSide: 390, pixelRatio: 3 },
  /** Phones and tablets that run High. Every other one starts on Lite. */
  strongTouchGpu: /apple|adreno.*\b(6[5-9]\d|[78]\d\d)\b|mali-g(7[7-9]|[6-9]\d\d)|immortalis|xclipse/i,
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
