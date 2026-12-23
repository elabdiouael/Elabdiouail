/** Re-encodes the images embedded in a GLB; geometry (Draco) and materials are copied untouched. */
import sharp from 'sharp';

const pad = (buf, byte) => Buffer.concat([buf, Buffer.alloc((4 - (buf.length % 4)) % 4, byte)]);

function chunk(type, data) {
  const head = Buffer.alloc(8);
  head.writeUInt32LE(data.length, 0);
  head.write(type, 4, 'latin1');
  return Buffer.concat([head, data]);
}

/** `encode(sharpImage, isColor)` returns the new WebP buffer of one image. */
export async function recodeGlbImages(glb, encode) {
  const jsonLength = glb.readUInt32LE(12);
  const json = JSON.parse(glb.subarray(20, 20 + jsonLength).toString('utf8'));
  const bin = glb.subarray(20 + jsonLength + 8);
  const sourceOf = (ref) => ref && (json.textures[ref.index].extensions?.EXT_texture_webp?.source ?? json.textures[ref.index].source);
  const colors = new Set((json.materials || []).flatMap((m) => [sourceOf(m.pbrMetallicRoughness?.baseColorTexture), sourceOf(m.emissiveTexture)]));
  const imageOf = new Map((json.images || []).map((image, i) => [image.bufferView, i]));

  const parts = [];
  let offset = 0;
  for (const [i, view] of json.bufferViews.entries()) {
    let data = bin.subarray(view.byteOffset || 0, (view.byteOffset || 0) + view.byteLength);
    if (imageOf.has(i)) {
      data = await encode(sharp(data), colors.has(imageOf.get(i)));
      json.images[imageOf.get(i)].mimeType = 'image/webp';
    }
    view.byteOffset = offset;
    view.byteLength = data.length;
    parts.push(pad(data, 0));
    offset += parts[parts.length - 1].length;
  }
  json.buffers[0].byteLength = offset;
  const body = Buffer.concat([chunk('JSON', pad(Buffer.from(JSON.stringify(json)), 0x20)), chunk('BIN\0', Buffer.concat(parts))]);
  const head = Buffer.alloc(12);
  head.write('glTF', 0, 'latin1');
  head.writeUInt32LE(2, 4);
  head.writeUInt32LE(12 + body.length, 8);
  return Buffer.concat([head, body]);
}
