"""
Draws the wall finishes of the museum in Blender (Cycles) and writes them as PBR sets, like the scanned ones:
  public/assets/textures/<name>/<name>_{diff,nor_gl,arm}_<res>.jpg
Usage: python scripts/blender/make_surfaces.py [names…] [--out=dir]   (python with bpy, or blender --background --python … --)
Afterwards run `npm run assets:boot`, and copy the printed mean albedo into src/config/assets.config.js.
"""
import os
import sys
import tempfile

import bpy
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from surfaces.finishes import FINISHES  # noqa: E402

TEXTURES = os.path.join(HERE, '..', '..', 'public', 'assets', 'textures')
SAMPLES = 3
#: Occlusion: how far a crevice reaches (px at 1024) and how dark it gets per mm of depth.
AO = [(3, 0.10), (10, 0.05)]


def stage(px):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = SAMPLES
    scene.cycles.use_denoising = False
    scene.cycles.max_bounces = 0
    scene.render.resolution_x = scene.render.resolution_y = px
    scene.view_settings.view_transform = 'Raw'
    scene.render.image_settings.file_format = 'OPEN_EXR'
    scene.render.image_settings.color_depth = '32'
    bpy.ops.mesh.primitive_plane_add(size=1)
    plane = bpy.context.object
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    cam.data.type, cam.data.ortho_scale, cam.location = 'ORTHO', 1.0, (0, 0, 1)
    scene.collection.objects.link(cam)
    scene.camera = cam
    return scene, plane


def shoot(scene, tile, socket, px):
    """The socket as a float picture, top row first."""
    tile.emit(socket)
    with tempfile.TemporaryDirectory() as tmp:
        scene.render.filepath = os.path.join(tmp, 'x.exr')
        bpy.ops.render.render(write_still=True)
        image = bpy.data.images.load(scene.render.filepath)
        data = np.empty(px * px * 4, np.float32)
        image.pixels.foreach_get(data)
        bpy.data.images.remove(image)
    return data.reshape(px, px, 4)[::-1, :, :3]


def soften(a, radius):
    """Gaussian blur that wraps around, so the tile keeps repeating."""
    f = np.fft.fftfreq(a.shape[0])
    g = np.exp(-2 * (np.pi * radius) ** 2 * (f[:, None] ** 2 + f[None, :] ** 2))
    return np.real(np.fft.ifft2(np.fft.fft2(a) * g))


def normal_map(height_mm, meters, relief):
    step = meters * 1000 / height_mm.shape[0]
    dx = (np.roll(height_mm, -1, 1) - np.roll(height_mm, 1, 1)) / (2 * step) * relief
    dy = (np.roll(height_mm, 1, 0) - np.roll(height_mm, -1, 0)) / (2 * step) * relief
    n = np.stack([-dx, -dy, np.ones_like(dx)], -1)
    return n / np.linalg.norm(n, axis=-1, keepdims=True) * 0.5 + 0.5


def to_srgb(c):
    c = np.clip(c, 0, 1)
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - 0.055)


def save(path, rgb, quality):
    px = rgb.shape[0]
    image = bpy.data.images.new('out', px, px)
    image.colorspace_settings.name = 'Non-Color'
    flat = np.ones((px, px, 4), np.float32)
    flat[..., :3] = np.clip(rgb, 0, 1)[::-1]
    image.pixels.foreach_set(flat.ravel())
    image.file_format = 'JPEG'
    image.filepath_raw = path
    image.save(quality=quality)
    bpy.data.images.remove(image)


def make(name, out):
    build, meters, px, relief = FINISHES[name]
    scene, plane = stage(px)
    tile, sockets = build()
    plane.data.materials.append(tile.mat)
    color = shoot(scene, tile, sockets['color'], px)
    height = soften(shoot(scene, tile, sockets['height'], px)[..., 0], 0.7)
    rough = shoot(scene, tile, sockets['rough'], px)[..., 0]
    ao = np.ones_like(height)
    for radius, dark in AO:
        ao -= np.clip(soften(height, radius * px / 1024) - height, 0, None) * dark
    folder = os.path.join(out, name)
    os.makedirs(folder, exist_ok=True)
    file = lambda kind: os.path.join(folder, f'{name}_{kind}_{px // 1024}k.jpg')  # noqa: E731
    save(file('diff'), to_srgb(color), 90)
    save(file('nor_gl'), normal_map(height, meters, relief), 92)
    save(file('arm'), np.stack([np.clip(ao, 0.2, 1), rough, np.zeros_like(rough)], -1), 88)
    mean = [round(float(x), 3) for x in np.clip(color, 0, 1).mean((0, 1))]
    print(f'[surfaces] {name}: {px} px, {meters} m, mean albedo {mean}', flush=True)


if __name__ == '__main__':
    args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
    target = next((a[6:] for a in args if a.startswith('--out=')), TEXTURES)
    for finish in [a for a in args if not a.startswith('--')] or FINISHES:
        make(finish, os.path.abspath(target))
