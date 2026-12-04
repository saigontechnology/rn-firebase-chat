"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ListConversationScreen = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _reactNativeSafeAreaContext = require("react-native-safe-area-context");
var _ConversationItem = require("./components/ConversationItem");
var _SearchBar = require("./components/SearchBar");
var _hooks = require("../hooks");
var _reducer = require("../reducer");
var _selectors = require("../reducer/selectors");
var _firebase = require("../services/firebase");
var _firebaseChatShared = require("@saigontechnology/firebase-chat-shared");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const ListConversationScreen = ({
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
  } = (0, _hooks.useChatContext)();
  const listConversation = (0, _hooks.useChatSelector)(_selectors.getListConversation) ?? [];
  const firebaseInstance = (0, _react.useRef)(_firebase.FirestoreServices.getInstance()).current;
  const onSelect = (0, _react.useCallback)(item => {
    chatDispatch?.((0, _reducer.setConversation)(item));
    onPress?.(item);
  }, [chatDispatch, onPress]);
  const {
    data,
    searchText,
    setSearchText,
    isSearching,
    handleConversationPressed
  } = (0, _firebaseChatShared.useListConversation)({
    listConversation,
    service: firebaseInstance,
    hasSearchBar,
    searchDebounceDelay,
    onSelect
  });
  const renderItem = (0, _react.useCallback)(({
    item,
    index
  }) => {
    if (renderCustomItem) return renderCustomItem({
      item,
      index
    });
    return /*#__PURE__*/(0, _jsxRuntime.jsx)(_ConversationItem.ConversationItem, {
      data: item,
      onPress: handleConversationPressed,
      ...(conversationItemProps ?? {}),
      userInfo: userInfo
    });
  }, [conversationItemProps, handleConversationPressed, renderCustomItem, userInfo]);
  const defaultLoadingIndicator = () => /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.View, {
    style: styles.loadingContainer,
    children: /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
      size: "small",
      color: "#999"
    })
  });
  return /*#__PURE__*/(0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaView, {
    style: styles.container,
    edges: ['bottom'],
    children: [hasSearchBar && /*#__PURE__*/(0, _jsxRuntime.jsx)(_SearchBar.SearchBar, {
      value: searchText,
      onChangeText: setSearchText,
      placeholder: searchPlaceholder,
      containerStyle: searchBarContainerStyle,
      inputStyle: searchBarInputStyle,
      clearIconStyle: searchBarClearIconStyle,
      ...searchBarProps
    }), isSearching ? (renderLoadingIndicator ?? defaultLoadingIndicator)() : null, /*#__PURE__*/(0, _jsxRuntime.jsx)(_reactNative.FlatList, {
      contentContainerStyle: [styles.contentContainer, contentContainerStyle],
      keyExtractor: (item, index) => item.id || index.toString(),
      data: data,
      renderItem: renderItem,
      ...flatListProps
    })]
  });
};
exports.ListConversationScreen = ListConversationScreen;
const styles = _reactNative.StyleSheet.create({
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