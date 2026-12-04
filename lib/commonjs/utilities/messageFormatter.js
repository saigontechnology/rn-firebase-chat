"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
Object.defineProperty(exports, "formatLatestMessage", {
  enumerable: true,
  get: function () {
    return _firebaseChatShared.formatLatestMessage;
  }
});
exports.formatdecryptedMessageData = exports.formatSendMessage = exports.formatMessageText = exports.formatMessageData = void 0;
Object.defineProperty(exports, "getAbsoluteFilePath", {
  enumerable: true,
  get: function () {
    return _firebaseChatShared.getAbsoluteFilePath;
  }
});
Object.defineProperty(exports, "getMediaTypeFromExtension", {
  enumerable: true,
  get: function () {
    return _firebaseChatShared.getMediaTypeFromExtension;
  }
});
var _firebaseChatShared = require("@saigontechnology/firebase-chat-shared");
var _aesCrypto = require("./aesCrypto");
var _interfaces = require("../interfaces");
var _date = require("./date");
const formatdecryptedMessageData = async (text, encryptionKey) => {
  return (0, _aesCrypto.decryptedMessageData)(text, encryptionKey);
};

/**
 * Returns the effective decrypt function: the provided one, or the built-in AES
 * decrypt bound to encryptKey when no custom function is supplied.
 */
exports.formatdecryptedMessageData = formatdecryptedMessageData;
const resolveDecryptFunc = (encryptKey, decryptMessageFunc) => decryptMessageFunc ?? (encryptKey ? t => formatdecryptedMessageData(t, encryptKey) : undefined);
const convertTextMessage = async (text, regex, encryptKey, decryptMessageFunc) => {
  const decrypt = resolveDecryptFunc(encryptKey, decryptMessageFunc);
  const messageText = decrypt ? await decrypt(text) : text;
  return (0, _firebaseChatShared.getTextMessage)(regex, messageText);
};

/**
 * Transforms a raw Firestore MessageProps into the shape expected by GiftedChat.
 * Adds `_id`, normalized `createdAt` (ms number), and `user`.
 */
const formatMessageData = async (message, userInfo, regexPattern, encryptKey, decryptMessageFunc) => {
  const formattedReply = message.replyMessage ? {
    _id: message.replyMessage.id,
    messageId: message.replyMessage.id,
    text: await convertTextMessage(message.replyMessage.text, regexPattern, encryptKey, decryptMessageFunc),
    user: {
      _id: message.replyMessage.userId,
      name: message.replyMessage.userName
    }
  } : undefined;
  return {
    ...message,
    text: await convertTextMessage(message.text, regexPattern, encryptKey, decryptMessageFunc),
    _id: message.id || message._id,
    createdAt: message.createdAt && typeof message.createdAt.toMillis === 'function' ? message.createdAt.toMillis() : message.createdAt || (0, _date.getCurrentTimestamp)(),
    user: {
      _id: userInfo?.id ?? '',
      name: userInfo?.name,
      avatar: userInfo?.avatar
    },
    replyMessage: formattedReply
  };
};

/**
 * Builds a SendMessageProps payload with a Firestore server timestamp for `createdAt`.
 */
exports.formatMessageData = formatMessageData;
const formatSendMessage = (userId, text, type, path, extension) => ({
  readBy: {
    [userId]: true
  },
  status: _interfaces.MessageStatus.sent,
  senderId: userId,
  createdAt: (0, _date.getServerTimestamp)(),
  text: text ?? '',
  type: type ?? _interfaces.MessageTypes.text,
  path: path ?? '',
  extension: extension ?? ''
});
exports.formatSendMessage = formatSendMessage;
const formatMessageText = async (message, regexPattern, encryptKey, decryptMessageFunc) => {
  return {
    ...message,
    text: await convertTextMessage(message.text, regexPattern, encryptKey, decryptMessageFunc)
  };
};
exports.formatMessageText = formatMessageText;