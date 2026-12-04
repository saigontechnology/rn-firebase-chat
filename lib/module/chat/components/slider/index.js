"use strict";

import React, { useCallback, useState } from 'react';
import { View, PanResponder, Animated, StyleSheet } from 'react-native';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const CustomSlider = ({
  duration,
  currentTime,
  onSlideRelease,
  onSlideStart,
  onSlideMove
}) => {
  const [sliderWidth, setSliderWidth] = useState(0);
  const getSliderPosition = useCallback(() => {
    if (duration === 0) {
      return 0;
    }
    return Math.round(currentTime / duration * sliderWidth);
  }, [currentTime, duration, sliderWidth]);
  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderGrant: () => {
      onSlideStart?.();
    },
    onPanResponderMove: (e, gestureState) => {
      onSlideMove?.(e, gestureState);
    },
    onPanResponderRelease: (e, gestureState) => {
      const newCalValue = Math.round(gestureState.dx / sliderWidth * duration) + currentTime;
      onSlideRelease(newCalValue);
    }
  });
  return /*#__PURE__*/_jsxs(View, {
    style: styles.sliderContainer,
    onLayout: event => {
      setSliderWidth(event.nativeEvent.layout.width - 20);
    },
    children: [/*#__PURE__*/_jsx(View, {
      style: styles.sliderTrack
    }), /*#__PURE__*/_jsx(Animated.View, {
      ...panResponder.panHandlers,
      style: [styles.sliderThumb, {
        transform: [{
          translateX: getSliderPosition()
        }]
      }]
    })]
  });
};
const styles = StyleSheet.create({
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
  }
});
export default CustomSlider;