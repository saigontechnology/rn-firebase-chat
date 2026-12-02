/**
 * Metro build. Metro only records a dependency for a literal
 * `require('...')` call, so the package name must stay inline here.
 */
export function loadRNFirebaseStorage(): unknown {
  return require('@react-native-firebase/storage');
}
