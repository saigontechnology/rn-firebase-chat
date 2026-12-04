"use strict";

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { jsx as _jsx } from "react/jsx-runtime";
const MessageStatus = ({
  userUnreadMessage,
  customContainerStyle,
  customTextStyle,
  unReadSentMessage = 'Sent',
  unReadSeenMessage = 'Seen',
  customMessageStatus
}) => {
  return customMessageStatus ? customMessageStatus(userUnreadMessage) : /*#__PURE__*/_jsx(View, {
    style: [styles.statusContainer, customContainerStyle],
    children: /*#__PURE__*/_jsx(Text, {
      style: [styles.statusText, customTextStyle],
      children: userUnreadMessage ? unReadSentMessage : unReadSeenMessage
    })
  });
};
const styles = StyleSheet.create({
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
export default MessageStatus;