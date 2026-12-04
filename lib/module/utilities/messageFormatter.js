"use strict";

import { formatLatestMessage, getAbsoluteFilePath, getMediaTypeFromExtension, getTextMessage } from '@saigontechnology/firebase-chat-shared';
import { decryptedMessageData } from './aesCrypto';
import { MessageStatus, MessageTypes } from '../interfaces';
import { getCurrentTimestamp, getServerTimestamp } from './date';
export { formatLatestMessage, getAbsoluteFilePath, getMediaTypeFromExtension };
const formatdecryptedMessageData = async (text, encryptionKey) => {
  return decryptedMessageData(text, encryptionKey);
};

/**
 * Returns the effective decrypt function: the provided one, or the built-in AES
 * decrypt bound to encryptKey when no custom function is supplied.
 */
const resolveDecryptFunc = (encryptKey, decryptMessageFunc) => decryptMessageFunc ?? (encryptKey ? t => formatdecryptedMessageData(t, encryptKey) : undefined);
const convertTextMessage = async (text, regex, encryptKey, decryptMessageFunc) => {
  const decrypt = resolveDecryptFunc(encryptKey, decryptMessageFunc);
  const messageText = decrypt ? await decrypt(text) : text;
  return getTextMessage(regex, messageText);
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
    createdAt: message.createdAt && typeof message.createdAt.toMillis === 'function' ? message.createdAt.toMillis() : message.createdAt || getCurrentTimestamp(),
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
const formatSendMessage = (userId, text, type, path, extension) => ({
  readBy: {
    [userId]: true
  },
  status: MessageStatus.sent,
  senderId: userId,
  createdAt: getServerTimestamp(),
  text: text ?? '',
  type: type ?? MessageTypes.text,
  path: path ?? '',
  extension: extension ?? ''
});
const formatMessageText = async (message, regexPattern, encryptKey, decryptMessageFunc) => {
  return {
    ...message,
    text: await convertTextMessage(message.text, regexPattern, encryptKey, decryptMessageFunc)
  };
};
export { formatMessageData, formatdecryptedMessageData, formatMessageText, formatSendMessage };