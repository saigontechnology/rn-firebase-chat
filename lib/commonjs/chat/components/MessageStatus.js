"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactNative = require("react-native");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const MessageStatus = ({
  userUnreadMessage,
  customContainerStyle,
  customTextStyle,
  unReadSentMessage = 'Sent',
  unReadSeenMessage = 'Seen',
  customMessageStatus
}) => {
  return customMessageStatus ? customMessageStatus(userUnreadMessage) : /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
    style: [styles.statusContainer, customContainerStyle],
    children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
      style: [styles.statusText, customTextStyle],
      children: userUnreadMessage ? unReadSentMessage : unReadSeenMessage
    })
  });
};
const styles = _reactNative.StyleSheet.create({
  statusContainer: {
    paddingVertical: 2,
    paddingHorizontal: 4,
    alignSelf: 'flex-end',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2
  },
  statusText: {
    fontSize: 11,
    color: '#8E8E93'
  }
});
var _default = exports.default = MessageStatus;