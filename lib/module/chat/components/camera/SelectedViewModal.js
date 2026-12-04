"use strict";

import React, { useCallback } from 'react';
import { Image, Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import { MessageTypes } from '../../../interfaces';
import Images from '../../../asset';
import { VideoPlayer } from './VideoPlayer';
import { CustomImage } from '../CustomImage';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const SelectedViewModal = ({
  url,
  type,
  onClose,
  iconClose,
  customSlider
}) => {
  const renderPlayVideo = useCallback(() => {
    return !!url && /*#__PURE__*/_jsx(View, {
      style: styles.contain,
      children: /*#__PURE__*/_jsx(VideoPlayer, {
        customSlider: customSlider,
        videoUri: url
      })
    });
  }, [customSlider, url]);
  const renderImage = useCallback(() => /*#__PURE__*/_jsx(CustomImage, {
    style: styles.image,
    source: {
      uri: url ?? Images.placeHolder
    },
    resizeMode: "contain"
  }), [url]);
  return /*#__PURE__*/_jsxs(Modal, {
    visible: !!url,
    transparent: true,
    children: [/*#__PURE__*/_jsx(View, {
      style: styles.modalContainer,
      children: type === MessageTypes.video ? renderPlayVideo() : renderImage()
    }), /*#__PURE__*/_jsx(TouchableOpacity, {
      style: styles.onClose,
      onPress: onClose,
      children: /*#__PURE__*/_jsx(Image, {
        source: iconClose ?? Images.close,
        style: styles.iconClose
      })
    })]
  });
};
const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  onClose: {
    position: 'absolute',
    right: 10,
    top: 50
  },
  image: {
    width: '100%',
    height: '80%'
  },
  iconClose: {
    width: 30,
    height: 30,
    tintColor: 'white'
  },
  contain: {
    flex: 1
  }
});