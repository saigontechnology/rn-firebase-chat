"use strict";

import React, { useCallback, useRef } from 'react';
import { FlatList, StyleSheet, View, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ConversationItem } from './components/ConversationItem';
import { SearchBar } from './components/SearchBar';
import { useChatContext, useChatSelector } from '../hooks';
import { setConversation } from '../reducer';
import { getListConversation } from '../reducer/selectors';
import { FirestoreServices } from '../services/firebase';
import { useListConversation } from '@saigontechnology/firebase-chat-shared';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const ListConversationScreen = ({
  hasSearchBar = false,
  searchPlaceholder = 'Search conversations...',
  searchDebounceDelay = 300,
  searchBarProps,
  searchBarContainerStyle,
  searchBarInputStyle,
  searchBarClearIconStyle,
  onPress,
  renderCustomItem,
  conversationItemProps,
  renderLoadingIndicator,
  contentContainerStyle,
  ...flatListProps
}) => {
  const {
    chatDispatch,
    userInfo
  } = useChatContext();
  const listConversation = useChatSelector(getListConversation) ?? [];
  const firebaseInstance = useRef(FirestoreServices.getInstance()).current;
  const onSelect = useCallback(item => {
    chatDispatch?.(setConversation(item));
    onPress?.(item);
  }, [chatDispatch, onPress]);
  const {
    data,
    searchText,
    setSearchText,
    isSearching,
    handleConversationPressed
  } = useListConversation({
    listConversation,
    service: firebaseInstance,
    hasSearchBar,
    searchDebounceDelay,
    onSelect
  });
  const renderItem = useCallback(({
    item,
    index
  }) => {
    if (renderCustomItem) return renderCustomItem({
      item,
      index
    });
    return /*#__PURE__*/_jsx(ConversationItem, {
      data: item,
      onPress: handleConversationPressed,
      ...(conversationItemProps ?? {}),
      userInfo: userInfo
    });
  }, [conversationItemProps, handleConversationPressed, renderCustomItem, userInfo]);
  const defaultLoadingIndicator = () => /*#__PURE__*/_jsx(View, {
    style: styles.loadingContainer,
    children: /*#__PURE__*/_jsx(ActivityIndicator, {
      size: "small",
      color: "#999"
    })
  });
  return /*#__PURE__*/_jsxs(SafeAreaView, {
    style: styles.container,
    edges: ['bottom'],
    children: [hasSearchBar && /*#__PURE__*/_jsx(SearchBar, {
      value: searchText,
      onChangeText: setSearchText,
      placeholder: searchPlaceholder,
      containerStyle: searchBarContainerStyle,
      inputStyle: searchBarInputStyle,
      clearIconStyle: searchBarClearIconStyle,
      ...searchBarProps
    }), isSearching ? (renderLoadingIndicator ?? defaultLoadingIndicator)() : null, /*#__PURE__*/_jsx(FlatList, {
      contentContainerStyle: [styles.contentContainer, contentContainerStyle],
      keyExtractor: (item, index) => item.id || index.toString(),
      data: data,
      renderItem: renderItem,
      ...flatListProps
    })]
  });
};
const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  loadingContainer: {
    paddingVertical: 10,
    alignItems: 'center'
  },
  contentContainer: {
    paddingTop: 15
  }
});