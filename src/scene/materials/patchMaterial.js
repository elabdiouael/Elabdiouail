/**
 * Chains a shader patch onto a live material (after whatever onBeforeCompile it
 * already has). `key` must identify the patch's GLSL. Returns an undo function.
 */
export function patchMaterial(mat, key, patch) {
  const prevCompile = mat.onBeforeCompile;
  const prevKey = mat.customProgramCacheKey;
  mat.onBeforeCompile = (shader, renderer) => {
    prevCompile?.call(mat, shader, renderer);
    patch(shader);
  };
  mat.customProgramCacheKey = () => `${prevKey.call(mat)}|${key}`;
  mat.needsUpdate = true;
  return () => {
    mat.onBeforeCompile = prevCompile;
    mat.customProgramCacheKey = prevKey;
    mat.needsUpdate = true;
  };
}
