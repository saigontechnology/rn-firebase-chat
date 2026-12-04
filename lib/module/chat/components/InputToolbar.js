"use strict";

import React, { useRef } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Composer } from 'react-native-gifted-chat';
import { PressableIcon } from './PressableIcon';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const ImageURL = {
  camera: require('../../images/camera.png'),
  gallery: require('../../images/gallery.png'),
  send: require('../../images/send.png')
};
const InputToolbar = ({
  hasCamera,
  hasGallery,
  onPressCamera,
  onPressGallery,
  enableMultiImageSelection = false,
  containerStyle,
  composeWrapperStyle,
  composerTextInputStyle,
  cameraIcon = ImageURL.camera,
  galleryIcon = ImageURL.gallery,
  iconSend = ImageURL.send,
  iconStyle,
  iconContainerStyle,
  disableSendButton = false,
  alwaysShowSendButton = false,
  renderRightCustomButtons,
  renderLeftCustomView,
  renderRightCustomView,
  ...props
}) => {
  const {
    onSend,
    text,
    textInputProps
  } = props;
  const scrollRef = useRef(null);
  const handleGalleryPress = async () => {
    const result = await onPressGallery?.();
    if (!result) return;
    if (enableMultiImageSelection && Array.isArray(result)) {
      // Send multiple images sequentially (one at a time) to avoid Firebase Storage errors
      for (const image of result) {
        await onSend?.(image, true);
      }
    } else if (!Array.isArray(result)) {
      // Single image
      onSend?.(result, true);
    }
  };
  const flattenedIconStyle = StyleSheet.flatten([styles.iconStyleDefault, iconStyle]);
  return /*#__PURE__*/_jsxs(View, {
    style: [styles.container, containerStyle],
    children: [renderLeftCustomView && renderLeftCustomView(), hasCamera && /*#__PURE__*/_jsx(PressableIcon, {
      icon: cameraIcon,
      iconStyle: flattenedIconStyle,
      onPress: onPressCamera
    }), hasGallery && /*#__PURE__*/_jsx(PressableIcon, {
      onPress: handleGalleryPress,
      icon: galleryIcon,
      iconStyle: flattenedIconStyle
    }), /*#__PURE__*/_jsxs(View, {
      style: [styles.composeWrapper, composeWrapperStyle],
      children: [/*#__PURE__*/_jsx(ScrollView, {
        scrollEnabled: false,
        ref: scrollRef,
        children: /*#__PURE__*/_jsx(Composer, {
          text: text,
          textInputProps: {
            ...textInputProps,
            style: [styles.textInput, composerTextInputStyle],
            onContentSizeChange: e => {
              textInputProps?.onContentSizeChange?.(e);
              scrollRef.current?.scrollToEnd();
            }
          }
        })
      }), renderRightCustomButtons?.()]
    }), (alwaysShowSendButton || !!text) && /*#__PURE__*/_jsx(PressableIcon, {
      disabled: !text?.trim() || disableSendButton,
      iconStyle: flattenedIconStyle,
      style: iconContainerStyle,
      onPress: () => !!text?.trim() && onSend?.({
        text: text
      }, true),
      icon: iconSend
    }), renderRightCustomView && renderRightCustomView()]
  });
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 8,
    backgroundColor: '#F2F2F2',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E5E5EA'
  },
  composeWrapper: {
    flex: 1,
    borderRadius: 22,
    backgroundColor: 'lightgray',
    paddingLeft: 10,
    paddingRight: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8
  },
  textInput: {
    marginHorizontal: 20,
    lineHeight: 20,
    color: '#111827'
  },
  marginWrapperView: {
    marginRight: 10
  },
  iconStyleDefault: {
    width: 28,
    height: 28,
    marginHorizontal: 12
  }
});
export default InputToolbar;