"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ConversationItem = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _interfaces = require("../../interfaces");
var _utilities = require("../../utilities");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
/**
 * Created by NL on 01/07/21.
 */

const ConversationItem = ({
  data,
  onPress,
  containerStyle,
  wrapperStyle,
  titleStyle,
  lastMessageStyle,
  unReadWrapperStyle,
  unReadStyle,
  CustomImage,
  renderMessage,
  userInfo
}) => {
  const Avatar = CustomImage ?? _reactNative.Image;
  const isGroup = (data.members ?? []).length > 2;
  const partnerId = isGroup ? '' : (data.members ?? []).find(m => m !== userInfo?.id) ?? '';
  const displayName = isGroup ? data.name ?? '' : data.names?.[partnerId] ?? '';
  const backgroundColor = (0, _react.useMemo)(() => {
    if (!data.image) return (0, _utilities.randomColor)(displayName);
    return undefined;
  }, [data.image, displayName]);
  const getInitialsChat = (0, _react.useCallback)(type => {
    if (!data?.latestMessage || !type) return '';
    const {
      latestMessage
    } = data;
    const {
      senderId,
      text
    } = latestMessage;
    const isCurrentUser = senderId === userInfo?.id;
    const senderInfo = `${isCurrentUser ? 'You' : data.latestMessage?.name} sent a`;
    switch (type) {
      case _interfaces.MessageTypes.text:
        return text;
      case _interfaces.MessageTypes.image:
        return `${senderInfo} Photo`;
      case _interfaces.MessageTypes.video:
        return `${senderInfo} Video`;
      case _interfaces.MessageTypes.voice:
        return `${senderInfo} Voice`;
      default:
        return '';
    }
  }, [data, userInfo?.id]);
  const unReadBadge = (0, _react.useMemo)(() => {
    const unReadValue = userInfo?.id ? Number(data.unRead?.[userInfo.id]) : 0;
    if (!unReadValue || unReadValue <= 0 || !isFinite(unReadValue)) {
      return null;
    }
    const label = unReadValue > 99 ? '99+' : String(unReadValue);
    return /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
      style: [styles.unReadWrapper, _reactNative.StyleSheet.flatten(unReadWrapperStyle)],
      children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: [styles.unReadText, _reactNative.StyleSheet.flatten(unReadStyle)],
        children: label
      })
    });
  }, [data.unRead, userInfo?.id, unReadWrapperStyle, unReadStyle]);
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
    onPress: () => onPress?.(data),
    style: [styles.container, _reactNative.StyleSheet.flatten(containerStyle)],
    children: /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
      style: [styles.row, _reactNative.StyleSheet.flatten(wrapperStyle)],
      children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: styles.avatarContainer,
        children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [styles.avatarWrapper, {
            backgroundColor
          }],
          children: data.image ? /*#__PURE__*/(0, _jsxRuntime.jsx)(Avatar, {
            style: styles.avatar,
            source: {
              uri: data.image
            }
          }) : /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: styles.textAvatar,
            children: displayName[0]
          })
        })
      }), renderMessage ? renderMessage() : /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: styles.contentContainer,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [styles.title, _reactNative.StyleSheet.flatten(titleStyle)],
          numberOfLines: 1,
          children: displayName
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [styles.message, _reactNative.StyleSheet.flatten(lastMessageStyle)],
          numberOfLines: 1,
          children: getInitialsChat(data?.latestMessage?.type)
        })]
      }), /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: styles.rightColumn,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: styles.time,
          children: (0, _utilities.formatConversationTime)(data.updatedAt)
        }), unReadBadge]
      })]
    })
  });
};
exports.ConversationItem = ConversationItem;
const styles = _reactNative.StyleSheet.create({
  container: {
    marginBottom: 16,
    paddingHorizontal: 16
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  avatarContainer: {
    width: 50,
    height: 50
  },
  avatarWrapper: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center'
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 10
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25
  },
  title: {
    fontSize: 15,
    marginBottom: 2
  },
  message: {
    fontSize: 10,
    color: '#909090'
  },
  textAvatar: {
    fontSize: 24,
    color: '#fff'
  },
  rightColumn: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 4
  },
  time: {
    fontSize: 11,
    color: '#8E8E93'
  },
  unReadWrapper: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 4,
    backgroundColor: '#2684FF',
    alignItems: 'center',
    justifyContent: 'center'
  },
  unReadText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '600'
  }
});