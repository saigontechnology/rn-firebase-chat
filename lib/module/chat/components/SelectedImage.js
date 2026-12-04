"use strict";

import React from 'react';
import { Modal, StyleSheet, TouchableOpacity } from 'react-native';
import { CustomImage } from './CustomImage';
import { jsx as _jsx } from "react/jsx-runtime";
const SelectedImageModal = ({
  imageUrl,
  onClose
}) => {
  return /*#__PURE__*/_jsx(Modal, {
    visible: !!imageUrl,
    transparent: true,
    onRequestClose: onClose,
    children: /*#__PURE__*/_jsx(TouchableOpacity, {
      style: styles.modalContainer,
      onPress: onClose,
      children: /*#__PURE__*/_jsx(CustomImage, {
        style: styles.image,
        source: {
          uri: imageUrl
        },
        resizeMode: "contain"
      })
    })
  });
};
const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  image: {
    width: '100%',
    height: '100%'
  }
});
export default SelectedImageModal;