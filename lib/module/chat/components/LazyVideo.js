"use strict";

import React, { forwardRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
import { jsx as _jsx } from "react/jsx-runtime";
let VideoComponent = null;
let videoLoadAttempted = false;
const loadVideoComponent = () => {
  if (VideoComponent) return VideoComponent;
  if (videoLoadAttempted) return null;
  videoLoadAttempted = true;
  try {
    VideoComponent = require('react-native-video').default;
    return VideoComponent;
  } catch {
    console.warn('react-native-video is not installed. Video playback is unavailable. ' + 'Install it with: yarn add react-native-video');
    return null;
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const LazyVideo = /*#__PURE__*/forwardRef((props, ref) => {
  const Video = loadVideoComponent();
  if (!Video) {
    return /*#__PURE__*/_jsx(View, {
      style: [props.style, styles.placeholder],
      children: /*#__PURE__*/_jsx(Text, {
        style: styles.placeholderText,
        children: "Video not available"
      })
    });
  }
  return /*#__PURE__*/_jsx(Video, {
    ref: ref,
    ...props
  });
});
const styles = StyleSheet.create({
  placeholder: {
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center'
  },
  placeholderText: {
    color: '#fff',
    fontSize: 14
  }
});