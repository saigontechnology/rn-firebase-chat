import type { CollectionReference, DocumentReference } from '@react-native-firebase/firestore';
import type { BaseEntity } from './base';
import type { LatestMessageProps, MessageProps } from './message';
export { MessageTypes, MessageStatus, type CustomConversationInfo, type MediaFile, } from '@saigontechnology/firebase-chat-shared';
export interface MemberProps {
    [userId: string]: DocumentReference;
}
export interface ConversationProps extends BaseEntity {
    latestMessage?: LatestMessageProps;
    updatedAt: number | object;
    members: string[];
    name?: string;
    names?: Record<string, string>;
    image?: string;
    typing?: Record<string, number>;
    unRead?: Record<string, number | string>;
}
export interface ConversationData {
    unRead?: Record<string, number | string>;
    typing?: Record<string, number>;
    messages?: CollectionReference<MessageProps>;
}
