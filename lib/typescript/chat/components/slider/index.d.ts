import React from 'react';
import { GestureResponderEvent, PanResponderGestureState } from 'react-native';
interface CustomSliderProps {
    duration: number;
    currentTime: number;
    onSlideRelease: (value: number) => void;
    onSlideStart?: () => void;
    onSlideMove?: (e: GestureResponderEvent, gestureState: PanResponderGestureState) => void;
}
declare const CustomSlider: React.FC<CustomSliderProps>;
export default CustomSlider;
