import { formatLatestMessage, getAbsoluteFilePath, getMediaTypeFromExtension } from '@saigontechnology/firebase-chat-shared';
import { type IUserInfo, type LatestMessageProps, type MessageProps, type SendMessageProps, type MediaType } from '../interfaces';
export { formatLatestMessage, getAbsoluteFilePath, getMediaTypeFromExtension };
declare const formatdecryptedMessageData: (text: string, encryptionKey: string) => Promise<string>;
declare const formatMessageData: (message: MessageProps, userInfo: IUserInfo | undefined, regexPattern?: RegExp, encryptKey?: string, decryptMessageFunc?: (text: string) => Promise<string>) => Promise<MessageProps>;
declare const formatSendMessage: (userId: string, text: string, type?: MediaType, path?: string, extension?: string) => SendMessageProps;
declare const formatMessageText: (message: MessageProps | LatestMessageProps, regexPattern?: RegExp, encryptKey?: string, decryptMessageFunc?: (text: string) => Promise<string>) => Promise<MessageProps | LatestMessageProps>;
export { formatMessageData, formatdecryptedMessageData, formatMessageText, formatSendMessage, };
export type { LatestMessageProps };
