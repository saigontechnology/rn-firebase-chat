"use strict";

import React, { createContext, useEffect, useLayoutEffect, useReducer } from 'react';
import { FirestoreServices, createUserProfile } from '../services/firebase';
import { createRNFirestoreClient } from '../services/firebase/rn-adapter';
import Aes from 'react-native-aes-crypto';
import { RNAesCryptoProvider } from '@saigontechnology/firebase-chat-shared/rnProvider';
import { DEFAULT_ENCRYPTION_OPTIONS } from '@saigontechnology/firebase-chat-shared';
import { chatReducer, setListConversation, updateConversation } from '../reducer';
import { jsx as _jsx } from "react/jsx-runtime";
const firestoreServices = FirestoreServices.getInstance();
firestoreServices.setFirestoreClient(createRNFirestoreClient());
firestoreServices.setCryptoProvider(new RNAesCryptoProvider(Aes));
export const ChatContext = /*#__PURE__*/createContext({});
export const ChatProvider = ({
  userInfo,
  children,
  blackListWords,
  encryptionFuncProps,
  prefix = '',
  storageProvider,
  CustomImageComponent,
  enableEncrypt = true,
  encryptKey = 'saigontechnology@2026',
  encryptionOptions = DEFAULT_ENCRYPTION_OPTIONS,
  ...props
}) => {
  const [state, dispatch] = useReducer(chatReducer, {});

  /** Run synchronously before children's useEffect so this.userInfo is set
   * before ChatScreen calls getMessageHistory / sendMessage */
  useLayoutEffect(() => {
    if (userInfo?.id) {
      firestoreServices.configuration({
        userInfo
      }).catch(error => {
        console.error('Failed to configure FirestoreServices:', error);
      });
    }
  }, [userInfo]);
  useEffect(() => {
    let unsubscribeListener = () => {};
    if (userInfo?.id) {
      const init = async () => {
        if (encryptionFuncProps) {
          firestoreServices.createEncryptionsFunction(encryptionFuncProps);
        }
        if (enableEncrypt && encryptKey && encryptionOptions) {
          await firestoreServices.configurationEncryption({
            encryptKey,
            enableEncrypt: enableEncrypt,
            encryptionOptions
          });
        }
        await createUserProfile(userInfo.id, userInfo.name, userInfo.avatar);
        const res = await firestoreServices.getListConversation();
        dispatch(setListConversation(res));
        unsubscribeListener = firestoreServices.listenConversationUpdate(data => {
          dispatch(updateConversation(data));
        });
      };
      init().catch(error => {
        console.error('Failed to initialize chat:', error);
      });
    }
    return () => {
      unsubscribeListener();
    };
  }, [userInfo, enableEncrypt, encryptKey, encryptionOptions, encryptionFuncProps]);
  useEffect(() => {
    firestoreServices.configuration({
      blackListWords
    });
  }, [blackListWords]);
  useEffect(() => {
    firestoreServices.configuration({
      prefix
    });
  }, [prefix]);
  useEffect(() => {
    if (storageProvider) {
      firestoreServices.setStorageProvider(storageProvider);
    }
  }, [storageProvider]);
  return /*#__PURE__*/_jsx(ChatContext.Provider, {
    value: {
      userInfo,
      blackListWords,
      CustomImageComponent,
      enableEncrypt,
      ...props,
      chatState: state,
      chatDispatch: dispatch
    },
    children: children
  });
};