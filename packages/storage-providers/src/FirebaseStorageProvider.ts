import type {
  StorageProvider,
  UploadResult,
  StorageFile,
} from '@saigontechnology/firebase-chat-shared';
import type * as RNFirebaseStorage from '@react-native-firebase/storage';

type StorageModule = typeof RNFirebaseStorage;

/**
 * Firebase Storage implementation of StorageProvider.
 * Requires @react-native-firebase/storage to be installed as a peer dependency.
 *
 * Usage:
 * ```ts
 * import { FirebaseStorageProvider } from '@saigontechnology/chat-storage-providers';
 *
 * <ChatProvider storageProvider={new FirebaseStorageProvider()}>
 * ```
 */
export class FirebaseStorageProvider implements StorageProvider {
  private storage: StorageModule;

  constructor() {
    try {
      // Indirection prevents bundlers (esbuild/Rollup) from statically resolving
      // this RN-only package, which would break web builds.

      const dynamicRequire = require;
      const storageModule = dynamicRequire('@react-native-firebase/storage');
      this.storage = storageModule as StorageModule;
    } catch {
      throw new Error(
        'FirebaseStorageProvider requires @react-native-firebase/storage. ' +
          'Install it with: yarn add @react-native-firebase/storage'
      );
    }
  }

  async uploadFile(
    localPath: string,
    remotePath: string
  ): Promise<UploadResult> {
    const { getStorage, ref, putFile, getDownloadURL } = this.storage;
    const storageRef = ref(getStorage(), remotePath);
    await putFile(storageRef, localPath);
    const downloadUrl = await getDownloadURL(storageRef);
    return { downloadUrl, fullPath: remotePath };
  }

  async getDownloadUrl(remotePath: string): Promise<string> {
    const { getStorage, ref, getDownloadURL } = this.storage;
    return getDownloadURL(ref(getStorage(), remotePath));
  }

  async listFiles(directoryPath: string): Promise<StorageFile[]> {
    const { getStorage, ref, listAll, getDownloadURL } = this.storage;
    const result = await listAll(ref(getStorage(), directoryPath));
    const files: StorageFile[] = await Promise.all(
      result.items.map(async (fileRef) => ({
        name: fileRef.name,
        downloadUrl: await getDownloadURL(fileRef),
      }))
    );
    return files;
  }
}
