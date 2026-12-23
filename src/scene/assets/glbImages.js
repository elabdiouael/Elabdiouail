/** Reads the images of a binary glTF without building the model: texture index → Blob. */
export async function fetchGlbImages(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  const buffer = await res.arrayBuffer();
  const jsonLength = new DataView(buffer).getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 20, jsonLength)));
  const binStart = 20 + jsonLength + 8;
  return (json.textures || []).map((texture) => {
    const image = json.images[texture.extensions?.EXT_texture_webp?.source ?? texture.source];
    const view = json.bufferViews[image.bufferView];
    return new Blob([new Uint8Array(buffer, binStart + (view.byteOffset || 0), view.byteLength)], { type: image.mimeType });
  });
}
