import React from 'react';
interface VideoPlayerProps {
    videoUri: string;
    customSlider?: (currentTime: number, duration: number, paused: boolean, videoRef: unknown) => React.ReactNode;
}
export declare const VideoPlayer: React.FC<VideoPlayerProps>;
export {};
