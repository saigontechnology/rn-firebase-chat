"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _reactNativeGiftedChat = require("react-native-gifted-chat");
var _PressableIcon = require("./PressableIcon");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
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
  const scrollRef = (0, _react.useRef)(null);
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
  const flattenedIconStyle = _reactNative.StyleSheet.flatten([styles.iconStyleDefault, iconStyle]);
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
    style: [styles.container, containerStyle],
    children: [renderLeftCustomView && renderLeftCustomView(), hasCamera && /*#__PURE__*/(0, _jsxRuntime.jsx)(_PressableIcon.PressableIcon, {
      icon: cameraIcon,
      iconStyle: flattenedIconStyle,
      onPress: onPressCamera
    }), hasGallery && /*#__PURE__*/(0, _jsxRuntime.jsx)(_PressableIcon.PressableIcon, {
      onPress: handleGalleryPress,
      icon: galleryIcon,
      iconStyle: flattenedIconStyle
    }), /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [styles.composeWrapper, composeWrapperStyle],
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.ScrollView, {
        scrollEnabled: false,
        ref: scrollRef,
        children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNativeGiftedChat.Composer, {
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
    }), (alwaysShowSendButton || !!text) && /*#__PURE__*/(0, _jsxRuntime.jsx)(_PressableIcon.PressableIcon, {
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
const styles = _reactNative.StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 8,
    backgroundColor: '#F2F2F2',
    borderTopWidth: _reactNative.StyleSheet.hairlineWidth,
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
var _default = exports.default = InputToolbar;