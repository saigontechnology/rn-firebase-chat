"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ThumbnailVideoPlayer = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _LazyVideo = require("../LazyVideo");
var _utilities = require("../../../utilities");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const {
  width
} = _reactNative.Dimensions.get('window');
const ThumbnailVideoPlayer = ({
  videoUrl
}) => {
  const [duration, setDuration] = (0, _react.useState)(0);
  const handleLoad = (0, _react.useCallback)(meta => {
    setDuration(meta.duration);
  }, []);
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
    style: styles.container,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_LazyVideo.LazyVideo, {
      source: {
        uri: videoUrl
      },
      style: styles.video,
      onLoad: handleLoad,
      resizeMode: "stretch",
      paused: true,
      controls: false
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
      style: styles.durationContainer,
      children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: styles.durationText,
        children: (0, _utilities.formatTime)(duration)
      })
    })]
  });
};
exports.ThumbnailVideoPlayer = ThumbnailVideoPlayer;
const styles = _reactNative.StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  video: {
    width: width / 3 - 5,
    height: width / 3
  },
  durationContainer: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 10,
    paddingVertical: 2,
    paddingHorizontal: 5
  },
  durationText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold'
  }
});