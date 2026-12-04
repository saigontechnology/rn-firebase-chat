"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChatProvider = exports.ChatContext = void 0;
var _react = _interopRequireWildcard(require("react"));
var _firebase = require("../services/firebase");
var _rnAdapter = require("../services/firebase/rn-adapter");
var _reactNativeAesCrypto = _interopRequireDefault(require("react-native-aes-crypto"));
var _rnProvider = require("@saigontechnology/firebase-chat-shared/rnProvider");
var _firebaseChatShared = require("@saigontechnology/firebase-chat-shared");
var _reducer = require("../reducer");
var _jsxRuntime = require("react/jsx-runtime");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const firestoreServices = _firebase.FirestoreServices.getInstance();
firestoreServices.setFirestoreClient((0, _rnAdapter.createRNFirestoreClient)());
firestoreServices.setCryptoProvider(new _rnProvider.RNAesCryptoProvider(_reactNativeAesCrypto.default));
const ChatContext = exports.ChatContext = /*#__PURE__*/(0, _react.createContext)({});
const ChatProvider = ({
  userInfo,
  children,
  blackListWords,
  encryptionFuncProps,
  prefix = '',
  storageProvider,
  CustomImageComponent,
  enableEncrypt = true,
  encryptKey = 'saigontechnology@2026',
  encryptionOptions = _firebaseChatShared.DEFAULT_ENCRYPTION_OPTIONS,
  ...props
}) => {
  const [state, dispatch] = (0, _react.useReducer)(_reducer.chatReducer, {});

  /** Run synchronously before children's useEffect so this.userInfo is set
   * before ChatScreen calls getMessageHistory / sendMessage */
  (0, _react.useLayoutEffect)(() => {
    if (userInfo?.id) {
      firestoreServices.configuration({
        userInfo
      }).catch(error => {
        console.error('Failed to configure FirestoreServices:', error);
      });
    }
  }, [userInfo]);
  (0, _react.useEffect)(() => {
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
        await (0, _firebase.createUserProfile)(userInfo.id, userInfo.name, userInfo.avatar);
        const res = await firestoreServices.getListConversation();
        dispatch((0, _reducer.setListConversation)(res));
        unsubscribeListener = firestoreServices.listenConversationUpdate(data => {
          dispatch((0, _reducer.updateConversation)(data));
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
  (0, _react.useEffect)(() => {
    firestoreServices.configuration({
      blackListWords
    });
  }, [blackListWords]);
  (0, _react.useEffect)(() => {
    firestoreServices.configuration({
      prefix
    });
  }, [prefix]);
  (0, _react.useEffect)(() => {
    if (storageProvider) {
      firestoreServices.setStorageProvider(storageProvider);
    }
  }, [storageProvider]);
  return /*#__PURE__*/(0, _jsxRuntime.jsx)(ChatContext.Provider, {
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
exports.ChatProvider = ChatProvider;