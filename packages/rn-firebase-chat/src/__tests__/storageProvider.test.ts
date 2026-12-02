import * as storage from '@react-native-firebase/storage';
import { FirebaseStorageProvider } from '@saigontechnology/chat-storage-providers';

const mocked = storage as unknown as {
  getStorage: jest.Mock;
  ref: jest.Mock;
  putFile: jest.Mock;
  getDownloadURL: jest.Mock;
  listAll: jest.Mock;
};

const STORAGE = { app: 'default' };
const ROOT = { fullPath: '' };

describe('FirebaseStorageProvider', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mocked.getStorage.mockReturnValue(STORAGE);
    // Mirrors RNFB 27: ref(storage) → root, ref(parentRef, path) → child.
    mocked.ref.mockImplementation((parent: unknown, path?: string) => {
      if (parent === STORAGE && path === undefined) return ROOT;
      if (parent === ROOT && typeof path === 'string') {
        return { fullPath: path, name: path.split('/').pop() };
      }
      throw new Error(`unexpected ref(${JSON.stringify(parent)}, ${path})`);
    });
    mocked.getDownloadURL.mockImplementation((r: { fullPath: string }) =>
      Promise.resolve(`https://cdn.test/${r.fullPath}`)
    );
  });

  it('loads @react-native-firebase/storage by default', () => {
    expect(() => new FirebaseStorageProvider()).not.toThrow();
  });

  it('uploads through the modular API and returns the download URL', async () => {
    const provider = new FirebaseStorageProvider();
    const result = await provider.uploadFile(
      'file:///tmp/a.jpg',
      'chat/c1/a.jpg'
    );

    expect(mocked.putFile).toHaveBeenCalledWith(
      expect.objectContaining({ fullPath: 'chat/c1/a.jpg' }),
      'file:///tmp/a.jpg'
    );
    expect(result).toEqual({
      downloadUrl: 'https://cdn.test/chat/c1/a.jpg',
      fullPath: 'chat/c1/a.jpg',
    });
  });

  it('resolves paths from the root reference, so a stray % is kept as a path', async () => {
    const provider = new FirebaseStorageProvider();
    const url = await provider.getDownloadUrl('chat/report 50%.pdf');

    expect(mocked.ref).toHaveBeenCalledWith(ROOT, 'chat/report 50%.pdf');
    expect(mocked.ref).not.toHaveBeenCalledWith(STORAGE, expect.any(String));
    expect(url).toBe('https://cdn.test/chat/report 50%.pdf');
  });

  it('lists files with their download URLs', async () => {
    mocked.listAll.mockResolvedValueOnce({
      items: [
        { fullPath: 'chat/c1/a.jpg', name: 'a.jpg' },
        { fullPath: 'chat/c1/b.mp4', name: 'b.mp4' },
      ],
    });
    const provider = new FirebaseStorageProvider();
    const files = await provider.listFiles('chat/c1');

    expect(mocked.listAll).toHaveBeenCalledWith(
      expect.objectContaining({ fullPath: 'chat/c1' })
    );
    expect(files).toEqual([
      { name: 'a.jpg', downloadUrl: 'https://cdn.test/chat/c1/a.jpg' },
      { name: 'b.mp4', downloadUrl: 'https://cdn.test/chat/c1/b.mp4' },
    ]);
  });

  it('accepts an injected storage module', async () => {
    const injected = {
      ...mocked,
      getDownloadURL: jest.fn(() => Promise.resolve('injected')),
    };
    const provider = new FirebaseStorageProvider(
      injected as unknown as ConstructorParameters<
        typeof FirebaseStorageProvider
      >[0]
    );
    await expect(provider.getDownloadUrl('x')).resolves.toBe('injected');
  });
});
