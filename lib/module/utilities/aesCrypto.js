"use strict";

import Aes from 'react-native-aes-crypto';
import { RNAesCryptoProvider } from '@saigontechnology/firebase-chat-shared/rnProvider';
const provider = new RNAesCryptoProvider(Aes);
export const createIV = length => provider.createIV(length);
export const encryptData = (text, key) => provider.encryptData(text, key);
export const decryptData = (cipher, key) => provider.decryptData(cipher, key);
export const decryptedMessageData = (text, key) => provider.decryptedMessageData(text, key);
export const generateEncryptionKey = (password, options) => provider.generateEncryptionKey(password, options);

/** Low-level PBKDF2 key derivation — use generateEncryptionKey instead. */
export const generateKey = (password, salt, cost, length) => Aes.pbkdf2(password, salt, cost, length, 'sha256');