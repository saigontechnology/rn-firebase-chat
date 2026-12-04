import React from 'react';
import { ViewStyle, StyleProp, ImageStyle } from 'react-native';
import { type MessageProps } from '../../../interfaces';
export interface CustomImageVideoBubbleProps {
    message: MessageProps;
    position: 'left' | 'right';
    onSelectImgVideoUrl: (url: string) => void;
    playIcon?: string;
    bubbleContainerStyle?: StyleProp<ViewStyle>;
    bubbleStyle?: StyleProp<ViewStyle>;
    imageStyle?: StyleProp<ImageStyle>;
    videoContainerStyle?: StyleProp<ViewStyle>;
    videoStyle?: StyleProp<ViewStyle>;
    playIconStyle?: StyleProp<ImageStyle>;
}
export declare const CustomImageVideoBubble: React.FC<CustomImageVideoBubbleProps>;
