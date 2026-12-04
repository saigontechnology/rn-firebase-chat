"use strict";

import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { LazyVideo } from '../LazyVideo';
import { formatTime } from '../../../utilities';
import CustomSlider from '../slider';
import Images from '../../../asset';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const {
  height,
  width
} = Dimensions.get('window');
export const VideoPlayer = ({
  videoUri,
  customSlider
}) => {
  const [paused, setPaused] = useState(true);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const videoRef = useRef(null);
  const handleLoad = meta => {
    setDuration(meta.duration);
  };
  const handleProgress = progress => {
    setCurrentTime(progress.currentTime);
  };
  const togglePlayPause = () => {
    setPaused(prev => !prev);
  };
  const handleSlide = value => {
    if (videoRef.current) {
      videoRef.current?.resume();
      videoRef.current.seek(value);
      setCurrentTime(value);
    }
  };
  const onEnd = () => {
    setCurrentTime(0);
    setPaused(true);
    videoRef.current?.seek(0);
    videoRef.current?.pause();
  };
  const onSlideMove = () => {
    videoRef.current?.pause();
  };
  const renderSlider = () => {
    return /*#__PURE__*/_jsxs(View, {
      style: styles.controls,
      children: [/*#__PURE__*/_jsx(TouchableOpacity, {
        style: styles.overlayButton,
        onPress: togglePlayPause,
        children: /*#__PURE__*/_jsx(Image, {
          source: paused ? Images.playWhiteIcon : Images.pauseWhiteIcon,
          style: styles.image
        })
      }), /*#__PURE__*/_jsx(Text, {
        style: styles.time,
        children: formatTime(currentTime)
      }), /*#__PURE__*/_jsx(CustomSlider, {
        duration: duration,
        currentTime: currentTime,
        onSlideRelease: handleSlide,
        onSlideMove: onSlideMove
      }), /*#__PURE__*/_jsx(Text, {
        style: styles.time,
        children: formatTime(duration)
      })]
    });
  };
  return /*#__PURE__*/_jsxs(View, {
    style: styles.container,
    children: [/*#__PURE__*/_jsx(LazyVideo, {
      ref: videoRef,
      source: {
        uri: videoUri
      },
      style: styles.video,
      paused: paused,
      onLoad: handleLoad,
      onProgress: handleProgress,
      resizeMode: "contain",
      onEnd: onEnd
    }), customSlider ? customSlider(currentTime, duration, paused, videoRef.current) : renderSlider()]
  });
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black'
  },
  video: {
    flex: 1,
    width: width,
    height: height
  },
  overlayButton: {
    // position: 'absolute',
  },
  controls: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center'
  },
  time: {
    color: 'white',
    marginHorizontal: 5
  },
  sliderContainer: {
    flex: 1,
    height: 20,
    justifyContent: 'center'
  },
  sliderTrack: {
    height: 4,
    backgroundColor: 'gray',
    borderRadius: 2
  },
  sliderThumb: {
    width: 20,
    height: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    position: 'absolute'
  },
  image: {
    width: 30,
    height: 30,
    tintColor: 'white'
  }
});