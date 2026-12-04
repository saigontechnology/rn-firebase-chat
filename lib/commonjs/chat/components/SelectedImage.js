"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactNative = require("react-native");
var _CustomImage = require("./CustomImage");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const SelectedImageModal = ({
  imageUrl,
  onClose
}) => {
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Modal, {
    visible: !!imageUrl,
    transparent: true,
    onRequestClose: onClose,
    children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
      style: styles.modalContainer,
      onPress: onClose,
      children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_CustomImage.CustomImage, {
        style: styles.image,
        source: {
          uri: imageUrl
        },
        resizeMode: "contain"
      })
    })
  });
};
const styles = _reactNative.StyleSheet.create({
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
var _default = exports.default = SelectedImageModal;