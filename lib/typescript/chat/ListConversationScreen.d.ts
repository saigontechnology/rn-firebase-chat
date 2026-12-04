import React from 'react';
import { FlatListProps, StyleProp, ViewStyle, TextStyle, ImageStyle } from 'react-native';
import { IConversationItemProps } from './components/ConversationItem';
import { ISearchBarProps } from './components/SearchBar';
import type { ConversationProps } from '../interfaces';
type ListItem = {
    item: ConversationProps;
    index: number;
};
export interface ISearchBarStyleProps {
    searchBarContainerStyle?: StyleProp<ViewStyle>;
    searchBarInputStyle?: StyleProp<TextStyle>;
    searchBarClearIconStyle?: StyleProp<ImageStyle>;
}
type ManagedFlatListProps = 'data' | 'renderItem' | 'keyExtractor';
export interface IListConversationProps extends ISearchBarStyleProps, Omit<FlatListProps<ConversationProps>, ManagedFlatListProps> {
    hasSearchBar?: boolean;
    searchPlaceholder?: string;
    searchDebounceDelay?: number;
    searchBarProps?: Omit<ISearchBarProps, 'value' | 'onChangeText'>;
    onPress?: (conversation: ConversationProps) => void;
    renderCustomItem?: ({ item, index }: ListItem) => React.JSX.Element | null;
    conversationItemProps?: Omit<IConversationItemProps, 'data' | 'onPress'>;
    renderLoadingIndicator?: () => React.JSX.Element;
}
export declare const ListConversationScreen: React.FC<IListConversationProps>;
export {};
