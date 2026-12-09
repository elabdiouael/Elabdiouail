/**
 * `onUpdate` handler for static meshes rendered with `matrixAutoUpdate={false}`:
 * bakes position/rotation/scale props into the local matrix once.
 */
export const freezeMatrix = (object) => object.updateMatrix();
