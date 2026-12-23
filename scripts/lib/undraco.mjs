/**
 * Draco-compressed GLB → plain GLB, so the baker also runs on `pip install bpy`,
 * which ships without Blender's Draco library.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const EXT = 'KHR_draco_mesh_compression';
const COMPONENTS = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
const FLOAT = 5126;
const UINT32 = 5125;
let decoderModule = null;

async function loadDecoder() {
  if (!decoderModule) {
    const require = createRequire(import.meta.url);
    const factory = require('../../public/draco/draco_decoder.js');
    decoderModule = await factory();
  }
  return decoderModule;
}

function parseGlb(file) {
  const buf = readFileSync(file);
  const jsonLength = buf.readUInt32LE(12);
  const json = JSON.parse(buf.subarray(20, 20 + jsonLength).toString('utf8'));
  return { json, bin: buf.subarray(20 + jsonLength + 8) };
}

/** One compressed primitive → { index: Uint32Array, attributes: { NAME: Float32Array } }. */
function decodePrimitive(draco, bytes, attributeIds, gltf, prim) {
  const buffer = new draco.DecoderBuffer();
  buffer.Init(new Int8Array(bytes), bytes.byteLength);
  const decoder = new draco.Decoder();
  const mesh = new draco.Mesh();
  const status = decoder.DecodeBufferToMesh(buffer, mesh);
  if (!status.ok()) throw new Error(status.error_msg());
  const index = new Uint32Array(mesh.num_faces() * 3);
  const face = new draco.DracoInt32Array();
  for (let f = 0; f < mesh.num_faces(); f += 1) {
    decoder.GetFaceFromMesh(mesh, f, face);
    for (let k = 0; k < 3; k += 1) index[f * 3 + k] = face.GetValue(k);
  }
  const attributes = {};
  Object.entries(attributeIds).forEach(([name, id]) => {
    const size = COMPONENTS[gltf.accessors[prim.attributes[name]].type];
    const values = new draco.DracoFloat32Array();
    decoder.GetAttributeFloatForAllPoints(mesh, decoder.GetAttributeByUniqueId(mesh, id), values);
    const out = new Float32Array(mesh.num_points() * size);
    for (let i = 0; i < out.length; i += 1) out[i] = values.GetValue(i);
    attributes[name] = out;
    draco.destroy(values);
  });
  [face, mesh, decoder, buffer].forEach((o) => draco.destroy(o));
  return { index, attributes };
}

/** Buffer of `file` without mesh compression (returned untouched when it has none). */
export async function decompressGlb(file) {
  const { json, bin } = parseGlb(file);
  if (!json.extensionsUsed?.includes(EXT)) return readFileSync(file);
  const draco = await loadDecoder();
  const chunks = [];
  let offset = 0;
  const push = (bytes) => {
    const pad = (4 - (bytes.byteLength % 4)) % 4;
    chunks.push(Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength), Buffer.alloc(pad));
    const at = offset;
    offset += bytes.byteLength + pad;
    return { byteOffset: at, byteLength: bytes.byteLength };
  };
  // Existing views (textures, plain accessors) are copied over unchanged.
  const views = json.bufferViews.map((v) => ({ ...v, buffer: 0, ...push(bin.subarray(v.byteOffset ?? 0, (v.byteOffset ?? 0) + v.byteLength)) }));
  const store = (accessorIndex, data, componentType) => {
    views.push({ buffer: 0, ...push(data) });
    const accessor = json.accessors[accessorIndex];
    const count = data.length / COMPONENTS[accessor.type];
    Object.assign(accessor, { bufferView: views.length - 1, byteOffset: 0, componentType, count });
    delete accessor.normalized;
  };
  json.meshes.forEach((mesh) => mesh.primitives.forEach((prim) => {
    const ext = prim.extensions?.[EXT];
    if (!ext) return;
    const view = json.bufferViews[ext.bufferView];
    const start = view.byteOffset ?? 0;
    const decoded = decodePrimitive(draco, bin.subarray(start, start + view.byteLength), ext.attributes, json, prim);
    store(prim.indices, decoded.index, UINT32);
    Object.entries(decoded.attributes).forEach(([name, data]) => store(prim.attributes[name], data, FLOAT));
    delete prim.extensions[EXT];
  }));
  json.bufferViews = views;
  json.buffers = [{ byteLength: offset }];
  ['extensionsUsed', 'extensionsRequired'].forEach((k) => {
    if (json[k]) json[k] = json[k].filter((e) => e !== EXT);
  });
  return packGlb(json, Buffer.concat(chunks));
}

function packGlb(json, bin) {
  const text = Buffer.from(JSON.stringify(json));
  const jsonChunk = Buffer.concat([text, Buffer.alloc((4 - (text.length % 4)) % 4, 0x20)]);
  const header = Buffer.alloc(20);
  header.write('glTF', 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(28 + jsonChunk.length + bin.length, 8);
  header.writeUInt32LE(jsonChunk.length, 12);
  header.write('JSON', 16);
  const binHeader = Buffer.alloc(8);
  binHeader.writeUInt32LE(bin.length, 0);
  binHeader.write('BIN\0', 4, 'latin1');
  return Buffer.concat([header, jsonChunk, binHeader, bin]);
}
