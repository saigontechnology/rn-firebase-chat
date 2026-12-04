import React from 'react';
import { StyleProp, ViewStyle, TextStyle, ImageStyle, TextInputProps } from 'react-native';
export interface ISearchBarProps extends Omit<TextInputProps, 'style'> {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    containerStyle?: StyleProp<ViewStyle>;
    inputStyle?: StyleProp<TextStyle>;
    renderLeftSearchIcon?: () => React.ReactNode;
    clearIconStyle?: StyleProp<ImageStyle>;
    clearIcon?: string;
    showClearButton?: boolean;
    onClear?: () => void;
}
export declare const SearchBar: React.FC<ISearchBarProps>;
export default SearchBar;
