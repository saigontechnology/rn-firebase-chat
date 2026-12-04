"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.chatReducer = void 0;
var _action = require("./action");
const chatReducer = (state, action) => {
  switch (action.type) {
    case _action.ChatActionKind.SET_LIST_CONVERSATION:
      return {
        ...state,
        listConversation: action.payload
      };
    case _action.ChatActionKind.SET_CONVERSATION:
      return {
        ...state,
        conversation: action.payload
      };
    case _action.ChatActionKind.CLEAR_CONVERSATION:
      return {
        ...state,
        conversation: undefined
      };
    case _action.ChatActionKind.UPDATE_CONVERSATION:
      {
        const message = action.payload;
        const isExistID = state.listConversation?.some(item => item.id === message.id);
        if (!isExistID) {
          return {
            ...state,
            listConversation: [message, ...(state.listConversation || [])]
          };
        }
        const newListConversation = state.listConversation?.map(item => item.id === message.id ? message : item).sort((a, b) => b.updatedAt - a.updatedAt);
        return {
          ...state,
          listConversation: newListConversation
        };
      }
  }
};
exports.chatReducer = chatReducer;