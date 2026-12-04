"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SelectedViewModal = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _interfaces = require("../../../interfaces");
var _asset = _interopRequireDefault(require("../../../asset"));
var _VideoPlayer = require("./VideoPlayer");
var _CustomImage = require("../CustomImage");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const SelectedViewModal = ({
  url,
  type,
  onClose,
  iconClose,
  customSlider
}) => {
  const renderPlayVideo = (0, _react.useCallback)(() => {
    return !!url && /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
      style: styles.contain,
      children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_VideoPlayer.VideoPlayer, {
        customSlider: customSlider,
        videoUri: url
      })
    });
  }, [customSlider, url]);
  const renderImage = (0, _react.useCallback)(() => /*#__PURE__*/(0, _jsxRuntime.jsx)(_CustomImage.CustomImage, {
    style: styles.image,
    source: {
      uri: url ?? _asset.default.placeHolder
    },
    resizeMode: "contain"
  }), [url]);
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.Modal, {
    visible: !!url,
    transparent: true,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
      style: styles.modalContainer,
      children: type === _interfaces.MessageTypes.video ? renderPlayVideo() : renderImage()
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
      style: styles.onClose,
      onPress: onClose,
      children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Image, {
        source: iconClose ?? _asset.default.close,
        style: styles.iconClose
      })
    })]
  });
};
exports.SelectedViewModal = SelectedViewModal;
const styles = _reactNative.StyleSheet.create({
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