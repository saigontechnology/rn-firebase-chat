import type { ConversationProps } from '../interfaces';
export declare enum ChatActionKind {
    SET_LIST_CONVERSATION = "SET_LIST_CONVERSATION",
    SET_CONVERSATION = "SET_CONVERSATION",
    CLEAR_CONVERSATION = "CLEAR_CONVERSATION",
    UPDATE_CONVERSATION = "UPDATE_CONVERSATION"
}
export declare const setListConversation: (payload: ConversationProps[]) => {
    type: ChatActionKind;
    payload: ConversationProps[];
};
export declare const setConversation: (payload: ConversationProps) => {
    type: ChatActionKind;
    payload: ConversationProps;
};
export declare const clearConversation: () => {
    type: ChatActionKind;
};
export declare const updateConversation: (payload: ConversationProps) => {
    type: ChatActionKind;
    payload: ConversationProps;
};
