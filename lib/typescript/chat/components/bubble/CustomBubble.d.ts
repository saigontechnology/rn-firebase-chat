import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { type MessageProps } from '../../../interfaces';
import { type BubbleProps, type IMessage } from 'react-native-gifted-chat';
import { CustomImageVideoBubbleProps } from './CustomImageVideoBubble';
interface CustomBubbleProps {
    bubbleMessage: BubbleProps<IMessage>;
    position: 'left' | 'right';
    customImageVideoBubbleProps?: CustomImageVideoBubbleProps;
    onSelectedMessage: (message: MessageProps) => void;
    onSelectImgVideoUrl?: (url: string) => void;
    userUnreadMessage: boolean;
    customContainerStyle?: StyleProp<ViewStyle>;
    customTextStyle?: StyleProp<ViewStyle>;
    unReadSentMessage?: string;
    unReadSeenMessage?: string;
    messageStatusEnable: boolean;
    customMessageStatus?: (hasUnread: boolean) => React.JSX.Element;
    bubbleMessageProps?: Partial<BubbleProps<IMessage>>;
}
export declare const CustomBubble: React.FC<CustomBubbleProps>;
export {};
