"use strict";

import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { PressableIcon } from './PressableIcon';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const ImageURL = {
  close: require('../../images/close.png')
};
export const SearchBar = ({
  value,
  onChangeText,
  placeholder = 'Search...',
  containerStyle,
  inputStyle,
  renderLeftSearchIcon,
  clearIconStyle,
  clearIcon = ImageURL.close,
  showClearButton = true,
  onClear,
  ...textInputProps
}) => {
  const handleClear = () => {
    onChangeText('');
    onClear?.();
  };
  return /*#__PURE__*/_jsxs(View, {
    style: [styles.container, containerStyle],
    children: [renderLeftSearchIcon?.(), /*#__PURE__*/_jsx(TextInput, {
      style: [styles.input, renderLeftSearchIcon && styles.inputWithLeftIcon, inputStyle],
      value: value,
      onChangeText: onChangeText,
      placeholder: placeholder,
      placeholderTextColor: "#999",
      autoCapitalize: "none",
      autoCorrect: false,
      returnKeyType: "search",
      ...textInputProps
    }), showClearButton && value.length > 0 && /*#__PURE__*/_jsx(PressableIcon, {
      icon: clearIcon,
      iconStyle: [styles.clearIcon, clearIconStyle],
      onPress: handleClear
    })]
  });
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    paddingHorizontal: 12,
    marginHorizontal: 15,
    marginBottom: 10,
    height: 40
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    paddingVertical: 8
  },
  inputWithLeftIcon: {
    marginLeft: 8
  },
  clearIcon: {
    width: 18,
    height: 18,
    tintColor: '#999'
  }
});
export default SearchBar;