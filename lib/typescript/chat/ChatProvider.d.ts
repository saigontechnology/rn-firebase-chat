import React, { Dispatch, PropsWithChildren } from 'react';
import type { IChatContext } from '../interfaces';
import { type ChatAction, type ChatState } from '../reducer';
type ChatProviderProps = Omit<IChatContext, 'chatState' | 'chatDispatch'> & {
    chatState?: ChatState;
    chatDispatch?: Dispatch<ChatAction>;
} & PropsWithChildren;
export declare const ChatContext: React.Context<IChatContext>;
export declare const ChatProvider: React.FC<ChatProviderProps>;
export {};
