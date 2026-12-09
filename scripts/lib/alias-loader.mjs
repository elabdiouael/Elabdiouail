/**
 * Node ESM loader hooks so scripts can import the app's pure modules directly:
 * `@/x` → <repo>/src/x(.js), extensionless relative imports get `.js`, and
 * src/*.js files load as ES modules (the package has no "type": "module").
 */
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../src');

function withExtension(file) {
  if (existsSync(file) && path.extname(file)) return file;
  if (existsSync(`${file}.js`)) return `${file}.js`;
  if (existsSync(path.join(file, 'index.js'))) return path.join(file, 'index.js');
  return file;
}

export async function resolve(specifier, context, next) {
  if (specifier.startsWith('@/')) {
    return { url: pathToFileURL(withExtension(path.join(SRC, specifier.slice(2)))).href, shortCircuit: true };
  }
  if ((specifier.startsWith('./') || specifier.startsWith('../')) && context.parentURL?.startsWith('file:')) {
    const parent = path.dirname(fileURLToPath(context.parentURL));
    if (parent.startsWith(SRC)) {
      return { url: pathToFileURL(withExtension(path.resolve(parent, specifier))).href, shortCircuit: true };
    }
  }
  return next(specifier, context);
}

export async function load(url, context, next) {
  if (url.startsWith('file:') && fileURLToPath(url).startsWith(SRC) && url.endsWith('.js')) {
    return next(url, { ...context, format: 'module' });
  }
  return next(url, context);
}
