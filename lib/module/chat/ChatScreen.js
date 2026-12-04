"use strict";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, View, Text, Pressable } from 'react-native';
import { useHeaderHeight } from '@react-navigation/elements';
import { GiftedChat } from 'react-native-gifted-chat';
import MessageStatusView from './components/MessageStatus';
import { FirestoreServices } from '../services/firebase';
import { MessageStatus } from '../interfaces';
import { formatMessageData } from '../utilities';
import SelectedImageModal from './components/SelectedImage';
import MessageSkeleton from './components/MessageSkeleton';
import { CustomBubble } from './components/bubble';
import { clearConversation } from '../reducer';
import { DEFAULT_CLEAR_SEND_NOTIFICATION, DEFAULT_TYPING_TIMEOUT_SECONDS } from '../constants';
import { useChatContext, useChatSelector, useTypingIndicator } from '../hooks';
import { getConversation } from '../reducer/selectors';
import InputToolbar from './components/InputToolbar';
import { useChatScreen } from '@saigontechnology/firebase-chat-shared';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const ChatScreen = ({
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
  timeoutSendNotify = DEFAULT_CLEAR_SEND_NOTIFICATION,
  enableTyping = true,
  typingTimeoutSeconds = DEFAULT_TYPING_TIMEOUT_SECONDS,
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
  } = useChatContext();
  const conversation = useChatSelector(getConversation);
  const firebaseInstance = useRef(FirestoreServices.getInstance()).current;
  const timeoutMessageRef = useRef(null);
  const [isImgVideoUrl, setImgVideoUrl] = useState('');
  const [replyMessage, setReplyMessage] = useState(null);
  const [editingMessage, setEditingMessage] = useState(null);
  const [inputText, setInputText] = useState('');
  const messagesContainerRef = useRef(null);
  const messagesRef = useRef([]);
  const scrollToMessage = useCallback(messageId => {
    const index = messagesRef.current.findIndex(m => m._id === messageId);
    if (index >= 0) {
      messagesContainerRef.current?.scrollToIndex?.({
        index
      });
    }
  }, []);

  /** RN-specific formatMessage: decrypts + adds GiftedChat fields (_id, user, createdAt). */
  const formatMessage = useCallback(raw => {
    const userInfo_ = userInfo ?? {
      id: '',
      name: '',
      avatar: ''
    };
    const partner = firebaseInstance.partners?.[raw.senderId];
    const sender = raw.senderId === userInfo_?.id ? userInfo_ : partner ?? userInfo_;
    return formatMessageData(raw, sender, firebaseInstance.regexBlacklist, firebaseInstance.encryptKey, firebaseInstance.decryptFunctionProp);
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
  } = useChatScreen({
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
  useEffect(() => {
    return () => {
      chatDispatch?.(clearConversation());
    };
  }, [chatDispatch]);
  const onSend = useCallback(async message => {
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
  const changeUserConversationTyping = useCallback((value, callback) => {
    if (firebaseInstance.conversationId) {
      firebaseInstance.setUserConversationTyping(value)?.then(callback);
    }
  }, [firebaseInstance]);
  const {
    handleTextChange
  } = useTypingIndicator(enableTyping, changeUserConversationTyping, typingTimeoutSeconds);
  const onInputTextChanged = useCallback(newText => {
    setInputText(newText);
    handleTextChange(newText);
  }, [handleTextChange]);
  const inputToolbar = useCallback(composeProps => {
    if (renderComposer) return renderComposer(composeProps);
    return /*#__PURE__*/_jsx(InputToolbar, {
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
        return /*#__PURE__*/_jsxs(View, {
          children: [customBubble, /*#__PURE__*/_jsx(MessageStatusView, {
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
    return /*#__PURE__*/_jsx(CustomBubble, {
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
  const headerHeight = useHeaderHeight();
  const onLongPressMessage = useCallback((_context, message) => {
    // Only allow editing confirmed messages (Firestore id present), owned by current user, not yet seen
    if (enableEditMessage && message.id && message.user._id === userInfo?.id && message.status !== MessageStatus.seen) {
      setEditingMessage(message);
      setInputText(message.text);
      setReplyMessage(null);
    }
  }, [userInfo?.id, enableEditMessage]);
  const renderAccessory = useCallback(() => {
    if (!editingMessage) return null;
    return /*#__PURE__*/_jsx(View, {
      style: styles.editingBanner,
      children: /*#__PURE__*/_jsxs(View, {
        style: styles.editingBannerContent,
        children: [/*#__PURE__*/_jsx(View, {
          style: styles.editingIndicator
        }), /*#__PURE__*/_jsxs(View, {
          style: styles.editingTextContainer,
          children: [/*#__PURE__*/_jsx(Text, {
            style: styles.editingTitle,
            children: "Editing Message"
          }), /*#__PURE__*/_jsx(Text, {
            style: styles.editingMessageText,
            numberOfLines: 1,
            children: editingMessage.text
          })]
        }), /*#__PURE__*/_jsx(Pressable, {
          onPress: () => {
            setEditingMessage(null);
            setInputText('');
          },
          style: styles.closeButton,
          children: /*#__PURE__*/_jsx(Text, {
            style: styles.closeButtonText,
            children: "\u2715"
          })
        })]
      })
    });
  }, [editingMessage]);
  if (isLoadingMessages) {
    return /*#__PURE__*/_jsx(View, {
      style: [styles.container, StyleSheet.flatten(style)],
      children: /*#__PURE__*/_jsx(MessageSkeleton, {})
    });
  }
  return /*#__PURE__*/_jsxs(View, {
    style: [styles.container, StyleSheet.flatten(style)],
    children: [/*#__PURE__*/_jsx(GiftedChat, {
      messagesContainerStyle: styles.messagesContainer,
      messages: messages,
      onSend: msgs => onSend(msgs[0]),
      user: {
        _id: userInfo?.id || '',
        ...userInfo
      },
      keyboardAvoidingViewProps: {
        keyboardVerticalOffset: Platform.OS === 'ios' ? headerHeight : 0,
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
      scrollToBottomComponent: () => /*#__PURE__*/_jsx(View, {
        style: styles.scrollToBottomBtn,
        children: /*#__PURE__*/_jsx(View, {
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
    }), /*#__PURE__*/_jsx(SelectedImageModal, {
      imageUrl: isImgVideoUrl,
      onClose: () => setImgVideoUrl('')
    }), children?.({
      onSend
    })]
  });
};
const styles = StyleSheet.create({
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