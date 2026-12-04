"use strict";

export let ChatActionKind = /*#__PURE__*/function (ChatActionKind) {
  ChatActionKind["SET_LIST_CONVERSATION"] = "SET_LIST_CONVERSATION";
  ChatActionKind["SET_CONVERSATION"] = "SET_CONVERSATION";
  ChatActionKind["CLEAR_CONVERSATION"] = "CLEAR_CONVERSATION";
  ChatActionKind["UPDATE_CONVERSATION"] = "UPDATE_CONVERSATION";
  return ChatActionKind;
}({});
export const setListConversation = payload => ({
  type: ChatActionKind.SET_LIST_CONVERSATION,
  payload
});
export const setConversation = payload => ({
  type: ChatActionKind.SET_CONVERSATION,
  payload
});
export const clearConversation = () => ({
  type: ChatActionKind.CLEAR_CONVERSATION
});
export const updateConversation = payload => ({
  type: ChatActionKind.UPDATE_CONVERSATION,
  payload
});