import React from 'react';
import { Image } from 'react-native';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';
import { IUserInfo, type ConversationProps } from '../../interfaces';
export interface IConversationItemProps {
    data: ConversationProps;
    onPress?: (_: ConversationProps) => void;
    containerStyle?: StyleProp<ViewStyle>;
    wrapperStyle?: StyleProp<ViewStyle>;
    titleStyle?: StyleProp<TextStyle>;
    lastMessageStyle?: StyleProp<TextStyle>;
    unReadWrapperStyle?: StyleProp<ViewStyle>;
    unReadStyle?: StyleProp<TextStyle>;
    CustomImage?: typeof Image;
    renderMessage?: () => React.ReactNode;
    userInfo?: IUserInfo;
}
export declare const ConversationItem: React.FC<IConversationItemProps>;
