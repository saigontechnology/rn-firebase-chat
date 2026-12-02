/**
 * Non-Metro fallback (web bundlers, Node, tests).
 *
 * The `require` alias stops esbuild/Rollup/webpack from statically resolving
 * this RN-only package, which would break web builds. Metro does not use this
 * file: it picks `loadRNFirebaseStorage.native.ts`, where the literal
 * `require` call lets Metro add the package to the bundle.
 */
export function loadRNFirebaseStorage(): unknown {
  const dynamicRequire = require;
  return dynamicRequire('@react-native-firebase/storage');
}
