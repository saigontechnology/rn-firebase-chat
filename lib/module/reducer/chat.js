"use strict";

import { ChatActionKind } from './action';
export const chatReducer = (state, action) => {
  switch (action.type) {
    case ChatActionKind.SET_LIST_CONVERSATION:
      return {
        ...state,
        listConversation: action.payload
      };
    case ChatActionKind.SET_CONVERSATION:
      return {
        ...state,
        conversation: action.payload
      };
    case ChatActionKind.CLEAR_CONVERSATION:
      return {
        ...state,
        conversation: undefined
      };
    case ChatActionKind.UPDATE_CONVERSATION:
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