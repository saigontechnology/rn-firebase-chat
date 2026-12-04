"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.generateKey = exports.generateEncryptionKey = exports.encryptData = exports.decryptedMessageData = exports.decryptData = exports.createIV = void 0;
var _reactNativeAesCrypto = _interopRequireDefault(require("react-native-aes-crypto"));
var _rnProvider = require("@saigontechnology/firebase-chat-shared/rnProvider");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const provider = new _rnProvider.RNAesCryptoProvider(_reactNativeAesCrypto.default);
const createIV = length => provider.createIV(length);
exports.createIV = createIV;
const encryptData = (text, key) => provider.encryptData(text, key);
exports.encryptData = encryptData;
const decryptData = (cipher, key) => provider.decryptData(cipher, key);
exports.decryptData = decryptData;
const decryptedMessageData = (text, key) => provider.decryptedMessageData(text, key);
exports.decryptedMessageData = decryptedMessageData;
const generateEncryptionKey = (password, options) => provider.generateEncryptionKey(password, options);

/** Low-level PBKDF2 key derivation — use generateEncryptionKey instead. */
exports.generateEncryptionKey = generateEncryptionKey;
const generateKey = (password, salt, cost, length) => _reactNativeAesCrypto.default.pbkdf2(password, salt, cost, length, 'sha256');
exports.generateKey = generateKey;