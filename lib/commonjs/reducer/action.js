"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.updateConversation = exports.setListConversation = exports.setConversation = exports.clearConversation = exports.ChatActionKind = void 0;
let ChatActionKind = exports.ChatActionKind = /*#__PURE__*/function (ChatActionKind) {
  ChatActionKind["SET_LIST_CONVERSATION"] = "SET_LIST_CONVERSATION";
  ChatActionKind["SET_CONVERSATION"] = "SET_CONVERSATION";
  ChatActionKind["CLEAR_CONVERSATION"] = "CLEAR_CONVERSATION";
  ChatActionKind["UPDATE_CONVERSATION"] = "UPDATE_CONVERSATION";
  return ChatActionKind;
}({});
const setListConversation = payload => ({
  type: ChatActionKind.SET_LIST_CONVERSATION,
  payload
});
exports.setListConversation = setListConversation;
const setConversation = payload => ({
  type: ChatActionKind.SET_CONVERSATION,
  payload
});
exports.setConversation = setConversation;
const clearConversation = () => ({
  type: ChatActionKind.CLEAR_CONVERSATION
});
exports.clearConversation = clearConversation;
const updateConversation = payload => ({
  type: ChatActionKind.UPDATE_CONVERSATION,
  payload
});
exports.updateConversation = updateConversation;