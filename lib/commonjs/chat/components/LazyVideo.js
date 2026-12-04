"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.LazyVideo = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let VideoComponent = null;
let videoLoadAttempted = false;
const loadVideoComponent = () => {
  if (VideoComponent) return VideoComponent;
  if (videoLoadAttempted) return null;
  videoLoadAttempted = true;
  try {
    VideoComponent = require('react-native-video').default;
    return VideoComponent;
  } catch {
    console.warn('react-native-video is not installed. Video playback is unavailable. ' + 'Install it with: yarn add react-native-video');
    return null;
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const LazyVideo = exports.LazyVideo = /*#__PURE__*/(0, _react.forwardRef)((props, ref) => {
  const Video = loadVideoComponent();
  if (!Video) {
    return /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
      style: [props.style, styles.placeholder],
      children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: styles.placeholderText,
        children: "Video not available"
      })
    });
  }
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(Video, {
    ref: ref,
    ...props
  });
});
const styles = _reactNative.StyleSheet.create({
  placeholder: {
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center'
  },
  placeholderText: {
    color: '#fff',
    fontSize: 14
  }
});