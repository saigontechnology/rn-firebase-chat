import type {
  StorageProvider,
  UploadResult,
  StorageFile,
} from '@saigontechnology/firebase-chat-shared';
import type * as RNFirebaseStorage from '@react-native-firebase/storage';
import { loadRNFirebaseStorage } from './loadRNFirebaseStorage';

export type RNFirebaseStorageModule = typeof RNFirebaseStorage;

/**
 * Firebase Storage implementation of StorageProvider.
 * Requires @react-native-firebase/storage (27+) to be installed as a peer dependency.
 *
 * Usage:
 * ```ts
 * import { FirebaseStorageProvider } from '@saigontechnology/chat-storage-providers';
 *
 * <ChatProvider storageProvider={new FirebaseStorageProvider()}>
 * ```
 *
 * The storage module can also be passed in explicitly:
 * ```ts
 * import * as storage from '@react-native-firebase/storage';
 * new FirebaseStorageProvider(storage);
 * ```
 */
export class FirebaseStorageProvider implements StorageProvider {
  private storage: RNFirebaseStorageModule;

  constructor(storageModule?: RNFirebaseStorageModule) {
    if (storageModule) {
      this.storage = storageModule;
      return;
    }
    try {
      this.storage = loadRNFirebaseStorage() as RNFirebaseStorageModule;
    } catch {
      throw new Error(
        'FirebaseStorageProvider requires @react-native-firebase/storage. ' +
          'Install it with: yarn add @react-native-firebase/storage'
      );
    }
  }

  /**
   * Resolves `path` as a child of the bucket root. Going through the root
   * reference (`ref(parentRef, path)` → `child()`) skips the modular `ref()`
   * URL check, which runs `decodeURIComponent` on the path and throws on a
   * stray `%` or redirects `scheme://` paths to `refFromURL`.
   */
  private refFor(path: string) {
    const { getStorage, ref } = this.storage;
    return ref(ref(getStorage()), path);
  }

  async uploadFile(
    localPath: string,
    remotePath: string
  ): Promise<UploadResult> {
    const { putFile, getDownloadURL } = this.storage;
    const storageRef = this.refFor(remotePath);
    await putFile(storageRef, localPath);
    const downloadUrl = await getDownloadURL(storageRef);
    return { downloadUrl, fullPath: remotePath };
  }

  async getDownloadUrl(remotePath: string): Promise<string> {
    return this.storage.getDownloadURL(this.refFor(remotePath));
  }

  async listFiles(directoryPath: string): Promise<StorageFile[]> {
    const { listAll, getDownloadURL } = this.storage;
    const result = await listAll(this.refFor(directoryPath));
    const files: StorageFile[] = await Promise.all(
      result.items.map(async (fileRef) => ({
        name: fileRef.name,
        downloadUrl: await getDownloadURL(fileRef),
      }))
    );
    return files;
  }
}
