"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CustomImageVideoBubble = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _LazyVideo = require("../LazyVideo");
var _interfaces = require("../../../interfaces");
var _asset = _interopRequireDefault(require("../../../asset"));
var _CustomImage = require("../CustomImage");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const MAX_IMAGE_WIDTH = 240;
const MAX_IMAGE_HEIGHT = 320;

/**
 * Scale (w, h) into a bounding box (maxW, maxH) preserving aspect ratio.
 * Matches the iMessage/WhatsApp behavior: portrait images stay portrait,
 * landscape stay landscape, and both are capped to the same envelope.
 */
const fitInBox = (w, h, maxW, maxH) => {
  if (w <= 0 || h <= 0) return {
    width: maxW,
    height: maxW
  };
  const scale = Math.min(maxW / w, maxH / h, 1);
  return {
    width: Math.round(w * scale),
    height: Math.round(h * scale)
  };
};
const CustomImageVideoBubble = ({
  position,
  message,
  onSelectImgVideoUrl,
  playIcon = _asset.default.playIcon,
  bubbleContainerStyle,
  bubbleStyle,
  imageStyle,
  videoContainerStyle,
  videoStyle,
  playIconStyle
}) => {
  const [isPauseVideo, setIsPauseVideo] = (0, _react.useState)(true);
  const [imageSize, setImageSize] = (0, _react.useState)({
    width: MAX_IMAGE_WIDTH,
    height: MAX_IMAGE_WIDTH
  });
  const videoRefs = (0, _react.useRef)(null);

  // Fetch the image's intrinsic dimensions, then scale into the bubble envelope
  // so portrait/landscape both display naturally without center-cropping.
  (0, _react.useEffect)(() => {
    if (!message.path || message.type !== _interfaces.MessageTypes.image) return;
    let cancelled = false;
    _reactNative.Image.getSize(message.path, (w, h) => {
      if (cancelled) return;
      setImageSize(fitInBox(w, h, MAX_IMAGE_WIDTH, MAX_IMAGE_HEIGHT));
    }, () => {
      // Fallback to square on load failure — same behavior as before.
    });
    return () => {
      cancelled = true;
    };
  }, [message.path, message.type]);
  const handleImagePress = () => {
    if (message.path && message.type === _interfaces.MessageTypes.image) {
      onSelectImgVideoUrl(message.path);
    }
  };
  const handleVideoPress = () => {
    setIsPauseVideo(false);
  };
  const handleVideoEnd = () => {
    setIsPauseVideo(true);
    if (videoRefs.current) {
      videoRefs.current.seek(0);
    }
  };
  const renderImage = () => /*#__PURE__*/(0, _jsxRuntime.jsx)(_CustomImage.CustomImage, {
    source: {
      uri: message.path
    },
    style: [imageSize, imageStyle],
    resizeMode: "contain"
  });
  const renderVideo = () => /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
    style: [styles.videoContainer, videoContainerStyle],
    onPress: handleVideoPress,
    children: /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_LazyVideo.LazyVideo, {
        source: {
          uri: message.path
        },
        style: [styles.video, videoStyle],
        paused: isPauseVideo,
        repeat: false,
        onEnd: handleVideoEnd,
        ref: videoRefs
      }), isPauseVideo && /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Image, {
        style: [styles.playIcon, playIconStyle],
        source: playIcon
      })]
    })
  });
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
    style: [styles.bubbleContainer, bubbleContainerStyle, position === 'left' ? styles.flexStart : styles.flexEnd],
    children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Pressable, {
      onPress: handleImagePress,
      style: [styles.bubble, bubbleStyle],
      children: message.type === _interfaces.MessageTypes.image ? renderImage() : renderVideo()
    })
  });
};
exports.CustomImageVideoBubble = CustomImageVideoBubble;
const styles = _reactNative.StyleSheet.create({
  bubble: {
    backgroundColor: '#e1ffc7',
    borderRadius: 20,
    overflow: 'hidden',
    borderColor: '#d3d3d3',
    borderWidth: 1
  },
  bubbleContainer: {
    flexDirection: 'row',
    marginVertical: 5
  },
  videoContainer: {
    width: 240,
    height: 240,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center'
  },
  video: {
    width: 240,
    height: 240
  },
  playIcon: {
    width: 50,
    height: 50,
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{
      translateX: -25
    }, {
      translateY: -25
    }],
    resizeMode: 'contain',
    zIndex: 1
  },
  flexEnd: {
    justifyContent: 'flex-end'
  },
  flexStart: {
    justifyContent: 'flex-start'
  }
});