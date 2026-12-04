"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const SKELETON_ITEMS = [{
  align: 'right',
  widths: [180, 120]
}, {
  align: 'left',
  widths: [220, 80]
}, {
  align: 'right',
  widths: [140]
}, {
  align: 'left',
  widths: [200, 160, 60]
}, {
  align: 'right',
  widths: [100, 180]
}, {
  align: 'left',
  widths: [160]
}, {
  align: 'right',
  widths: [200, 140]
}];
const SkeletonLine = ({
  width,
  opacity
}) => /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Animated.View, {
  style: [styles.line, {
    width,
    opacity
  }]
});
const SkeletonBubble = ({
  align,
  widths,
  opacity
}) => /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
  style: [styles.bubbleRow, align === 'right' ? styles.rowRight : styles.rowLeft],
  children: [align === 'left' && /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Animated.View, {
    style: [styles.avatar, {
      opacity
    }]
  }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Animated.View, {
    style: [styles.bubble, align === 'right' ? styles.bubbleRight : styles.bubbleLeft, {
      opacity
    }],
    children: widths.map((w, i) => /*#__PURE__*/(0, _jsxRuntime.jsx)(SkeletonLine, {
      width: w,
      opacity: opacity
    }, i))
  })]
});
const MessageSkeleton = () => {
  const opacity = (0, _react.useRef)(new _reactNative.Animated.Value(0.3)).current;
  (0, _react.useEffect)(() => {
    _reactNative.Animated.loop(_reactNative.Animated.sequence([_reactNative.Animated.timing(opacity, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true
    }), _reactNative.Animated.timing(opacity, {
      toValue: 0.3,
      duration: 800,
      useNativeDriver: true
    })])).start();
  }, [opacity]);
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
    style: styles.container,
    children: SKELETON_ITEMS.map((item, index) => /*#__PURE__*/(0, _jsxRuntime.jsx)(SkeletonBubble, {
      align: item.align,
      widths: item.widths,
      opacity: opacity
    }, index))
  });
};
const styles = _reactNative.StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 8,
    paddingVertical: 12,
    justifyContent: 'flex-end'
  },
  bubbleRow: {
    flexDirection: 'row',
    marginVertical: 6,
    alignItems: 'flex-end'
  },
  rowRight: {
    justifyContent: 'flex-end'
  },
  rowLeft: {
    justifyContent: 'flex-start'
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#d0d0d0',
    marginRight: 8
  },
  bubble: {
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 6
  },
  bubbleRight: {
    backgroundColor: '#c8e0ff',
    borderBottomRightRadius: 4
  },
  bubbleLeft: {
    backgroundColor: '#e0e0e0',
    borderBottomLeftRadius: 4
  },
  line: {
    height: 12,
    borderRadius: 6,
    backgroundColor: '#b0b0b0'
  }
});
var _default = exports.default = MessageSkeleton;