"use strict";

/**
 * Created by NL on 01/07/21.
 */
import React, { useMemo, useCallback } from 'react';
import { Text, StyleSheet, View, TouchableOpacity, Image } from 'react-native';
import { MessageTypes } from '../../interfaces';
import { randomColor, formatConversationTime } from '../../utilities';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const ConversationItem = ({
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
  const Avatar = CustomImage ?? Image;
  const isGroup = (data.members ?? []).length > 2;
  const partnerId = isGroup ? '' : (data.members ?? []).find(m => m !== userInfo?.id) ?? '';
  const displayName = isGroup ? data.name ?? '' : data.names?.[partnerId] ?? '';
  const backgroundColor = useMemo(() => {
    if (!data.image) return randomColor(displayName);
    return undefined;
  }, [data.image, displayName]);
  const getInitialsChat = useCallback(type => {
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
      case MessageTypes.text:
        return text;
      case MessageTypes.image:
        return `${senderInfo} Photo`;
      case MessageTypes.video:
        return `${senderInfo} Video`;
      case MessageTypes.voice:
        return `${senderInfo} Voice`;
      default:
        return '';
    }
  }, [data, userInfo?.id]);
  const unReadBadge = useMemo(() => {
    const unReadValue = userInfo?.id ? Number(data.unRead?.[userInfo.id]) : 0;
    if (!unReadValue || unReadValue <= 0 || !isFinite(unReadValue)) {
      return null;
    }
    const label = unReadValue > 99 ? '99+' : String(unReadValue);
    return /*#__PURE__*/_jsx(View, {
      style: [styles.unReadWrapper, StyleSheet.flatten(unReadWrapperStyle)],
      children: /*#__PURE__*/_jsx(Text, {
        style: [styles.unReadText, StyleSheet.flatten(unReadStyle)],
        children: label
      })
    });
  }, [data.unRead, userInfo?.id, unReadWrapperStyle, unReadStyle]);
  return /*#__PURE__*/_jsx(TouchableOpacity, {
    onPress: () => onPress?.(data),
    style: [styles.container, StyleSheet.flatten(containerStyle)],
    children: /*#__PURE__*/_jsxs(View, {
      style: [styles.row, StyleSheet.flatten(wrapperStyle)],
      children: [/*#__PURE__*/_jsx(View, {
        style: styles.avatarContainer,
        children: /*#__PURE__*/_jsx(View, {
          style: [styles.avatarWrapper, {
            backgroundColor
          }],
          children: data.image ? /*#__PURE__*/_jsx(Avatar, {
            style: styles.avatar,
            source: {
              uri: data.image
            }
          }) : /*#__PURE__*/_jsx(Text, {
            style: styles.textAvatar,
            children: displayName[0]
          })
        })
      }), renderMessage ? renderMessage() : /*#__PURE__*/_jsxs(View, {
        style: styles.contentContainer,
        children: [/*#__PURE__*/_jsx(Text, {
          style: [styles.title, StyleSheet.flatten(titleStyle)],
          numberOfLines: 1,
          children: displayName
        }), /*#__PURE__*/_jsx(Text, {
          style: [styles.message, StyleSheet.flatten(lastMessageStyle)],
          numberOfLines: 1,
          children: getInitialsChat(data?.latestMessage?.type)
        })]
      }), /*#__PURE__*/_jsxs(View, {
        style: styles.rightColumn,
        children: [/*#__PURE__*/_jsx(Text, {
          style: styles.time,
          children: formatConversationTime(data.updatedAt)
        }), unReadBadge]
      })]
    })
  });
};
const styles = StyleSheet.create({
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