"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const CustomSlider = ({
  duration,
  currentTime,
  onSlideRelease,
  onSlideStart,
  onSlideMove
}) => {
  const [sliderWidth, setSliderWidth] = (0, _react.useState)(0);
  const getSliderPosition = (0, _react.useCallback)(() => {
    if (duration === 0) {
      return 0;
    }
    return Math.round(currentTime / duration * sliderWidth);
  }, [currentTime, duration, sliderWidth]);
  const panResponder = _reactNative.PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderGrant: () => {
      onSlideStart?.();
    },
    onPanResponderMove: (e, gestureState) => {
      onSlideMove?.(e, gestureState);
    },
    onPanResponderRelease: (e, gestureState) => {
      const newCalValue = Math.round(gestureState.dx / sliderWidth * duration) + currentTime;
      onSlideRelease(newCalValue);
    }
  });
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
    style: styles.sliderContainer,
    onLayout: event => {
      setSliderWidth(event.nativeEvent.layout.width - 20);
    },
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
      style: styles.sliderTrack
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Animated.View, {
      ...panResponder.panHandlers,
      style: [styles.sliderThumb, {
        transform: [{
          translateX: getSliderPosition()
        }]
      }]
    })]
  });
};
const styles = _reactNative.StyleSheet.create({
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
  }
});
var _default = exports.default = CustomSlider;