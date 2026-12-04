"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useChatSelector = exports.useChatContext = exports.useChat = void 0;
Object.defineProperty(exports, "useDebounce", {
  enumerable: true,
  get: function () {
    return _firebaseChatShared.useDebounce;
  }
});
Object.defineProperty(exports, "useTypingIndicator", {
  enumerable: true,
  get: function () {
    return _firebaseChatShared.useTypingIndicator;
  }
});
var _react = require("react");
var _ChatProvider = require("./chat/ChatProvider");
var _firebase = require("./services/firebase");
var _firebaseChatShared = require("@saigontechnology/firebase-chat-shared");
// Re-export platform-agnostic hooks from shared

const useChat = () => {
  const context = useChatContext();
  const firestoreServices = _firebase.FirestoreServices.getInstance();
  return {
    ...context,
    firestoreServices
  };
};
exports.useChat = useChat;
const useChatContext = () => {
  return (0, _react.useContext)(_ChatProvider.ChatContext);
};

/**
 * Custom hook to select a specific part of the chat state.
 * @param selector A function that takes the chat state and returns a specific part of it.
 * @returns The part of the chat state selected by the selector function.
 */
exports.useChatContext = useChatContext;
const useChatSelector = selector => {
  const {
    chatState
  } = useChatContext();
  return selector(chatState);
};
exports.useChatSelector = useChatSelector;