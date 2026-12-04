"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChatScreen = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _elements = require("@react-navigation/elements");
var _reactNativeGiftedChat = require("react-native-gifted-chat");
var _MessageStatus = _interopRequireDefault(require("./components/MessageStatus"));
var _firebase = require("../services/firebase");
var _interfaces = require("../interfaces");
var _utilities = require("../utilities");
var _SelectedImage = _interopRequireDefault(require("./components/SelectedImage"));
var _MessageSkeleton = _interopRequireDefault(require("./components/MessageSkeleton"));
var _bubble = require("./components/bubble");
var _reducer = require("../reducer");
var _constants = require("../constants");
var _hooks = require("../hooks");
var _selectors = require("../reducer/selectors");
var _InputToolbar = _interopRequireDefault(require("./components/InputToolbar"));
var _firebaseChatShared = require("@saigontechnology/firebase-chat-shared");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const ChatScreen = ({
  style,
  memberIds,
  partners,
  onStartLoad,
  onLoadEnd,
  maxPageSize = 20,
  renderComposer,
  inputToolbarProps,
  customConversationInfo,
  customImageVideoBubbleProps,
  sendMessageNotification,
  timeoutSendNotify = _constants.DEFAULT_CLEAR_SEND_NOTIFICATION,
  enableTyping = true,
  typingTimeoutSeconds = _constants.DEFAULT_TYPING_TIMEOUT_SECONDS,
  messageStatusEnable = true,
  onSendMessage,
  bubbleMessageProps,
  disableSendWhenOtherTyping = false,
  enableEditMessage = true,
  enableReplyMessage = true,
  children,
  ...props
}) => {
  const {
    userInfo,
    chatDispatch
  } = (0, _hooks.useChatContext)();
  const conversation = (0, _hooks.useChatSelector)(_selectors.getConversation);
  const firebaseInstance = (0, _react.useRef)(_firebase.FirestoreServices.getInstance()).current;
  const timeoutMessageRef = (0, _react.useRef)(null);
  const [isImgVideoUrl, setImgVideoUrl] = (0, _react.useState)('');
  const [replyMessage, setReplyMessage] = (0, _react.useState)(null);
  const [editingMessage, setEditingMessage] = (0, _react.useState)(null);
  const [inputText, setInputText] = (0, _react.useState)('');
  const messagesContainerRef = (0, _react.useRef)(null);
  const messagesRef = (0, _react.useRef)([]);
  const scrollToMessage = (0, _react.useCallback)(messageId => {
    const index = messagesRef.current.findIndex(m => m._id === messageId);
    if (index >= 0) {
      messagesContainerRef.current?.scrollToIndex?.({
        index
      });
    }
  }, []);

  /** RN-specific formatMessage: decrypts + adds GiftedChat fields (_id, user, createdAt). */
  const formatMessage = (0, _react.useCallback)(raw => {
    const userInfo_ = userInfo ?? {
      id: '',
      name: '',
      avatar: ''
    };
    const partner = firebaseInstance.partners?.[raw.senderId];
    const sender = raw.senderId === userInfo_?.id ? userInfo_ : partner ?? userInfo_;
    return (0, _utilities.formatMessageData)(raw, sender, firebaseInstance.regexBlacklist, firebaseInstance.encryptKey, firebaseInstance.decryptFunctionProp);
  }, [userInfo, firebaseInstance]);
  const {
    messages,
    isLoadingMessages,
    hasMoreMessages,
    isLoadingEarlier,
    isTyping,
    userUnreadMessage,
    sendMessage,
    updateMessage,
    loadEarlier
  } = (0, _firebaseChatShared.useChatScreen)({
    userInfo,
    conversationId: conversation?.id,
    memberIds,
    partners,
    maxPageSize,
    customConversationInfo,
    service: firebaseInstance,
    formatMessage,
    onStartLoad,
    onLoadEnd
  });
  messagesRef.current = messages;

  // Clean up on unmount
  (0, _react.useEffect)(() => {
    return () => {
      chatDispatch?.((0, _reducer.clearConversation)());
    };
  }, [chatDispatch]);
  const onSend = (0, _react.useCallback)(async message => {
    const msg = message;
    if (!editingMessage && msg.text) onSendMessage?.(msg.text);
    if (editingMessage) {
      await updateMessage({
        ...editingMessage,
        text: msg.text
      });
      setEditingMessage(null);
    } else {
      const replyMsg = replyMessage ? {
        id: String(replyMessage.id || replyMessage._id || ''),
        text: replyMessage.text,
        userId: String(replyMessage.user?._id || ''),
        userName: replyMessage.user?.name || ''
      } : undefined;
      await sendMessage(msg, replyMsg);
      setReplyMessage(null);
    }
    setInputText('');
    if (timeoutMessageRef.current) clearTimeout(timeoutMessageRef.current);
    timeoutMessageRef.current = setTimeout(() => {
      sendMessageNotification?.();
    }, timeoutSendNotify);
  }, [sendMessage, updateMessage, editingMessage, replyMessage, sendMessageNotification, timeoutSendNotify, onSendMessage]);
  const changeUserConversationTyping = (0, _react.useCallback)((value, callback) => {
    if (firebaseInstance.conversationId) {
      firebaseInstance.setUserConversationTyping(value)?.then(callback);
    }
  }, [firebaseInstance]);
  const {
    handleTextChange
  } = (0, _hooks.useTypingIndicator)(enableTyping, changeUserConversationTyping, typingTimeoutSeconds);
  const onInputTextChanged = (0, _react.useCallback)(newText => {
    setInputText(newText);
    handleTextChange(newText);
  }, [handleTextChange]);
  const inputToolbar = (0, _react.useCallback)(composeProps => {
    if (renderComposer) return renderComposer(composeProps);
    return /*#__PURE__*/(0, _jsxRuntime.jsx)(_InputToolbar.default, {
      onSend: onSend,
      ...composeProps,
      ...inputToolbarProps,
      disableSendButton: inputToolbarProps?.disableSendButton || disableSendWhenOtherTyping && isTyping
    });
  }, [renderComposer, onSend, inputToolbarProps, disableSendWhenOtherTyping, isTyping]);
  const renderBubble = bubble => {
    const isMyLatestMessage = !Object.keys(bubble.nextMessage ?? {}).length && bubble.position === 'right';
    if (props.renderBubble) {
      const customBubble = props.renderBubble(bubble);
      if (messageStatusEnable && isMyLatestMessage) {
        return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
          children: [customBubble, /*#__PURE__*/(0, _jsxRuntime.jsx)(_MessageStatus.default, {
            userUnreadMessage: userUnreadMessage,
            customContainerStyle: props.customContainerStyle,
            customTextStyle: props.customTextStyle,
            unReadSentMessage: props.unReadSentMessage,
            unReadSeenMessage: props.unReadSeenMessage,
            customMessageStatus: props.customMessageStatus
          })]
        });
      }
      return customBubble;
    }
    return /*#__PURE__*/(0, _jsxRuntime.jsx)(_bubble.CustomBubble, {
      bubbleMessage: bubble,
      onSelectedMessage: () => {
        //TODO: handle image/video press
      },
      onSelectImgVideoUrl: setImgVideoUrl,
      customImageVideoBubbleProps: customImageVideoBubbleProps,
      position: bubble.position,
      userUnreadMessage: userUnreadMessage,
      customContainerStyle: props.customContainerStyle,
      customTextStyle: props.customTextStyle,
      unReadSentMessage: props.unReadSentMessage,
      unReadSeenMessage: props.unReadSeenMessage,
      customMessageStatus: props.customMessageStatus,
      messageStatusEnable: messageStatusEnable,
      bubbleMessageProps: bubbleMessageProps
    });
  };
  const headerHeight = (0, _elements.useHeaderHeight)();
  const onLongPressMessage = (0, _react.useCallback)((_context, message) => {
    // Only allow editing confirmed messages (Firestore id present), owned by current user, not yet seen
    if (enableEditMessage && message.id && message.user._id === userInfo?.id && message.status !== _interfaces.MessageStatus.seen) {
      setEditingMessage(message);
      setInputText(message.text);
      setReplyMessage(null);
    }
  }, [userInfo?.id, enableEditMessage]);
  const renderAccessory = (0, _react.useCallback)(() => {
    if (!editingMessage) return null;
    return /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
      style: styles.editingBanner,
      children: /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: styles.editingBannerContent,
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: styles.editingIndicator
        }), /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
          style: styles.editingTextContainer,
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: styles.editingTitle,
            children: "Editing Message"
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: styles.editingMessageText,
            numberOfLines: 1,
            children: editingMessage.text
          })]
        }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Pressable, {
          onPress: () => {
            setEditingMessage(null);
            setInputText('');
          },
          style: styles.closeButton,
          children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
            style: styles.closeButtonText,
            children: "\u2715"
          })
        })]
      })
    });
  }, [editingMessage]);
  if (isLoadingMessages) {
    return /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
      style: [styles.container, _reactNative.StyleSheet.flatten(style)],
      children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_MessageSkeleton.default, {})
    });
  }
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
    style: [styles.container, _reactNative.StyleSheet.flatten(style)],
    children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNativeGiftedChat.GiftedChat, {
      messagesContainerStyle: styles.messagesContainer,
      messages: messages,
      onSend: msgs => onSend(msgs[0]),
      user: {
        _id: userInfo?.id || '',
        ...userInfo
      },
      keyboardAvoidingViewProps: {
        keyboardVerticalOffset: _reactNative.Platform.OS === 'ios' ? headerHeight : 0,
        ...props.keyboardAvoidingViewProps
      },
      loadEarlierMessagesProps: {
        isAvailable: hasMoreMessages,
        isLoading: isLoadingEarlier,
        onPress: loadEarlier
      },
      renderComposer: inputToolbar,
      isTyping: isTyping,
      ...props,
      isScrollToBottomEnabled: true,
      scrollToBottomComponent: () => /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
        style: styles.scrollToBottomBtn,
        children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: styles.scrollToBottomIcon
        })
      }),
      renderBubble: renderBubble,
      reply: {
        swipe: {
          isEnabled: enableReplyMessage,
          direction: 'left',
          onSwipe: setReplyMessage
        },
        message: replyMessage,
        onClear: () => setReplyMessage(null),
        onPress: msg => scrollToMessage(msg._id),
        messageStyle: {
          containerStyleLeft: styles.replyContainerLeft,
          containerStyleRight: styles.replyContainerRight,
          textStyleLeft: styles.replyTextLeft,
          textStyleRight: styles.replyTextRight,
          ...props.reply?.messageStyle
        },
        previewStyle: {
          containerStyle: {
            backgroundColor: '#E9E9EB'
          },
          ...props.reply?.previewStyle
        },
        ...props.reply
      },
      onLongPressMessage: onLongPressMessage,
      text: inputText,
      textInputProps: {
        ...props.textInputProps,
        onChangeText: onInputTextChanged
      },
      messagesContainerRef: messagesContainerRef,
      renderAccessory: renderAccessory
    }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_SelectedImage.default, {
      imageUrl: isImgVideoUrl,
      onClose: () => setImgVideoUrl('')
    }), children?.({
      onSend
    })]
  });
};
exports.ChatScreen = ChatScreen;
const styles = _reactNative.StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5'
  },
  messagesContainer: {
    backgroundColor: '#F5F5F5'
  },
  editingBanner: {
    height: 60,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15
  },
  editingBannerContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  },
  editingIndicator: {
    width: 4,
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 2,
    marginRight: 10
  },
  editingTextContainer: {
    flex: 1,
    justifyContent: 'center'
  },
  editingTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 2
  },
  editingMessageText: {
    fontSize: 14,
    color: '#666'
  },
  closeButton: {
    padding: 8,
    marginLeft: 10
  },
  closeButtonText: {
    fontSize: 20,
    color: '#999',
    fontWeight: '300'
  },
  replyContainerLeft: {
    backgroundColor: '#0084FF',
    borderRightWidth: 3,
    borderRightColor: '#222222',
    marginLeft: 4,
    marginTop: 4
  },
  replyContainerRight: {
    backgroundColor: '#E9E9EB',
    borderLeftWidth: 3,
    borderLeftColor: '#222222',
    marginRight: 4,
    marginTop: 4
  },
  replyTextLeft: {
    color: '#E9E9EB',
    fontSize: 13,
    lineHeight: 18
  },
  replyTextRight: {
    color: '#222222',
    fontSize: 13,
    lineHeight: 18
  },
  scrollToBottomBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4
  },
  scrollToBottomIcon: {
    width: 10,
    height: 10,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#007AFF',
    transform: [{
      rotate: '45deg'
    }],
    marginTop: -4
  }
});