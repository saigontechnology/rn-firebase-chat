"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = exports.SearchBar = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactNative = require("react-native");
var _PressableIcon = require("./PressableIcon");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const ImageURL = {
  close: require('../../images/close.png')
};
const SearchBar = ({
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
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
    style: [styles.container, containerStyle],
    children: [renderLeftSearchIcon?.(), /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.TextInput, {
      style: [styles.input, renderLeftSearchIcon && styles.inputWithLeftIcon, inputStyle],
      value: value,
      onChangeText: onChangeText,
      placeholder: placeholder,
      placeholderTextColor: "#999",
      autoCapitalize: "none",
      autoCorrect: false,
      returnKeyType: "search",
      ...textInputProps
    }), showClearButton && value.length > 0 && /*#__PURE__*/(0, _jsxRuntime.jsx)(_PressableIcon.PressableIcon, {
      icon: clearIcon,
      iconStyle: [styles.clearIcon, clearIconStyle],
      onPress: handleClear
    })]
  });
};
exports.SearchBar = SearchBar;
const styles = _reactNative.StyleSheet.create({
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
var _default = exports.default = SearchBar;