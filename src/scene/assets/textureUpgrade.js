import { fetchGlbImages } from '@/scene/assets/glbImages';

/**
 * The museum opens with small textures. Every one that has a full-size twin registers
 * here; on strong machines TextureUpgrader swaps the images one by one while the
 * visitor walks. Materials keep their texture objects, so no shader recompiles.
 */
const single = new Map(); // full image URL → Set of textures
const models = new Map(); // full .glb URL → Map(glTF texture index → Set of textures)

function add(map, key, texture) {
  if (!map.has(key)) map.set(key, new Set());
  map.get(key).add(texture);
}

export function trackUpgrade(url, texture) {
  add(single, url, texture);
  return () => single.get(url)?.delete(texture);
}

/** Registers every texture of a loaded glTF against its full-size file. */
export function trackModelUpgrade(url, gltf) {
  const byIndex = new Map();
  gltf.parser.associations.forEach((ref, object) => {
    if (object.isTexture && ref.textures !== undefined) add(byIndex, ref.textures, object);
  });
  models.set(url, byIndex);
  return () => models.delete(url);
}

async function readImage(src) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

/** Same texture object, new pixels. GPU storage has a fixed size, so it is released first. */
function swap(textures, image) {
  textures.forEach((t) => t.dispose());
  textures.forEach((t) => {
    t.image = image;
    t.needsUpdate = true;
  });
}

/** Swaps everything registered, calling `pause()` between two uploads until it returns false. */
export async function upgradeTextures(pause) {
  for (const [url, textures] of [...single]) {
    if (!(await pause())) return;
    if (textures.size) swap(textures, await readImage(url));
    single.delete(url);
  }
  for (const [url, byIndex] of [...models]) {
    if (!(await pause())) return;
    const blobs = await fetchGlbImages(url);
    for (const [index, textures] of byIndex) {
      if (!(await pause()) || !models.has(url)) return;
      const objectUrl = URL.createObjectURL(blobs[index]);
      swap(textures, await readImage(objectUrl).finally(() => URL.revokeObjectURL(objectUrl)));
    }
    models.delete(url);
  }
}
