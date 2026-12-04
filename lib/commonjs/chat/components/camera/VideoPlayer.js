"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VideoPlayer = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _LazyVideo = require("../LazyVideo");
var _utilities = require("../../../utilities");
var _slider = _interopRequireDefault(require("../slider"));
var _asset = _interopRequireDefault(require("../../../asset"));
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const {
  height,
  width
} = _reactNative.Dimensions.get('window');
const VideoPlayer = ({
  videoUri,
  customSlider
}) => {
  const [paused, setPaused] = (0, _react.useState)(true);
  const [duration, setDuration] = (0, _react.useState)(0);
  const [currentTime, setCurrentTime] = (0, _react.useState)(0);
  const videoRef = (0, _react.useRef)(null);
  const handleLoad = meta => {
    setDuration(meta.duration);
  };
  const handleProgress = progress => {
    setCurrentTime(progress.currentTime);
  };
  const togglePlayPause = () => {
    setPaused(prev => !prev);
  };
  const handleSlide = value => {
    if (videoRef.current) {
      videoRef.current?.resume();
      videoRef.current.seek(value);
      setCurrentTime(value);
    }
  };
  const onEnd = () => {
    setCurrentTime(0);
    setPaused(true);
    videoRef.current?.seek(0);
    videoRef.current?.pause();
  };
  const onSlideMove = () => {
    videoRef.current?.pause();
  };
  const renderSlider = () => {
    return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: styles.controls,
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
        style: styles.overlayButton,
        onPress: togglePlayPause,
        children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Image, {
          source: paused ? _asset.default.playWhiteIcon : _asset.default.pauseWhiteIcon,
          style: styles.image
        })
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: styles.time,
        children: (0, _utilities.formatTime)(currentTime)
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_slider.default, {
        duration: duration,
        currentTime: currentTime,
        onSlideRelease: handleSlide,
        onSlideMove: onSlideMove
      }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: styles.time,
        children: (0, _utilities.formatTime)(duration)
      })]
    });
  };
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
    style: styles.container,
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_LazyVideo.LazyVideo, {
      ref: videoRef,
      source: {
        uri: videoUri
      },
      style: styles.video,
      paused: paused,
      onLoad: handleLoad,
      onProgress: handleProgress,
      resizeMode: "contain",
      onEnd: onEnd
    }), customSlider ? customSlider(currentTime, duration, paused, videoRef.current) : renderSlider()]
  });
};
exports.VideoPlayer = VideoPlayer;
const styles = _reactNative.StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black'
  },
  video: {
    flex: 1,
    width: width,
    height: height
  },
  overlayButton: {
    // position: 'absolute',
  },
  controls: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center'
  },
  time: {
    color: 'white',
    marginHorizontal: 5
  },
  sliderContainer: {
    flex: 1,
    height: 20,
    justifyContent: 'center'
  },
  sliderTrack: {
    height: 4,
    backgroundColor: 'gray',
    borderRadius: 2
  },
  sliderThumb: {
    width: 20,
    height: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    position: 'absolute'
  },
  image: {
    width: 30,
    height: 30,
    tintColor: 'white'
  }
});