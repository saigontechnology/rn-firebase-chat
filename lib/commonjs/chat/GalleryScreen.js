"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GalleryScreen = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _reactNativeSafeAreaContext = require("react-native-safe-area-context");
var _firebase = require("../services/firebase");
var _interfaces = require("../interfaces");
var _gallery = require("../interfaces/gallery");
var _camera = require("./components/camera");
var _CustomImage = require("./components/CustomImage");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const {
  width
} = _reactNative.Dimensions.get('window');
const GalleryScreen = ({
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
  const [activeTab, setActiveTab] = (0, _react.useState)(_gallery.GalleryType.MEDIA);
  const [media, setMedia] = (0, _react.useState)([]);
  const firebaseInstance = (0, _react.useRef)(_firebase.FirestoreServices.getInstance()).current;
  const [mediaSelected, setMediaSelected] = (0, _react.useState)();
  (0, _react.useEffect)(() => {
    if (activeTab === _gallery.GalleryType.MEDIA) {
      const loadImages = async () => {
        const urls = await firebaseInstance.getMediaFilesByConversationId();
        setMedia(urls);
      };
      loadImages();
    }
  }, [activeTab, firebaseInstance]);
  const renderImage = (0, _react.useCallback)(({
    item,
    index
  }) => {
    if (renderCustomMedia) return renderCustomMedia({
      item,
      index
    });
    return /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.TouchableOpacity, {
      onPress: () => setMediaSelected(item),
      children: item.type === _interfaces.MessageTypes.video ? /*#__PURE__*/(0, _jsxRuntime.jsx)(_camera.ThumbnailVideoPlayer, {
        videoUrl: item.path
      }) : /*#__PURE__*/(0, _jsxRuntime.jsx)(_CustomImage.CustomImage, {
        source: {
          uri: item.path
        },
        style: styles.image
      })
    });
  }, [renderCustomMedia]);
  const renderHeader = (0, _react.useCallback)(() => {
    if (renderCustomHeader) return renderCustomHeader();
    return /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
      style: [styles.tabContainer, headerStyle],
      children: [_gallery.GalleryType.MEDIA, _gallery.GalleryType.FILE, _gallery.GalleryType.LINK].map(tab => /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.TouchableOpacity, {
        style: [styles.tab, tabStyle, activeTab === tab && activeTabStyle],
        onPress: () => setActiveTab(tab),
        children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
          style: [styles.tabText, tabTextStyle, activeTab === tab && styles.activeTabText || activeTabTextStyle],
          children: tab.toUpperCase()
        }), activeTab === tab && /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: [styles.tabIndicator, tabIndicatorStyle]
        })]
      }, tab))
    });
  }, [activeTab, activeTabStyle, activeTabTextStyle, headerStyle, renderCustomHeader, tabIndicatorStyle, tabStyle, tabTextStyle]);
  const renderContent = (0, _react.useCallback)(() => {
    switch (activeTab) {
      case _gallery.GalleryType.MEDIA:
        return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNative.View, {
          children: [/*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.FlatList, {
            data: media,
            renderItem: renderImage,
            keyExtractor: item => item.id,
            numColumns: 3
          }), /*#__PURE__*/(0, _jsxRuntime.jsx)(_camera.SelectedViewModal, {
            url: mediaSelected?.path,
            type: mediaSelected?.type,
            onClose: () => setMediaSelected(undefined),
            iconClose: iconCloseModal,
            customSlider: customSlider
          })]
        });
      case _gallery.GalleryType.FILE:
        if (renderCustomFile) return renderCustomFile();
        return /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: styles.centeredView,
          children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
            children: "No Files Available"
          })
        });
      case _gallery.GalleryType.LINK:
        if (renderCustomLink) return renderCustomLink();
        return /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
          style: styles.centeredView,
          children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.Text, {
            children: "No Links Available"
          })
        });
      default:
        return null;
    }
  }, [activeTab, customSlider, iconCloseModal, media, mediaSelected?.path, mediaSelected?.type, renderCustomFile, renderCustomLink, renderImage]);
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
    style: [styles.container, _reactNative.StyleSheet.flatten(containerStyle)],
    edges: ['bottom'],
    children: [renderHeader(), renderContent()]
  });
};
exports.GalleryScreen = GalleryScreen;
const styles = _reactNative.StyleSheet.create({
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