"use strict";

import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LazyVideo } from '../LazyVideo';
import { formatTime } from '../../../utilities';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const {
  width
} = Dimensions.get('window');
export const ThumbnailVideoPlayer = ({
  videoUrl
}) => {
  const [duration, setDuration] = useState(0);
  const handleLoad = useCallback(meta => {
    setDuration(meta.duration);
  }, []);
  return /*#__PURE__*/_jsxs(View, {
    style: styles.container,
    children: [/*#__PURE__*/_jsx(LazyVideo, {
      source: {
        uri: videoUrl
      },
      style: styles.video,
      onLoad: handleLoad,
      resizeMode: "stretch",
      paused: true,
      controls: false
    }), /*#__PURE__*/_jsx(View, {
      style: styles.durationContainer,
      children: /*#__PURE__*/_jsx(Text, {
        style: styles.durationText,
        children: formatTime(duration)
      })
    })]
  });
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  video: {
    width: width / 3 - 5,
    height: width / 3
  },
  durationContainer: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 10,
    paddingVertical: 2,
    paddingHorizontal: 5
  },
  durationText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold'
  }
});