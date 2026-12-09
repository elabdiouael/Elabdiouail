import * as nodeModule from 'node:module';
import { load, resolve } from './alias-loader.mjs';

// Node >= 22.15 / 23.5: in-thread synchronous hooks (module.register() is deprecated there).
if (typeof nodeModule.registerHooks === 'function') {
  nodeModule.registerHooks({ resolve, load });
} else {
  nodeModule.register('./alias-loader.mjs', import.meta.url);
}
