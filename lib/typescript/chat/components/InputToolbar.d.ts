import React from 'react';
import { StyleProp, ViewStyle, ImageStyle } from 'react-native';
import { InputToolbarProps, SendProps, type ComposerProps, type IMessage } from 'react-native-gifted-chat';
import type { ImagePickerValue, MessageProps } from '../../interfaces';
export interface IInputToolbar extends Omit<InputToolbarProps<IMessage>, 'onSend'>, Omit<SendProps<IMessage>, 'onSend'>, Pick<ComposerProps, 'textInputProps'> {
    onSend?: (message: MessageProps | ImagePickerValue, sendImmediately?: boolean) => void | Promise<void>;
    hasCamera?: boolean;
    hasGallery?: boolean;
    onPressCamera?: () => void;
    onPressGallery?: () => Promise<ImagePickerValue | ImagePickerValue[] | void>;
    enableMultiImageSelection?: boolean;
    containerStyle?: StyleProp<ViewStyle>;
    composeWrapperStyle?: StyleProp<ViewStyle>;
    composerTextInputStyle?: StyleProp<ViewStyle>;
    customViewStyle?: StyleProp<ViewStyle>;
    cameraIcon?: string;
    galleryIcon?: string;
    iconSend?: string;
    iconStyle?: StyleProp<ImageStyle>;
    iconContainerStyle?: StyleProp<ViewStyle>;
    disableSendButton?: boolean;
    alwaysShowSendButton?: boolean;
    renderRightCustomButtons?: () => React.ReactNode;
    renderLeftCustomView?: () => React.ReactNode;
    renderRightCustomView?: () => React.ReactNode;
}
declare const InputToolbar: React.FC<IInputToolbar>;
export default InputToolbar;
