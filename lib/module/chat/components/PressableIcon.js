"use strict";

import React from 'react';
import { TouchableOpacity, Image, StyleSheet } from 'react-native';
import { jsx as _jsx } from "react/jsx-runtime";
const defaultHitSlop = {
  top: 10,
  right: 10,
  bottom: 10,
  left: 10
};
export const PressableIcon = ({
  icon,
  style,
  iconStyle,
  onPress,
  resizeMode = 'contain',
  disabled,
  hitSlop
}) => /*#__PURE__*/_jsx(TouchableOpacity, {
  disabled: disabled,
  hitSlop: {
    ...defaultHitSlop,
    ...hitSlop
  },
  onPress: onPress,
  style: [disabled && styles.disabled, style],
  children: /*#__PURE__*/_jsx(Image, {
    source: icon,
    style: iconStyle,
    resizeMode: resizeMode
  })
});
const styles = StyleSheet.create({
  disabled: {
    opacity: 0.5
  }
});