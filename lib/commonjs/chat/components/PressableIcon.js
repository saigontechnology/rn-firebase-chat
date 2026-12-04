"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PressableIcon = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactNative = require("react-native");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const defaultHitSlop = {
  top: 10,
  right: 10,
  bottom: 10,
  left: 10
};
const PressableIcon = ({
  icon,
  style,
  iconStyle,
  onPress,
  resizeMode = 'contain',
  disabled,
  hitSlop
}) => /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
  disabled: disabled,
  hitSlop: {
    ...defaultHitSlop,
    ...hitSlop
  },
  onPress: onPress,
  style: [disabled && styles.disabled, style],
  children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Image, {
    source: icon,
    style: iconStyle,
    resizeMode: resizeMode
  })
});
exports.PressableIcon = PressableIcon;
const styles = _reactNative.StyleSheet.create({
  disabled: {
    opacity: 0.5
  }
});