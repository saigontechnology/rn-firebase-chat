import type { EncryptionOptions } from '../interfaces';
export declare const createIV: (length?: number) => string;
export declare const encryptData: (text: string, key: string) => Promise<string>;
export declare const decryptData: (cipher: string, key: string) => Promise<string>;
export declare const decryptedMessageData: (text: string, key: string) => Promise<string>;
export declare const generateEncryptionKey: (password: string, options: EncryptionOptions) => Promise<string>;
export declare const generateKey: (password: string, salt: string, cost: number, length: number) => Promise<string>;
