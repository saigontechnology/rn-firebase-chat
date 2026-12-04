"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CustomBubble = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactNative = require("react-native");
var _interfaces = require("../../../interfaces");
var _reactNativeGiftedChat = require("react-native-gifted-chat");
var _CustomImageVideoBubble = require("./CustomImageVideoBubble");
var _MessageStatus = _interopRequireDefault(require("../MessageStatus"));
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
/**
 * Returns whether the bubble is at the top, middle, bottom, or is a single
 * message in a group (consecutive messages from the same sender).
 * Used to mirror GiftedChat's own corner-radius logic for the inner reply container.
 */
const getGroupPosition = (currentMsg, prevMsg, nextMsg) => {
  const samePrev = !!prevMsg?.user && prevMsg.user._id === currentMsg?.user?._id;
  const sameNext = !!nextMsg?.user && nextMsg.user._id === currentMsg?.user?._id;
  if (!samePrev && sameNext) return 'top';
  if (samePrev && sameNext) return 'middle';
  if (samePrev && !sameNext) return 'bottom';
  return 'single';
};
const CustomBubble = ({
  bubbleMessage,
  position,
  customImageVideoBubbleProps,
  onSelectImgVideoUrl,
  userUnreadMessage,
  customContainerStyle,
  customTextStyle,
  unReadSeenMessage,
  unReadSentMessage,
  messageStatusEnable,
  customMessageStatus,
  bubbleMessageProps
}) => {
  const currentMessage = bubbleMessage.currentMessage;
  const bubbleWrapperStyle = {
    left: {
      backgroundColor: '#E9E9EB',
      borderRadius: 18
    },
    right: {
      backgroundColor: '#0084FF',
      borderRadius: 18
    }
  };

  // Transparent wrapper for media (image/video/file) so the attachment renders
  // without the colored text-bubble behind it.
  const mediaBubbleWrapperStyle = {
    left: {
      backgroundColor: 'transparent',
      padding: 0,
      minHeight: 0
    },
    right: {
      backgroundColor: 'transparent',
      padding: 0,
      minHeight: 0
    }
  };
  const bubbleTextStyle = {
    left: {
      color: '#000000',
      fontSize: 15,
      lineHeight: 20,
      fontWeight: '500'
    },
    right: {
      color: '#FFFFFF',
      fontSize: 15,
      lineHeight: 20,
      fontWeight: '500'
    }
  };

  // Mirror the bubble's own top-corner logic: the "chain side" corner gets
  // flattened when a bubble is in the middle or bottom of a group.
  const groupPos = getGroupPosition(bubbleMessage.currentMessage, bubbleMessage.previousMessage, bubbleMessage.nextMessage);
  const isGrouped = groupPos === 'middle' || groupPos === 'bottom';
  const replyTopLeftRadius = position === 'left' && isGrouped ? 4 : 18;
  const replyTopRightRadius = position === 'right' && isGrouped ? 4 : 18;
  const bubbleProps = {
    ...bubbleMessage,
    messageReply: {
      ...bubbleMessage.messageReply,
      ...(position === 'left' ? {
        containerStyleLeft: [bubbleMessage.messageReply?.containerStyleLeft, {
          borderTopLeftRadius: replyTopLeftRadius,
          borderTopRightRadius: replyTopRightRadius
        }]
      } : {
        containerStyleRight: [bubbleMessage.messageReply?.containerStyleRight, {
          borderTopLeftRadius: replyTopLeftRadius,
          borderTopRightRadius: replyTopRightRadius
        }]
      })
    }
  };
  const renderMessageStatus = (isMyLatestMsg, msgStatusEnable, customMessageStatusUI) => {
    if (!isMyLatestMsg || !msgStatusEnable) return null;
    return /*#__PURE__*/(0, _jsxRuntime.jsx)(_MessageStatus.default, {
      userUnreadMessage: userUnreadMessage,
      customContainerStyle: customContainerStyle,
      customTextStyle: customTextStyle,
      unReadSentMessage: unReadSentMessage,
      unReadSeenMessage: unReadSeenMessage,
      customMessageStatus: customMessageStatusUI
    });
  };
  const renderBubble = msg => {
    const isMyLatestMessage = !Object.keys(bubbleMessage.nextMessage ?? {}).length && position === 'right';
    const ViewMessageStatus = renderMessageStatus(isMyLatestMessage, messageStatusEnable, customMessageStatus);
    switch (msg?.type) {
      case _interfaces.MessageTypes.image:
      case _interfaces.MessageTypes.video:
        return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNativeGiftedChat.Bubble, {
            ...bubbleProps,
            renderCustomView: () => msg && /*#__PURE__*/(0, _jsxRuntime.jsx)(_CustomImageVideoBubble.CustomImageVideoBubble, {
              ...customImageVideoBubbleProps,
              message: msg,
              onSelectImgVideoUrl: url => onSelectImgVideoUrl?.(url),
              position: position
            }),
            wrapperStyle: mediaBubbleWrapperStyle,
            textStyle: bubbleTextStyle
          }), ViewMessageStatus]
        });
      default:
        {
          return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
            children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNativeGiftedChat.Bubble, {
              ...bubbleProps,
              wrapperStyle: bubbleWrapperStyle,
              textStyle: bubbleTextStyle,
              renderTime: timeProps => /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
                style: styles.timeContainer,
                children: [msg.isEdited && /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
                  style: [styles.editedText, {
                    color: position === 'left' ? '#666' : 'rgba(255,255,255,0.7)'
                  }],
                  children: "(Edited)"
                }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNativeGiftedChat.Time, {
                  ...timeProps
                })]
              }),
              ...bubbleMessageProps
            }), ViewMessageStatus]
          });
        }
    }
  };
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
    style: styles.container,
    children: currentMessage && renderBubble(currentMessage)
  });
};
exports.CustomBubble = CustomBubble;
const styles = _reactNative.StyleSheet.create({
  container: {
    flexShrink: 1
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 5
  },
  editedText: {
    fontSize: 10,
    marginRight: 4
  }
});