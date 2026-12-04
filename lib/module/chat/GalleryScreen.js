"use strict";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FirestoreServices } from '../services/firebase';
import { MessageTypes } from '../interfaces';
import { GalleryType } from '../interfaces/gallery';
import { SelectedViewModal, ThumbnailVideoPlayer } from './components/camera';
import { CustomImage } from './components/CustomImage';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const {
  width
} = Dimensions.get('window');
export const GalleryScreen = ({
  renderCustomHeader,
  renderCustomMedia,
  renderCustomFile,
  renderCustomLink,
  iconCloseModal,
  customSlider,
  headerStyle,
  tabStyle,
  activeTabStyle,
  tabTextStyle,
  activeTabTextStyle,
  tabIndicatorStyle,
  containerStyle
}) => {
  const [activeTab, setActiveTab] = useState(GalleryType.MEDIA);
  const [media, setMedia] = useState([]);
  const firebaseInstance = useRef(FirestoreServices.getInstance()).current;
  const [mediaSelected, setMediaSelected] = useState();
  useEffect(() => {
    if (activeTab === GalleryType.MEDIA) {
      const loadImages = async () => {
        const urls = await firebaseInstance.getMediaFilesByConversationId();
        setMedia(urls);
      };
      loadImages();
    }
  }, [activeTab, firebaseInstance]);
  const renderImage = useCallback(({
    item,
    index
  }) => {
    if (renderCustomMedia) return renderCustomMedia({
      item,
      index
    });
    return /*#__PURE__*/_jsx(TouchableOpacity, {
      onPress: () => setMediaSelected(item),
      children: item.type === MessageTypes.video ? /*#__PURE__*/_jsx(ThumbnailVideoPlayer, {
        videoUrl: item.path
      }) : /*#__PURE__*/_jsx(CustomImage, {
        source: {
          uri: item.path
        },
        style: styles.image
      })
    });
  }, [renderCustomMedia]);
  const renderHeader = useCallback(() => {
    if (renderCustomHeader) return renderCustomHeader();
    return /*#__PURE__*/_jsx(View, {
      style: [styles.tabContainer, headerStyle],
      children: [GalleryType.MEDIA, GalleryType.FILE, GalleryType.LINK].map(tab => /*#__PURE__*/_jsxs(TouchableOpacity, {
        style: [styles.tab, tabStyle, activeTab === tab && activeTabStyle],
        onPress: () => setActiveTab(tab),
        children: [/*#__PURE__*/_jsx(Text, {
          style: [styles.tabText, tabTextStyle, activeTab === tab && styles.activeTabText || activeTabTextStyle],
          children: tab.toUpperCase()
        }), activeTab === tab && /*#__PURE__*/_jsx(View, {
          style: [styles.tabIndicator, tabIndicatorStyle]
        })]
      }, tab))
    });
  }, [activeTab, activeTabStyle, activeTabTextStyle, headerStyle, renderCustomHeader, tabIndicatorStyle, tabStyle, tabTextStyle]);
  const renderContent = useCallback(() => {
    switch (activeTab) {
      case GalleryType.MEDIA:
        return /*#__PURE__*/_jsxs(View, {
          children: [/*#__PURE__*/_jsx(FlatList, {
            data: media,
            renderItem: renderImage,
            keyExtractor: item => item.id,
            numColumns: 3
          }), /*#__PURE__*/_jsx(SelectedViewModal, {
            url: mediaSelected?.path,
            type: mediaSelected?.type,
            onClose: () => setMediaSelected(undefined),
            iconClose: iconCloseModal,
            customSlider: customSlider
          })]
        });
      case GalleryType.FILE:
        if (renderCustomFile) return renderCustomFile();
        return /*#__PURE__*/_jsx(View, {
          style: styles.centeredView,
          children: /*#__PURE__*/_jsx(Text, {
            children: "No Files Available"
          })
        });
      case GalleryType.LINK:
        if (renderCustomLink) return renderCustomLink();
        return /*#__PURE__*/_jsx(View, {
          style: styles.centeredView,
          children: /*#__PURE__*/_jsx(Text, {
            children: "No Links Available"
          })
        });
      default:
        return null;
    }
  }, [activeTab, customSlider, iconCloseModal, media, mediaSelected?.path, mediaSelected?.type, renderCustomFile, renderCustomLink, renderImage]);
  return /*#__PURE__*/_jsxs(SafeAreaView, {
    style: [styles.container, StyleSheet.flatten(containerStyle)],
    edges: ['bottom'],
    children: [renderHeader(), renderContent()]
  });
};
const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd'
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    position: 'relative'
  },
  tabText: {
    color: '#8888',
    fontSize: 16
  },
  activeTabText: {
    color: 'black'
  },
  activeTab: {},
  tabIndicator: {
    position: 'absolute',
    bottom: -1,
    height: 2,
    width: '100%',
    backgroundColor: 'gray'
  },
  image: {
    width: width / 3,
    height: width / 3,
    margin: 1
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
});