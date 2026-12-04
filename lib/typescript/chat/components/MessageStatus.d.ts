import React from 'react';
import { StyleProp, ViewStyle, TextStyle } from 'react-native';
interface MessageStatusProps {
    userUnreadMessage: boolean;
    customContainerStyle?: StyleProp<ViewStyle>;
    customTextStyle?: StyleProp<TextStyle>;
    unReadSentMessage?: string;
    unReadSeenMessage?: string;
    customMessageStatus?: (hasUnread: boolean) => React.JSX.Element;
}
declare const MessageStatus: React.FC<MessageStatusProps>;
export default MessageStatus;
