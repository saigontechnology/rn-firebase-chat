import type { CollectionReference } from '@react-native-firebase/firestore';
import type { BaseEntity } from './base';
import type { ConversationProps } from './conversation';
export type { UserStatus } from '@saigontechnology/firebase-chat-shared';
export interface UserProfileProps extends BaseEntity {
    created?: number | object;
    name: string;
    status: 'online' | 'offline';
    updated?: number | object;
    conversations?: CollectionReference<ConversationProps>;
}
