"""OpenImageDenoise for baked lightmaps, guided by their albedo and normal passes.

Calls the OIDN library that ships inside Blender directly: the compositor's denoise
node needs a GPU context, which headless machines and the `bpy` module do not have.
"""
import ctypes
import glob
import os

import bpy
import numpy as np

from bake_io import log, pixels

FLOAT3 = 3
CPU_DEVICE = 1


def _load_oidn():
    """The bundled library, with the few entry points used here declared."""
    # '<blender>/5.x' (app) or 'site-packages/bpy/5.x' (module): the libraries sit beside it.
    roots = [os.path.dirname(bpy.utils.resource_path('LOCAL')), os.path.dirname(bpy.app.binary_path or '')]
    patterns = ('lib/libOpenImageDenoise.so*', 'lib/libOpenImageDenoise.*dylib', '../Resources/lib/libOpenImageDenoise*.dylib',
                'blender.shared/OpenImageDenoise.dll', 'lib/OpenImageDenoise.dll', '*/OpenImageDenoise.dll')
    found = [f for r in roots if r for p in patterns for f in sorted(glob.glob(os.path.join(r, p)))]
    if not found:
        raise OSError('library not found next to Blender')
    lib = ctypes.CDLL(found[0])
    ptr, size, text = ctypes.c_void_p, ctypes.c_size_t, ctypes.c_char_p
    for name, args, result in (
        ('oidnNewDevice', [ctypes.c_int], ptr),
        ('oidnCommitDevice', [ptr], None),
        ('oidnNewFilter', [ptr, text], ptr),
        ('oidnNewBuffer', [ptr, size], ptr),
        ('oidnGetBufferData', [ptr], ptr),
        ('oidnSetFilterImage', [ptr, text, ptr, ctypes.c_int, size, size, size, size, size], None),
        ('oidnSetFilterBool', [ptr, text, ctypes.c_bool], None),
        ('oidnCommitFilter', [ptr], None),
        ('oidnExecuteFilter', [ptr], None),
        ('oidnGetDeviceError', [ptr, ctypes.POINTER(text)], ctypes.c_int),
        ('oidnReleaseBuffer', [ptr], None),
        ('oidnReleaseFilter', [ptr], None),
        ('oidnReleaseDevice', [ptr], None),
    ):
        fn = getattr(lib, name)
        fn.argtypes, fn.restype = args, result
    return lib


def _oidn(color, albedo, normal):
    lib = _load_oidn()
    h, w = color.shape[:2]
    device = lib.oidnNewDevice(CPU_DEVICE)
    lib.oidnCommitDevice(device)
    flt = lib.oidnNewFilter(device, b'RT')
    buffers = []

    def image(name, data):
        buf = lib.oidnNewBuffer(device, h * w * 12)
        view = np.ctypeslib.as_array(ctypes.cast(lib.oidnGetBufferData(buf), ctypes.POINTER(ctypes.c_float)), (h, w, 3))
        view[...] = data
        lib.oidnSetFilterImage(flt, name, buf, FLOAT3, w, h, 0, 0, 0)
        buffers.append(buf)
        return view

    try:
        image(b'color', color[..., :3])
        image(b'albedo', np.clip(albedo[..., :3], 0, 1))
        image(b'normal', normal[..., :3] * 2 - 1)  # baked normals are stored 0..1
        output = image(b'output', 0)
        lib.oidnSetFilterBool(flt, b'hdr', True)
        lib.oidnCommitFilter(flt)
        lib.oidnExecuteFilter(flt)
        message = ctypes.c_char_p()
        if lib.oidnGetDeviceError(device, ctypes.byref(message)):
            raise RuntimeError((message.value or b'unknown error').decode())
        out = color.copy()
        out[..., :3] = output
        return out
    finally:
        for buf in buffers:
            lib.oidnReleaseBuffer(buf)
        lib.oidnReleaseFilter(flt)
        lib.oidnReleaseDevice(device)


def _joint_bilateral(light, albedo, normal, radius=3, sigma_s=2.0, sigma_n=0.12, sigma_a=0.1, sigma_l=0.35):
    """Edge-aware fallback in plain numpy when no compositor denoiser is available."""
    h, w, _ = light.shape
    rgb = light[..., :3]
    lum = rgb.mean(axis=2)
    pad = lambda a: np.pad(a, ((radius, radius), (radius, radius)) + ((0, 0),) * (a.ndim - 2), mode='edge')
    p_rgb, p_lum, p_alb, p_nor = pad(rgb), pad(lum), pad(albedo[..., :3]), pad(normal[..., :3])
    acc = np.zeros_like(rgb)
    wsum = np.zeros((h, w), dtype=np.float32)
    for dy in range(-radius, radius + 1):
        for dx in range(-radius, radius + 1):
            sl = (slice(radius + dy, radius + dy + h), slice(radius + dx, radius + dx + w))
            wgt = np.exp(-(dx * dx + dy * dy) / (2 * sigma_s * sigma_s))
            wgt = wgt * np.exp(-((p_nor[sl] - normal[..., :3]) ** 2).sum(axis=2) / (sigma_n * sigma_n))
            wgt = wgt * np.exp(-((p_alb[sl] - albedo[..., :3]) ** 2).sum(axis=2) / (sigma_a * sigma_a))
            rel = (p_lum[sl] - lum) / (sigma_l * lum + 0.02)
            wgt = (wgt * np.exp(-rel * rel)).astype(np.float32)
            acc += p_rgb[sl] * wgt[..., None]
            wsum += wgt
    out = light.copy()
    out[..., :3] = acc / np.maximum(wsum, 1e-6)[..., None]
    return out


def denoise(image, albedo, normal):
    """(HDR array, method): OIDN when Blender's library loads, else the guided filter."""
    layers = [pixels(i) for i in (image, albedo, normal)]
    try:
        return _oidn(*layers), 'OIDN'
    except (OSError, AttributeError, RuntimeError) as exc:
        log(f'  OIDN unavailable ({exc}), using the guided filter')
    return _joint_bilateral(*layers), 'guided filter'
