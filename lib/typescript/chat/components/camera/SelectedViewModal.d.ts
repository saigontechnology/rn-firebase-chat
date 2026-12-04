import React from 'react';
import { ImageRequireSource } from 'react-native';
interface SelectedViewModalProps {
    url?: string;
    type?: string;
    onClose: () => void;
    iconClose?: ImageRequireSource;
    customSlider?: (currentTime: number, duration: number, paused: boolean, videoRef: unknown) => React.ReactNode;
}
export declare const SelectedViewModal: React.FC<SelectedViewModalProps>;
export {};
