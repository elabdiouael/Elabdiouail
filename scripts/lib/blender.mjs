/** Finds a Blender, or a Python that has the `bpy` module (pip install bpy). */
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';

function onPath(cmd) {
  const probe = spawnSync(process.platform === 'win32' ? 'where' : 'which', [cmd], { encoding: 'utf8' });
  return probe.status === 0 ? probe.stdout.split(/\r?\n/)[0].trim() : null;
}

function findBlender() {
  if (process.env.BLENDER_PATH && existsSync(process.env.BLENDER_PATH)) return process.env.BLENDER_PATH;
  const found = onPath('blender');
  if (found) return found;
  const mac = '/Applications/Blender.app/Contents/MacOS/Blender';
  if (existsSync(mac)) return mac;
  const winRoot = 'C:\\Program Files\\Blender Foundation';
  if (process.platform === 'win32' && existsSync(winRoot)) {
    const versions = readdirSync(winRoot).filter((d) => /^Blender/i.test(d)).sort().reverse();
    for (const v of versions) {
      const exe = path.join(winRoot, v, 'blender.exe');
      if (existsSync(exe)) return exe;
    }
  }
  return null;
}

/** Python with the `bpy` module (pip install bpy): BPY_PYTHON, else python3 on the PATH. */
function findBpy() {
  const python = process.env.BPY_PYTHON || onPath('python3') || onPath('python');
  const probe = python && spawnSync(python, ['-c', 'import importlib.util as u; raise SystemExit(0 if u.find_spec("bpy") else 1)']);
  return probe?.status === 0 ? python : null;
}

/** { blender, bpy }: the first one that works, BPY_PYTHON before BLENDER_PATH, both null without any. */
export function findBaker() {
  const chosen = process.env.BPY_PYTHON ? findBpy() : null;
  const blender = chosen ? null : findBlender();
  return { blender, bpy: chosen || (blender ? null : findBpy()) };
}

/** Command and arguments that run a script of scripts/blender in either of them. */
export function blenderCommand({ blender, bpy }, script, args = []) {
  // --python-exit-code: a Python error fails the command instead of exiting 0.
  if (blender) return [blender, ['--background', '--factory-startup', '--python-exit-code', '1', '--python', script, '--', ...args]];
  return [bpy, [script, '--', ...args]];
}
